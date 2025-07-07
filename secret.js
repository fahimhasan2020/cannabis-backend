import { SecretsManagerClient, GetSecretValueCommand } from '@aws-sdk/client-secrets-manager';

// Configure AWS Secrets Manager client
const client = new SecretsManagerClient({
	region: process.env.AWS_REGION // Update with your region
});

export const loadSecrets = async () => {
	try {
		const secretId = 'arn:aws:secretsmanager:us-east-2:339712969481:secret:DroppzApp-C8fv1X'; // Replace with your actual secret name

		const command = new GetSecretValueCommand({ SecretId: secretId });
		const response = await client.send(command);

		if (response.SecretString) {
			const secrets = JSON.parse(response.SecretString);

			// Set each secret as an environment variable
			Object.entries(secrets).forEach(([key, value]) => {
				process.env[key] = value;
			});

			// console.log('Secrets loaded into process.env');
		}
	} catch (error) {
		// console.error('Error retrieving secrets:', error);
	}
};
