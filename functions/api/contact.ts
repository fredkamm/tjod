import { parseContactForm } from '../lib/validate-contact';
import { sendContactEmail } from '../lib/send-contact-email';
import { verifyTurnstileToken } from '../lib/verify-turnstile';

function redirectToContact(request: Request, query: string): Response {
  const url = new URL('/contact/', request.url);
  url.search = query;
  return Response.redirect(url.href, 303);
}

export const onRequestGet: PagesFunction<Env> = async () => {
  return new Response('Method Not Allowed', { status: 405 });
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  let form: FormData;

  try {
    form = await request.formData();
  } catch {
    return redirectToContact(request, 'error=invalid');
  }

  const honeypot = form.get('company');
  if (typeof honeypot === 'string' && honeypot.trim() !== '') {
    return redirectToContact(request, 'sent=1');
  }

  if (!env.RESEND_API_KEY || !env.TURNSTILE_SECRET_KEY || !env.CONTACT_TO_EMAIL) {
    return redirectToContact(request, 'error=config');
  }

  const parsed = parseContactForm(form);
  if (!parsed.ok) {
    return redirectToContact(request, `error=${parsed.error}`);
  }

  const requestUrl = new URL(request.url);
  const verified = await verifyTurnstileToken({
    secret: env.TURNSTILE_SECRET_KEY,
    token: parsed.data.turnstileToken,
    remoteIp: request.headers.get('CF-Connecting-IP'),
    expectedHostname: requestUrl.hostname,
  });

  if (!verified) {
    return redirectToContact(request, 'error=turnstile');
  }

  const sent = await sendContactEmail({
    apiKey: env.RESEND_API_KEY,
    toEmail: env.CONTACT_TO_EMAIL,
    payload: parsed.data,
  });

  if (!sent) {
    return redirectToContact(request, 'error=send');
  }

  return redirectToContact(request, 'sent=1');
};
