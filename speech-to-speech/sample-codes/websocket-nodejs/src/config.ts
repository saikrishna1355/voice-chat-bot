import { fromEnv, fromIni } from "@aws-sdk/credential-providers";
import { defaultProvider } from "@aws-sdk/credential-provider-node";
import { AwsCredentialIdentityProvider } from "@aws-sdk/types";

export const awsRegion = process.env.AWS_REGION || "us-east-1";

export const bedrockModelId =
  process.env.BEDROCK_NOVA_MODEL_ID ||
  process.env.NEXT_PUBLIC_BEDROCK_NOVA_MODEL_ID ||
  "amazon.nova-2-sonic-v1:0";

export function resolveAwsCredentials(): AwsCredentialIdentityProvider {
  // Prefer explicit environment variables
  if (process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY) {
    return fromEnv();
  }

  // Otherwise honor an AWS profile if provided
  if (process.env.AWS_PROFILE) {
    return fromIni({ profile: process.env.AWS_PROFILE });
  }

  // Fall back to the default provider chain
  return defaultProvider();
}
