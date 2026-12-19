import { BREVO_ENV_VARS } from '../constants/index.js';
import { env } from './env.js';

const BREVO_API_URL = `https://${['api', 'brevo', 'com'].join('.')}/v3/smtp/email`;

export const sendEmailRequest = async ({
  from,
  to,
  replyTo,
  subject,
  html,
}) => {
  const response = await fetch(BREVO_API_URL, {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'api-key': env(BREVO_ENV_VARS.BREVO_API_KEY),
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      sender: {
        name: 'Task Pro Support',
        email: from || env(BREVO_ENV_VARS.SMTP_FROM),
      },
      to: [{ email: to }],
      ...(replyTo && { replyTo: { email: replyTo } }),
      subject,
      htmlContent: html,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      `Brevo API error (${response.status}): ${JSON.stringify(errorData)}`,
    );
  }

  return await response.json();
};
