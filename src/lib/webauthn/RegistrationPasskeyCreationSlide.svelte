<script lang="ts">
	import snippetExample from './code/registration-client.create.ts?raw';
	import RegistrationCodeSlide from '$lib/webauthn/common/RegistrationCodeSlide.svelte';

	const description = 'Création de la passkey';
	const location = 'browser';
	const rowID = 2;
	const colMove = '2';
	const highlightedLines = '1-3,11|4-5|7-10|13,20|14|15-19';
</script>

<RegistrationCodeSlide
	codeSnippet={snippetExample}
	{description}
	{highlightedLines}
	{location}
	{rowID}
	{colMove}
/>
