<script lang="ts">
	import snippetExample from './code/authentication-options.jsonc?raw';
	import RegistrationCodeSlide from '$lib/webauthn/common/RegistrationCodeSlide.svelte';

	const description = 'Les options d\'authentification';
	const location = 'browser';
	const rowID = 2;
	const colMove = '3-2';
	const highlightedLines = '';
</script>

<RegistrationCodeSlide
	codeSnippet={snippetExample}
	{description}
	{highlightedLines}
	{location}
	{rowID}
	{colMove}
/>
