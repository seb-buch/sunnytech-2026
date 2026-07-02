<script lang="ts">
	import snippetExample from './code/registration-client.request.ts?raw';
	import RegistrationCodeSlide from '$lib/webauthn/common/RegistrationCodeSlide.svelte';

	const description = 'Demande des options de création';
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
