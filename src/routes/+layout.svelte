<script lang="ts">
	import './layout.css';
	import './themes.css';
	import favicon from '$lib/assets/favicon.svg';
	import 'bootstrap-icons/font/bootstrap-icons.css';
	import { fade, scale, slide } from 'svelte/transition';
	import { quintOut } from 'svelte/easing';
	import { browser } from '$app/environment';

	import { set_theme } from '$lib/utils/helpers';
	import { get_theme } from '$lib/utils/helpers';

	if (browser) {
		const theme = get_theme();
		document.documentElement.setAttribute('data-theme', theme);
	}

	let { children } = $props();

	let navbarOpen = $state(false);
	let themeWindowOpen = $state(false);

	function toggleNavbar() {
		navbarOpen = !navbarOpen;
		console.log('Navbar open:', navbarOpen);
	}

	function toggleThemeWindow() {
		themeWindowOpen = !themeWindowOpen;
		console.log('Theme window open:', themeWindowOpen);
	}

	let force_runes = $state(false);
	$effect(() => {
		// console.log();
	});


	function reset_theme() {
    if (browser) {
        localStorage.removeItem('theme');
        alert('Theme reset to default!');
    } else {
        alert('localStorage is not available in this environment.');
    }
}

</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div class="flex flex-col h-screen">

	<nav class="border-b-2 px-4 py-2">
		<div class="flex items-center justify-between">
			<!-- replace <br> with link should a home link be required -->
			<br>

			<!-- Dropdown menu toggle -->
			<button
			onclick={toggleNavbar}
			aria-label="Toggle navigation"
			class="lg:hidden border-2 rounded px-2 py-1 transition ml-auto"
			>
				<i class="bi bi-list"></i>
			</button>

			<!-- Desktop menu -->
			<div class="hidden lg:flex items-center gap-6 text-xl">
				<!-- Other links can be put here. Make sure they're also added in the mobile menu. -->

				<div class="relative">
					<button onclick={toggleThemeWindow} class="cursor-pointer font-medium highlight p-1 px-4 border border-3 rounded-xl">Color Theme</button>

					<!-- Theme dropdown -->
					{#if themeWindowOpen}
					<div class="absolute right-0 mt-2 w-40 flex flex-col shadow-md rounded p-2 gap-1"
					in:scale={{ duration: 180, easing: quintOut, start: 0.95 }}
    				out:fade={{ duration: 120 }}>
						<button onclick={() => set_theme('basis_wit')} class="kleur px-3 py-1 rounded">
							Basic Light
						</button>
						<button onclick={() => set_theme('nacht_zwart')} class="kleur px-3 py-1 rounded">
							Night Black
						</button>
						<button onclick={() => set_theme('moss_groen')} class="kleur px-3 py-1 rounded">
							Moss Green
						</button>
						<button onclick={() => set_theme('marine_blauw')} class="kleur px-3 py-1 rounded">
							Marine Blue
						</button>
						<button onclick={() => set_theme('perzik_roze')} class="kleur px-3 py-1 rounded">
							Peach Rose
						</button>
					</div>
					{/if}
				</div>
			</div>
		</div>

		<!-- Mobile menu -->
		{#if navbarOpen}
		<div class="flex flex-col items-end gap-3 mt-3 lg:hidden text-xl">
			<!-- Other links can be put here. Make sure they're also added in the desktop menu. -->

			<button onclick={toggleThemeWindow} class="hover:underline w-fit">Color Theme</button>

			{#if themeWindowOpen}
			<div
			class="w-full grid grid-cols-6 gap-2 mt-2"
			transition:slide={{ duration: 250 }}
			>
				<!-- Bovenste rij (2 knoppen, elk helft) -->
				<button class="kleur col-span-3 px-3 py-2 rounded text-center"
					onclick={() => set_theme('basis_wit')}
				>
					Basic Light
				</button>

				<button class="kleur col-span-3 px-3 py-2 rounded text-center"
					onclick={() => set_theme('nacht_zwart')}
				>
					Night Black
				</button>

				<!-- Onderste rij (3 knoppen, elk 1/3) -->
				<button class="kleur col-span-2 px-3 py-2 rounded text-center"
					onclick={() => set_theme('moss_groen')}
				>
					Moss Green
				</button>

				<button class="kleur col-span-2 px-3 py-2 rounded text-center"
					onclick={() => set_theme('marine_blauw')}
				>
					Marine Blue
				</button>

				<button class="kleur col-span-2 px-3 py-2 rounded text-center"
					onclick={() => set_theme('perzik_roze')}
				>Peach Rose
				</button>
			</div>
			{/if}
		</div>
		{/if}
	</nav>

	<main class="flex-grow px-2 flex flex-col gap-4 py-4">
		{@render children()}
	</main>

	<footer class="text-center text-sm p-4 border-t-2">
		<p>Updated at: <span class="highlight">11-3-2026</span></p>
	</footer>

</div>
