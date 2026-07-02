<script lang="ts">
	import snippetExample from './code/authentication-options-request.ts?raw';
	import RegistrationCodeSlide from '$lib/webauthn/common/RegistrationCodeSlide.svelte';

	const description = 'Demande des options d\'authentification';
	const location = 'browser';
	const rowID = 1;
	const colMove = '2';
	const highlightedLines = '|2';
</script>

<RegistrationCodeSlide
	codeSnippet={snippetExample}
	{description}
	{highlightedLines}
	{location}
	{rowID}
	{colMove}
/>
