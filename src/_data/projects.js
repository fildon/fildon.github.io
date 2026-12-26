/**
 * Every project shown on the site. The homepage shows the ones marked
 * `featured`, in this order. /projects/ shows them all, by group.
 *
 * To add one: add an entry here, and a 16:9 screenshot in /static/projects/.
 *
 * Links to other GitHub Pages repos have no trailing slash, so that the link
 * checker looks for them on the live site and not in this build.
 */
const groups = [
	"Games and puzzles",
	"Generative and visual",
	"Simulations",
	"Learning and tools",
];
const [GAMES, VISUAL, SIMULATIONS, TOOLS] = groups;

const list = [
	{
		name: "Psychic Chess",
		slug: "psychic-chess",
		year: 2026,
		group: GAMES,
		featured: true,
		description: "Chess where your opponent always shows you its next move.",
		intro: `Chess, but black always shows you its next move before you make yours.
			That is a big advantage, so the real challenge is how few pieces you can
			start with and still win.`,
		alt: "a chess game in progress, with a red arrow showing black's next move",
	},
	{
		name: "Beats",
		slug: "beats",
		year: 2024,
		group: TOOLS,
		featured: true,
		description: "Type a drum tab and hear it played.",
		intro: `Type a drum tab and hear it played. Change it while it loops, and
			the next beat follows along. The link in your address bar always holds
			your beat, so you can share it.`,
		alt: "a drum tab being played, with the current beat highlighted",
	},
	{
		name: "Steam Boiler",
		slug: "steam-boiler",
		url: "https://steam-boiler.rupertmckay.com/",
		year: 2026,
		group: TOOLS,
		featured: true,
		description: "Explore any public Steam library, or compare two.",
		intro: `See where all the hours went in any public Steam library, starting with
			mine. Sign in to compare with your friends and rediscover games you
			forgot you owned. Built with
			<a href="https://nextjs.org/">Next.js</a> and the Steam Web API.`,
		alt: "a list of games sorted by hours played",
	},
	{
		name: "Rust Render",
		slug: "rust-render",
		year: 2023,
		group: VISUAL,
		featured: true,
		description: "An animated Julia Set, written in Rust and compiled to WASM.",
		intro: `A Julia Set that never sits still, melting from sparks to spirals as its
			starting value circles the complex plane. Every frame is worked out in
			Rust, compiled to WASM.`,
		alt: "a black star-shaped fractal with gold edges, glowing blue",
	},
	{
		name: "Bismuth",
		slug: "bismuth",
		year: 2026,
		group: VISUAL,
		featured: true,
		description: "Bismuth crystals growing in square, rainbow-coloured steps.",
		intro: `Bismuth crystals, grown from scattered seeds until they fill the screen.
			New layers tend to start at the corners and run along the sides, which
			leaves the square, stepped hollows. The colours come from the thickness of
			the oxide on each step, as they do on real bismuth. Click to grow a new
			set.`,
		alt: "overlapping square spirals in gold, magenta and blue",
	},
	{
		name: "Boids",
		slug: "boids",
		year: 2019,
		group: SIMULATIONS,
		featured: true,
		description: "Three simple rules that lead to flocking behaviour.",
		intro: `An implementation of an artificial life program, first developed in the
			1980s. In brief, just three simple rules lead to intelligent flocking
			behaviour. Switch each rule off to see what it does, or steer your own fish
			through the shoal. Implemented all my own tooling from the ground up, including
			vector algebra and dynamic frame loop adjustments.`,
		alt: "shoals of blue fish around one black fish, above buttons for the three rules",
	},

	{
		name: "Tak",
		slug: "tak",
		year: 2026,
		group: GAMES,
		description: "The board game Tak, against a friend or the computer.",
		alt: "a Tak board with a few pieces placed",
	},
	{
		name: "Dice Tower",
		slug: "dice-tower",
		year: 2026,
		group: GAMES,
		description: "Roll dice through a 3D tower with simulated physics.",
		alt: "dice falling through a transparent tower",
	},
	{
		name: "Swift",
		slug: "swift",
		year: 2023,
		group: GAMES,
		description: "A small game made as a gift for a Taylor Swift fan.",
		alt: "a small game on a green board with a leafy border",
	},
	{
		name: "Beads",
		slug: "Beads",
		year: 2021,
		group: GAMES,
		description: "Connect 4, with a bot that can play for either side.",
		alt: "a Connect 4 board with red and yellow pieces",
	},

	{
		name: "Braid",
		slug: "braid",
		year: 2024,
		group: VISUAL,
		description: "Cross coloured ropes to design braids and macramé patterns.",
		alt: "ten coloured ropes woven into a lattice",
	},
	{
		name: "Triangular Rain",
		slug: "triangular-rain",
		year: 2026,
		group: VISUAL,
		description: "A Sierpiński gasket built at random, one raindrop at a time.",
		alt: "a large triangle filled with many smaller black triangles",
	},
	{
		name: "Peripheral",
		slug: "peripheral",
		year: 2026,
		group: VISUAL,
		description: "A webcam effect that simulates peripheral vision.",
		alt: "someone waving at a webcam, with the picture broken into rougher cells away from the centre",
	},
	{
		name: "Random Grid",
		slug: "random-grid",
		year: 2025,
		group: VISUAL,
		description: "A generator of random tilings.",
		alt: "a random tiling of light and dark rounded bricks",
	},
	{
		name: "Cross View",
		slug: "cross-view",
		year: 2024,
		group: VISUAL,
		description: "A 3D animation you view by crossing your eyes.",
		alt: "two near-identical 3D scenes side by side",
	},
	{
		name: "Fireworks",
		slug: "fireworks",
		year: 2024,
		group: VISUAL,
		description: "Click anywhere to set off a firework.",
		alt: "glowing sparks against a black sky",
	},
	{
		name: "Noisy",
		slug: "noisy",
		year: 2023,
		group: VISUAL,
		description: "Perlin noise, animated by rotating its underlying vectors.",
		alt: "a smooth field of red and green noise",
	},
	{
		name: "Moiré",
		slug: "moire",
		year: 2023,
		group: VISUAL,
		description: "Curves that combine into a psychedelic Moiré effect.",
		alt: "overlapping red, white and blue rings",
	},
	{
		name: "DVD Bounce",
		slug: "dvd-bounce",
		year: 2023,
		group: VISUAL,
		description: "The classic bouncing DVD logo.",
		alt: "a teal DVD logo on a black background",
	},
	{
		name: "Train Ride",
		slug: "train-ride",
		image: "train-ride.jpg",
		year: 2021,
		group: VISUAL,
		description: "A vaporwave sunset trip through an infinite metropolis.",
		alt: "a stylized 3D scene of a train moving through a city at sunset",
	},
	{
		name: "Anima Tile",
		slug: "anima-tile",
		image: "anima-tile.jpg",
		year: 2021,
		group: VISUAL,
		description: "A rotating tiling pattern, inspired by a brick wall.",
		alt: "a rotating tiling pattern made of interlocking shapes",
	},
	{
		name: "Voronoi",
		slug: "voronoi",
		image: "voronoi.jpg",
		year: 2019,
		group: VISUAL,
		description: "Moving points that divide the space into Voronoi cells.",
		alt: "a colorful Voronoi diagram generated from a cloud of moving points",
	},
	{
		name: "Lindenmayer",
		slug: "lindenmayer",
		image: "lindenmayer.jpg",
		year: 2019,
		group: VISUAL,
		description: "A fractal tree that applies its own branches to itself.",
		alt: "a fractal tree structure generated by a Lindenmayer system",
	},
	{
		name: "Phong",
		slug: "phong",
		year: 2019,
		group: VISUAL,
		description: "A handmade ray tracer, drawing a rotating cube.",
		alt: "a ray-traced cube built up from coloured dots",
	},
	{
		name: "WebGL Test",
		slug: "webgltest",
		year: 2019,
		group: VISUAL,
		description: "A 3D cube lit by coloured lights moving around it.",
		alt: "a cube lit by small coloured lights",
	},

	{
		name: "Winter Oaks",
		slug: "winter-oaks",
		year: 2026,
		group: SIMULATIONS,
		description: "A copse of bare oaks at dusk, swaying in the wind.",
		alt: "bare oak trees in black against a blue evening sky",
	},
	{
		name: "Cities",
		slug: "cities",
		year: 2023,
		group: SIMULATIONS,
		description: "Towns appear, connect to their neighbours and grow.",
		alt: "green and yellow dots connected by lines",
	},
	{
		name: "Langton's Ant",
		slug: "langton",
		year: 2022,
		group: SIMULATIONS,
		description: "An ant with simple rules and very complicated behaviour.",
		alt: "a chaotic pattern of black and white squares",
	},
	{
		name: "Convection",
		slug: "convection",
		year: 2020,
		group: SIMULATIONS,
		description: "Hot and cold gases rising and falling around each other.",
		alt: "hundreds of dots coloured from green to orange",
	},

	{
		name: "Shiny Measure",
		slug: "shiny-measure",
		year: 2021,
		group: TOOLS,
		description: "A weight tracker that keeps all your data in your browser.",
		alt: "a chart of made-up weights with a smooth 7-day average line",
	},
	{
		name: "Beat Trainer",
		slug: "beat-trainer",
		year: 2025,
		group: TOOLS,
		description: "Hear how rhythms like 3 against 4 fit together, and play along.",
		alt: "a line sweeping across rows of dots, with the rhythms 3 and 4 switched on",
	},
	{
		name: "Flags",
		slug: "flags",
		year: 2024,
		group: TOOLS,
		description: "An animated guide to flag semaphore.",
		alt: "a figure holding two red and yellow flags",
	},
	{
		name: "Learn Morse",
		slug: "learn-morse",
		year: 2023,
		group: TOOLS,
		description: "Flashcards for learning Morse code.",
		alt: "a flashcard showing a letter in Morse code",
	},
	{
		name: "Learn Braille",
		slug: "learn-braille",
		year: 2022,
		group: TOOLS,
		description: "Flashcards for learning braille.",
		alt: "a braille letter above four possible answers",
	},
	{
		name: "Time After Time",
		slug: "time-after-time",
		year: 2022,
		group: TOOLS,
		description: "Alternative ways to show the time.",
		alt: "a clock face with 24 hour markers",
	},
	{
		name: "Gravatar Lookup",
		slug: "gravatar-lookup",
		year: 2022,
		group: TOOLS,
		description: "Look up the Gravatar for an email address.",
		alt: "a search box above a blue geometric avatar",
	},
	{
		name: "GPSless",
		slug: "gpsless",
		year: 2021,
		group: TOOLS,
		description: "Find north using the sun, without GPS.",
		alt: "a compass with a green line towards the sun and a red arrow pointing north",
	},
	{
		name: "GoT Tables",
		slug: "GoT-Tables",
		year: 2021,
		group: TOOLS,
		description: "Search and filter the characters of Game of Thrones.",
		alt: "a large table of characters with filters above it",
	},
];

const all = list.map((project) => ({
	...project,
	url: project.url ?? `/${project.slug}`,
	image: `/static/projects/${project.image ?? `${project.slug}.webp`}`,
}));

module.exports = {
	all,
	featured: all.filter((project) => project.featured),
	groups: groups.map((name) => ({
		name,
		projects: all
			.filter((project) => project.group === name)
			.sort((a, b) => b.year - a.year),
	})),
};
