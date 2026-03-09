import dotenv from 'dotenv';

dotenv.config();

function required(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function optional(name: string, fallback = ''): string {
  return process.env[name]?.trim() || fallback;
}

function list(name: string, fallback: string[]): string[] {
  const raw = process.env[name]?.trim();
  if (!raw) return fallback;
  return raw
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean);
}

export const env = {
  baseUrl: required('BASE_URL'),
  healthcheckPath: optional('HEALTHCHECK_PATH', '/health'),
  criticalPaths: list('CRITICAL_PATHS', ['/']),
  expectedTitleRegex: optional('EXPECTED_TITLE_REGEX', '.*'),
  loginPath: optional('LOGIN_PATH', '/login'),
  loginUsername: optional('LOGIN_USERNAME'),
  loginPassword: optional('LOGIN_PASSWORD'),
  loginUsernameSelector: optional('LOGIN_USERNAME_SELECTOR', 'input[name="email"]'),
  loginPasswordSelector: optional('LOGIN_PASSWORD_SELECTOR', 'input[name="password"]'),
  loginSubmitSelector: optional('LOGIN_SUBMIT_SELECTOR', 'button[type="submit"]'),
  postLoginAssertSelector: optional('POST_LOGIN_ASSERT_SELECTOR', '[data-test="dashboard"]')
};

export function hasLoginFlowConfig(): boolean {
  return Boolean(env.loginUsername && env.loginPassword);
}
