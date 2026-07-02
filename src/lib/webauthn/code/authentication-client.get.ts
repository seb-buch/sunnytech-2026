async function getPasskeyFromRaw(
	rawOptions: PublicKeyCredentialRequestOptionsJSON
): Promise<PublicKeyCredential> {
	const options: PublicKeyCredentialRequestOptions =
		PublicKeyCredential.parseRequestOptionsFromJSON(rawOptions); // Baseline 2025; May throw!

	// @ts-expect-error - https://github.com/microsoft/TypeScript/issues/60641
	return await navigator.credentials.get({
		publicKey: options
	}); // Baseline 2021; May throw!
}

async function fetchVerifyAuthentication(credential: PublicKeyCredential): Promise<Response> {
	const serialized = credential.toJSON(); // Baseline 2025; May throw!
	return fetch('https://krabsvault.com/api/verify-authentication', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(serialized)
	});
}
