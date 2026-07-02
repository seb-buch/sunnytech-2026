<script lang="ts">
	import snippetExample from './code/authentication-verify.jsonc?raw';
	import RegistrationCodeSlide from '$lib/webauthn/common/RegistrationCodeSlide.svelte';

	const description = 'La passkey récupérée';
	const location = 'browser';
	const rowID = 7;
	const colMove = '2';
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
