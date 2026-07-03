<script lang="ts">
	import snippetExample from './code/authentication-options.jsonc?raw';
	import AuthenticationCodeSlide from '$lib/webauthn/common/AuthenticationCodeSlide.svelte';

	const description = 'Les options d\'authentification';
	const location = 'browser';
	const rowID = 2;
	const colMove = '3-2';
	const highlightedLines = '';
</script>

<AuthenticationCodeSlide
	codeSnippet={snippetExample}
	{description}
	{highlightedLines}
	{location}
	{rowID}
	{colMove}
/>
