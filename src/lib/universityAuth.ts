export const DEFAULT_ALLOWED_DOMAINS = ['unsa.edu.pe', '*.edu.pe', '*.edu'] as const;

export interface EmailValidationResult {
  valid: boolean;
  email: string;
  domain: string;
  reason?: string;
}

/**
 * Comprueba si un dominio cumple un patrón exacto ("unsa.edu.pe")
 * o un patrón con comodín de subdominio ("*.edu.pe", "*.edu").
 */
export function matchesDomainPattern(domain: string, pattern: string): boolean {
  const normalizedDomain = domain.trim().toLowerCase();
  const normalizedPattern = pattern.trim().toLowerCase();

  if (!normalizedDomain || !normalizedPattern) return false;

  if (normalizedPattern.startsWith('*.')) {
    const suffix = normalizedPattern.slice(1); // ej. ".edu.pe"
    return normalizedDomain.endsWith(suffix) && normalizedDomain.length > suffix.length;
  }

  return normalizedDomain === normalizedPattern;
}

/**
 * Valida que el correo tenga formato válido y pertenezca a una universidad permitida.
 */
export function validateUniversityEmail(
  rawEmail: string,
  allowedPatterns: readonly string[] = DEFAULT_ALLOWED_DOMAINS
): EmailValidationResult {
  const email = rawEmail.trim().toLowerCase();
  const basicFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!basicFormat.test(email)) {
    return {
      valid: false,
      email,
      domain: '',
      reason: 'Ingresa un correo electrónico válido.',
    };
  }

  const domain = email.split('@')[1] ?? '';
  const allowed = allowedPatterns.some((pattern) => matchesDomainPattern(domain, pattern));

  if (!allowed) {
    return {
      valid: false,
      email,
      domain,
      reason:
        'Solo se permiten correos institucionales universitarios (por ejemplo @unsa.edu.pe o dominios .edu.pe / .edu).',
    };
  }

  return {
    valid: true,
    email,
    domain,
  };
}
