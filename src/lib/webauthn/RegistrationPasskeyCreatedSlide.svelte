<script lang="ts">
	import snippetExample from './code/passkey-created.jsonc?raw';
	import RegistrationCodeSlide from '$lib/webauthn/common/RegistrationCodeSlide.svelte';

	const description = 'La passkey renvoyée';
	const location = 'browser';
	const rowID = 7;
	const colMove = '2';
	const highlightedLines = '|14|2|4-5|6-13|10,11';
</script>

<RegistrationCodeSlide
	codeSnippet={snippetExample}
	{description}
	{highlightedLines}
	{location}
	{rowID}
	{colMove}
/>
