<script lang="ts">
	import snippetExample from './code/registration-options.jsonc?raw';
	import RegistrationCodeSlide from '$lib/webauthn/common/RegistrationCodeSlide.svelte';

	const description = 'Les options de création';
	const location = 'browser';
	const rowID = 2;
	const colMove = '3-2';
	const highlightedLines = '|2-5|6-10|11|12-17|18|19-24|25-29|30';
</script>

<RegistrationCodeSlide
	codeSnippet={snippetExample}
	{description}
	{highlightedLines}
	{location}
	{rowID}
	{colMove}
/>
