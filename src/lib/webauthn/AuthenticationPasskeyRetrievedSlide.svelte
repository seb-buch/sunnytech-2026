<script lang="ts">
	import snippetExample from './code/authentication-verify.jsonc?raw';
	import AuthenticationCodeSlide from '$lib/webauthn/common/AuthenticationCodeSlide.svelte';

	const description = 'La passkey récupérée';
	const location = 'browser';
	const rowID = 7;
	const colMove = '2';
	const highlightedLines = '|12|2|4-5|6-11|9';
</script>

<AuthenticationCodeSlide
	codeSnippet={snippetExample}
	{description}
	{highlightedLines}
	{location}
	{rowID}
	{colMove}
/>
