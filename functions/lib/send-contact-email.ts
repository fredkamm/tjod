import type { ContactPayload } from './validate-contact';

const FROM_ADDRESS = "Thomas J. O'Donnell Handyman Services <noreply@tjodhandyman.com>";

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export async function sendContactEmail(options: {
  apiKey: string;
  toEmail: string;
  payload: ContactPayload;
}): Promise<boolean> {
  const { name, phone, message } = options.payload;
  const subject = `Website inquiry from ${name}`;
  const text = [`Name: ${name}`, `Phone: ${phone}`, '', message].join('\n');
  const html = `
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
    <p>${escapeHtml(message).replaceAll('\n', '<br />')}</p>
  `;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${options.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: FROM_ADDRESS,
        to: [options.toEmail],
        subject,
        text,
        html,
      }),
    });

    if (!response.ok) {
      const body = await response.text();
      console.error('Resend request failed', response.status, body);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Resend request failed', error);
    return false;
  }
}
