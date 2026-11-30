<script lang="ts">
	import type { Writable } from 'svelte/store';
	import { onDestroy } from 'svelte';
	import { fly } from 'svelte/transition';
	import { _ } from 'svelte-i18n';
	import { lockPageScroll } from '#lib/scripts/scrollLock.ts';

	interface Props {
		open: Writable<boolean>;
		title?: string | null;
		/**
		 * The minimum width of the modal. (`px`)
		 *
		 * But it will be `100vw - 29px` if it is bigger than `100vw - 29px`.
		 */
		minWidth?: number;
		children?: import('svelte').Snippet;
	}

	let { open, title = null, minWidth = 382, children }: Props = $props();

	let dialog: HTMLDialogElement | undefined = $state();
	let unlockPageScroll: (() => void) | undefined;

	$effect(() => {
		if (dialog !== undefined) {
			if ($open) {
				if (!dialog.open) dialog.showModal();
				unlockPageScroll ??= lockPageScroll();
			} else {
				if (dialog.open) dialog.close();
				unlockPageScroll?.();
				unlockPageScroll = undefined;
			}
		}
	});

	onDestroy(() => {
		unlockPageScroll?.();
	});

	function close() {
		open.set(false);
	}
</script>

<!-- Is the `<dialog>` element really not a non-interactive element? -->
<!-- And `8px` in the `style` attribute is the sum of the maximum border width of the `<dialog>` element. -->
<dialog
	onclick={(e) => {
		if (e.target === dialog) close();
	}}
	onclose={close}
	bind:this={dialog}
	class="modal"
	style="min-width: min({minWidth}px, 100vw - 8px);"
>
	{#if $open}
		<div class="modal-content" transition:fly|global={{ y: -64, duration: 240 }}>
			<button onclick={close} aria-label={$_('w.close')}>
				<!--
					Google Material Symbols and Icons - Close
					https://fonts.google.com/icons?selected=Material+Symbols+Outlined:close:FILL@0;wght@400;GRAD@200;opsz@24&icon.query=close&icon.size=24&icon.color=%23e8eaed
					This icon is licensed under the Apache License Version 2.0: https://github.com/google/material-design-icons/blob/master/README.md
				-->
				<svg
					xmlns="http://www.w3.org/2000/svg"
					height="24px"
					viewBox="0 -960 960 960"
					width="24px"
					fill="#e8eaed"
				>
					<path
						d="m252-176-74-76 227-228-227-230 74-76 229 230 227-230 74 76-227 230 227 228-74 76-227-230-229 230Z"
					/>
				</svg>
			</button>
			{#if title !== null}
				<h1>{title}</h1>
			{/if}
			{@render children?.()}
		</div>
	{/if}
</dialog>

<style lang="scss">
	@use 'stylesheets/modal';
</style>
