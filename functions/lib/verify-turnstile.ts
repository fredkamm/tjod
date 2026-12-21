type TurnstileResult = {
  success?: boolean;
  action?: string;
  hostname?: string;
};

export async function verifyTurnstileToken(options: {
  secret: string;
  token: string;
  remoteIp: string | null;
  expectedHostname: string;
}): Promise<boolean> {
  const body = new URLSearchParams({
    secret: options.secret,
    response: options.token,
  });

  if (options.remoteIp) {
    body.set('remoteip', options.remoteIp);
  }

  let result: TurnstileResult;

  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    });

    if (!response.ok) {
      return false;
    }

    result = (await response.json()) as TurnstileResult;
  } catch {
    return false;
  }

  if (result.success !== true) {
    return false;
  }

  if (result.action && result.action !== 'contact') {
    return false;
  }

  if (result.hostname && result.hostname !== options.expectedHostname) {
    return false;
  }

  return true;
}
