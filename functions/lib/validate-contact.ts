export type ContactPayload = {
  name: string;
  phone: string;
  message: string;
  turnstileToken: string;
};

const NAME_MAX = 100;
const PHONE_MAX = 30;
const MESSAGE_MIN = 10;
const MESSAGE_MAX = 5000;
const TOKEN_MAX = 2048;

function readField(form: FormData, key: string): string {
  const value = form.get(key);
  return typeof value === 'string' ? value.trim() : '';
}

function collapseControlChars(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function digitCount(value: string): number {
  return (value.match(/\d/g) ?? []).length;
}

export function parseContactForm(
  form: FormData,
): { ok: true; data: ContactPayload } | { ok: false; error: string } {
  const name = collapseControlChars(readField(form, 'name'));
  const phone = collapseControlChars(readField(form, 'phone'));
  const message = readField(form, 'message');
  const turnstileToken = readField(form, 'cf-turnstile-response');

  if (name.length < 2 || name.length > NAME_MAX) {
    return { ok: false, error: 'invalid_name' };
  }

  if (phone.length === 0 || phone.length > PHONE_MAX || digitCount(phone) < 10) {
    return { ok: false, error: 'invalid_phone' };
  }

  if (message.length < MESSAGE_MIN || message.length > MESSAGE_MAX) {
    return { ok: false, error: 'invalid_message' };
  }

  if (turnstileToken.length === 0 || turnstileToken.length > TOKEN_MAX) {
    return { ok: false, error: 'invalid_turnstile' };
  }

  return {
    ok: true,
    data: { name, phone, message, turnstileToken },
  };
}
