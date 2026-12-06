const UVA_EMAIL_PATTERN = /^[A-Z0-9._%+-]+@virginia\.edu$/i;

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function isVirginiaEmail(email: string): boolean {
  return UVA_EMAIL_PATTERN.test(normalizeEmail(email));
}

export function validateCredentials(email: string, password: string): string | null {
  if (!isVirginiaEmail(email)) {
    return "Use your @virginia.edu email address.";
  }

  if (!password) {
    return "Enter your password.";
  }

  if (password.length < 6) {
    return "Password must be at least 6 characters.";
  }

  return null;
}
