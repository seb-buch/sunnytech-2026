<script>
import background from '$lib/assets/images/background-title.webp';
	import { Slide, SpeakerNotes } from '@seb-buch/slyd';
	import passkey from '$lib/assets/images/passkey.webp';
</script>

<Slide backgroundImage={background} backgroundSize="cover">
	<figure>
		<img src={passkey} alt="Passkey" />
	</figure>
<SpeakerNotes>TODO</SpeakerNotes>
</Slide>

<style>
	figure {
		height: 100%;
		display: flex;
		justify-content: center;
		align-items: center;
		width: 100%;
		backdrop-filter: blur(10px);
		border-radius: 10px;
		overflow: hidden;
		background: rgba(255, 255, 255, 0.5);
	}
</style>
