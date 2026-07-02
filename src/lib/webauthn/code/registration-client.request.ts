async function fetchAuthenticationOptions(): Promise<PublicKeyCredentialRequestOptionsJSON> {
	const response = await fetch('https://krabsvault.com/api/registration-options');
	return response.json();
}
