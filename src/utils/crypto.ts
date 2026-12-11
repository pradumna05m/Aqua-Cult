function toHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function generateSaltHex(lengthBytes = 16): string {
  const bytes = new Uint8Array(lengthBytes);
  window.crypto.getRandomValues(bytes);
  return toHex(bytes);
}

export async function hashPinSha256(pin: string, saltHex: string): Promise<string> {
  const subtle = window.crypto?.subtle;
  if (!subtle) {
    throw new Error('SubtleCrypto is not available in this browser context.');
  }
  const encoder = new TextEncoder();
  const data = encoder.encode(`${saltHex}:${pin}`);
  const digest = await subtle.digest('SHA-256', data);
  return toHex(new Uint8Array(digest));
}

export async function verifyPinSha256(
  pin: string,
  saltHex: string,
  expectedHash: string
): Promise<boolean> {
  const computed = await hashPinSha256(pin, saltHex);
  if (computed.length !== expectedHash.length) return false;
  let diff = 0;
  for (let i = 0; i < computed.length; i++) {
    diff |= computed.charCodeAt(i) ^ expectedHash.charCodeAt(i);
  }
  return diff === 0;
}
