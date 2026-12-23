<script lang="ts">
	import { siteUrl } from '$lib/site';
	// About Micropolis: who made it, and where to read more, grouped by who might be asking. Every
	// link opens in a new tab, so the city keeps running here. The pages under /pages/ are the
	// site's older pages, at the URLs they keep.
	type Link = { href: string; label: string; about: string };
	type Group = { title: string; for: string; links: Link[] };

	const GH = 'https://github.com/SimHacker/MicropolisCore';
	const GROUPS: Group[] = [
		{
			title: 'Playing',
			for: 'If you want to build a better city',
			links: [
				{ href: '/guide.html', label: 'How to play', about: 'This edition: the pies, the panels, the keys' },
				{ href: '/manual/tutorial.html', label: 'Tutorial', about: 'Your first city, step by step' },
				{ href: '/manual/reference.html', label: 'Reference', about: 'Every tool and window, explained' },
				{ href: '/manual/index.html', label: 'The manual', about: 'All of it, to read or print' },
			],
		},
		{
			title: 'The people',
			for: 'If you want to know who made it, and who it learned from',
			links: [
				{ href: '/pages/about/will-wright', label: 'Will Wright', about: 'Designed SimCity, The Sims and Spore' },
				{ href: '/pages/about/don-hopkins', label: 'Don Hopkins', about: 'Ported SimCity to Unix, worked on The Sims, made this edition' },
				{ href: '/pages/about/chaim-gingold', label: 'Chaim Gingold', about: 'Wrote Building SimCity, drew its reverse diagrams' },
				{ href: '/pages/about/stone-librande', label: 'Stone Librande', about: 'Whole game systems on one page' },
				{ href: '/pages/about/yoot-saito', label: 'Yoot Saito', about: 'The Tower (SimTower), Seaman' },
				{ href: '/pages/about/richard-bartle', label: 'Richard Bartle', about: 'MUD1, and the player types' },
				{ href: '/manual/credits.html', label: 'Full credits', about: 'Everyone who worked on Micropolis' },
			],
		},
		{
			title: 'Learning by building',
			for: 'If you teach, or want to learn how people learn',
			links: [
				{ href: '/pages/about/constructionist-education', label: 'Constructionist education', about: 'Knowledge built by making and sharing things' },
				{ href: '/pages/about/constructionist-education/seymour-papert', label: 'Seymour Papert', about: 'Logo, and learning by building' },
				{ href: '/pages/about/constructionist-education/alan-kay', label: 'Alan Kay', about: 'The Dynabook and Smalltalk' },
				{ href: '/pages/about/constructionist-education/marvin-minsky', label: 'Marvin Minsky', about: 'The Society of Mind' },
				{ href: '/pages/about/constructionist-education/jean-piaget', label: 'Jean Piaget', about: 'Children as builders of their own knowledge' },
				{ href: '/pages/about/constructionist-education/doreen-nelson', label: 'Doreen Nelson', about: 'Design-Based Learning: students build model cities' },
			],
		},
		{
			title: 'Interfaces',
			for: 'If you design how people use software',
			links: [
				{ href: '/pages/about/ben-shneiderman', label: 'Ben Shneiderman', about: 'Direct manipulation, and the dynamic zone finder' },
				{ href: '/pages/about/bret-victor', label: 'Bret Victor', about: 'Explorable explanations' },
				{ href: `${GH}/blob/main/skills/pie-menu-design/PRINCIPLES.md`, label: 'Why pie menus work', about: "Fitts' law, direct manipulation, an interface to agency" },
				{ href: `${GH}/blob/main/skills/pie-menu-design/EXAMPLES.md`, label: 'Pie menus in this game', about: 'What each one does here, and why' },
			],
		},
		{
			title: 'How SimCity works',
			for: 'If you design games or study their history',
			links: [
				{ href: '/pages/building-simcity', label: 'Building SimCity', about: "Chaim Gingold's book on how it was made" },
				{ href: '/pages/reverse-diagrams', label: 'Reverse diagrams', about: 'The simulation drawn out, loop by loop' },
				{ href: '/manual/inside.html', label: 'Inside the simulator', about: 'What the city computes, and when' },
				{ href: '/manual/history.html', label: 'Cities and city planning', about: 'A history, from the manual' },
				{ href: '/manual/bibliography.html', label: 'Bibliography', about: 'Books on cities and planning, to read further' },
			],
		},
		{
			title: 'The code',
			for: 'If you want to read it, change it, or build on it',
			links: [
				{ href: GH, label: 'MicropolisCore', about: 'All the source: the engine, this interface, the site' },
				{ href: '/doc/', label: 'The engine, documented', about: "The C++ simulator's classes and functions" },
				{ href: '/license.html', label: 'Licenses', about: 'The simulator is GPL; everything else is MIT' },
				{ href: '/pages/micropolis-license', label: 'The name, and EA’s terms', about: 'The GPL notice and the Micropolis Public Name License' },
			],
		},
		{
			title: 'More places to play with it',
			for: 'If you want Micropolis beside other old machines',
			links: [
				{ href: 'https://hyperties.org/machine/applications/micropolis/', label: 'Micropolis in the Machine Room', about: 'This game on a shelf beside old computers, with snapshots' },
				{ href: '/pages/about/hosted-content', label: 'Hosted content', about: 'From The Sims’ dialog cards to cities others can publish' },
				{ href: '/pages/about', label: 'About Micropolis', about: 'The longer story, from PostScript to WebAssembly' },
			],
		},
	];
</script>

<div class="about">
	<p class="lead">
		Micropolis is SimCity's own simulator. Will Wright designed SimCity at Maxis in 1989; Electronic Arts released its code under the GPL in 2008,
		as Micropolis, for the One Laptop per Child project. Don Hopkins made this web edition: the engine compiled to WebAssembly, with pie menus,
		panels and speech.
	</p>
	<p class="credits">
		<b>Simulation:</b> Will Wright. <b>Unix version, interface, multi-player:</b> Don Hopkins. <b>Code cleanup and documentation:</b> Albert Hofkamp.
		<b>Graphic and multi-player game design:</b> Tom Tjon a Loi. <b>Motherboard tiles:</b> Corey Jackson.
		<a href={siteUrl('/manual/credits.html')} target="_blank" rel="noopener">Everyone else</a>.
	</p>
	{#each GROUPS as g (g.title)}
		<section>
			<h3>{g.title}</h3>
			<p class="for">{g.for}</p>
			<ul>
				{#each g.links as l (l.href)}
					<li><a href={l.href.startsWith('/') ? siteUrl(l.href) : l.href} target="_blank" rel="noopener">{l.label}</a> <span>{l.about}</span></li>
				{/each}
			</ul>
		</section>
	{/each}
	<p class="support">
		Micropolis is free software. <a href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer">Support its work on Patreon</a>.
	</p>
</div>

<style>
	.about {
		font-size: 0.8rem;
		line-height: 1.35;
	}
	p {
		margin: 0 0 0.5rem;
	}
	.credits {
		opacity: 0.85;
	}
	section {
		margin: 0.6rem 0 0;
	}
	h3 {
		margin: 0;
		font-size: 0.85rem;
	}
	.for {
		margin: 0 0 0.2rem;
		opacity: 0.65;
		font-style: italic;
	}
	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	li {
		margin: 0 0 0.2rem;
	}
	li span {
		display: block;
		opacity: 0.7;
		font-size: 0.75rem;
	}
	a {
		color: var(--mp-link, #8cf);
	}
	.support {
		margin-top: 0.7rem;
	}
</style>
