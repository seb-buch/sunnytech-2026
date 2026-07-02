async function fetchRegistrationOptions(): Promise<PublicKeyCredentialRequestOptionsJSON> {
	const response = await fetch('https://krabsvault.com/api/authentication-options');
	return response.json();
}
