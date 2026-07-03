async function createPasskeyFromRaw(
	rawOptions: PublicKeyCredentialCreationOptionsJSON
): Promise<PublicKeyCredential> {
	const options: PublicKeyCredentialCreationOptions =
		PublicKeyCredential.parseCreationOptionsFromJSON(rawOptions); // Baseline 2025; May throw!

	// @ts-expect-error - https://github.com/microsoft/TypeScript/issues/60641
	return await navigator.credentials.create({
		publicKey: options
	}); // Baseline 2021; May throw!
}

async function fetchVerifyRegistration(credential: PublicKeyCredential): Promise<Response> {
	const serialized = credential.toJSON(); // Baseline 2025; May throw!
	return fetch('https://krabsvault.com/api/verify-creation', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(serialized)
	});
}
