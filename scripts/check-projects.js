#!/usr/bin/env node
"use strict";

// Opens every project on the live site in a real browser, and reports console
// errors, crashes and files that fail to load.
// Run from the project root: pnpm run check-projects
// Needs Chrome. Writes what it finds to project-problems.md, if anything.

const { rmSync, writeFileSync } = require("fs");
const { chromium } = require("playwright-core");
const { all: projects } = require("../src/_data/projects.js");

const SITE = "https://rupertmckay.com";
const REPORT = "project-problems.md";
const AT_ONCE = 4;
const LOAD_TIMEOUT = 30_000;
// Time for a project to start up and run into trouble
const SETTLE_TIME = 3_000;

// Checks for things that can break without any error, by project slug. Each
// returns a description of the problem, or nothing if all is well.
const extraChecks = {
	// A stream that has ended still loads, without any error. It just never
	// plays. YouTube won't play anything on GitHub's servers, so rather than
	// listen for the music, look for the marker YouTube puts on live streams.
	"train-ride": async (page) => {
		const player = await page.getAttribute("#music", "src");
		const id = new URL(player).pathname.split("/").pop();
		const url = `https://www.youtube.com/watch?v=${id}`;
		const response = await fetch(url, {
			headers: { "User-Agent": "Mozilla/5.0" },
		});
		const html = await response.text();
		// YouTube sometimes turns GitHub's servers away. That says nothing about
		// the stream, so don't report it as a problem.
		if (!response.ok || !html.includes('"playabilityStatus"')) {
			console.log(
				`::warning::Couldn't check the music: YouTube answered ${response.status}`,
			);
			return;
		}
		if (!html.includes('"isLive":true')) {
			return `The music has stopped. This stream is no longer live: ${url}`;
		}
	},
};

async function findProblems(browser, project) {
	const problems = new Set();
	const context = await browser.newContext();
	const page = await context.newPage();

	page.on("pageerror", (error) => problems.add(`Crash: ${error.message}`));
	page.on("console", (message) => {
		if (message.type() !== "error") return;
		const { url } = message.location();
		problems.add(`Console error: ${message.text()}${url ? ` (${url})` : ""}`);
	});

	try {
		await page.goto(new URL(project.url, SITE).href, { timeout: LOAD_TIMEOUT });
		await page.waitForTimeout(SETTLE_TIME);
		const problem = await extraChecks[project.slug]?.(page);
		if (problem) problems.add(problem);
	} catch (error) {
		problems.add(`Could not check: ${error.message.split("\n")[0]}`);
	} finally {
		await context.close();
	}
	return [...problems];
}

async function check(browser, project) {
	const problems = await findProblems(browser, project);
	// Try again before reporting, in case it was only a passing network problem
	return problems.length > 0 ? findProblems(browser, project) : problems;
}

async function main() {
	rmSync(REPORT, { force: true });
	const browser = await chromium.launch({
		channel: "chrome",
		args: ["--mute-audio"],
	});

	const broken = [];
	const queue = [...projects];
	const worker = async () => {
		for (let project = queue.shift(); project; project = queue.shift()) {
			const problems = await check(browser, project);
			console.log(`${problems.length > 0 ? "✗" : "✓"} ${project.name}`);
			problems.forEach((problem) => console.log(`    ${problem}`));
			if (problems.length > 0) broken.push({ project, problems });
		}
	};
	await Promise.all(Array.from({ length: AT_ONCE }, worker));
	await browser.close();

	console.log(
		`\n${projects.length - broken.length} fine, ${broken.length} broken`,
	);
	if (broken.length === 0) return;

	const report = broken.map(({ project, problems }) =>
		[
			`### [${project.name}](${new URL(project.url, SITE).href})`,
			...problems.map((problem) => `- ${problem}`),
		].join("\n"),
	);
	writeFileSync(REPORT, `${report.join("\n\n")}\n`);
	process.exitCode = 1;
}

main().catch((error) => {
	console.error(error);
	process.exit(1);
});
