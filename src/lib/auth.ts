const USERS_KEY = "aruvi_auth_users_v1";
const SESSION_KEY = "aruvi_auth_session_v1";
const AUTH_EVENT = "aruvi-auth-change";

export interface StoredUser {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  salt: string;
  passwordHash: string;
  createdAt: string;
}

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
}

export interface AuthResult {
  ok: boolean;
  error?: string;
  user?: AuthUser;
}

function readUsers(): StoredUser[] {
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeUsers(users: StoredUser[]) {
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function notifyAuthChange() {
  window.dispatchEvent(new Event(AUTH_EVENT));
}

function toPublicUser(user: StoredUser): AuthUser {
  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    mobile: user.mobile,
  };
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function normalizeMobile(mobile: string): string {
  return mobile.replace(/[^\d]/g, "");
}

function randomHex(byteCount = 16): string {
  const bytes = new Uint8Array(byteCount);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

async function hashPassword(password: string, salt: string): Promise<string> {
  const data = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

export function getCurrentUser(): AuthUser | null {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function subscribeAuth(callback: (user: AuthUser | null) => void): () => void {
  const handler = () => callback(getCurrentUser());
  window.addEventListener(AUTH_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(AUTH_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

export async function signUpAccount(input: {
  fullName: string;
  email: string;
  mobile: string;
  password: string;
}): Promise<AuthResult> {
  const fullName = input.fullName.trim();
  const email = normalizeEmail(input.email);
  const mobile = normalizeMobile(input.mobile);

  if (!fullName) return { ok: false, error: "Please enter your full name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (mobile.length < 10 || mobile.length > 15) {
    return { ok: false, error: "Please enter a valid mobile number (10–15 digits)." };
  }
  if (input.password.length < 6) {
    return { ok: false, error: "Password must be at least 6 characters long." };
  }

  const users = readUsers();
  if (users.some((u) => u.email === email)) {
    return { ok: false, error: "An account with this email already exists." };
  }
  if (users.some((u) => u.mobile === mobile)) {
    return { ok: false, error: "An account with this mobile number already exists." };
  }

  const salt = randomHex(16);
  const passwordHash = await hashPassword(input.password, salt);
  const newUser: StoredUser = {
    id: `usr_${Date.now()}`,
    fullName,
    email,
    mobile,
    salt,
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  writeUsers([...users, newUser]);
  const publicUser = toPublicUser(newUser);
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(publicUser));
  notifyAuthChange();
  return { ok: true, user: publicUser };
}

export async function signInAccount(input: {
  identifier: string;
  password: string;
}): Promise<AuthResult> {
  const rawId = input.identifier.trim();
  if (!rawId) {
    return { ok: false, error: "Please enter your email address or mobile number." };
  }
  if (!input.password) {
    return { ok: false, error: "Please enter your password." };
  }

  const users = readUsers();
  const isEmail = rawId.includes("@");
  const normalized = isEmail ? normalizeEmail(rawId) : normalizeMobile(rawId);

  const user = users.find((u) =>
    isEmail ? u.email === normalized : u.mobile === normalized
  );
  if (!user) {
    return { ok: false, error: "No account found for that email or mobile number." };
  }

  const attemptHash = await hashPassword(input.password, user.salt);
  if (attemptHash !== user.passwordHash) {
    return { ok: false, error: "Incorrect password. Please try again." };
  }

  const publicUser = toPublicUser(user);
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(publicUser));
  notifyAuthChange();
  return { ok: true, user: publicUser };
}

export async function resetAccountPassword(input: {
  identifier: string;
  newPassword: string;
}): Promise<AuthResult> {
  const rawId = input.identifier.trim();
  if (!rawId) {
    return { ok: false, error: "Enter your registered email or mobile number." };
  }
  if (input.newPassword.length < 6) {
    return { ok: false, error: "New password must be at least 6 characters long." };
  }

  const users = readUsers();
  const isEmail = rawId.includes("@");
  const normalized = isEmail ? normalizeEmail(rawId) : normalizeMobile(rawId);
  const idx = users.findIndex((u) =>
    isEmail ? u.email === normalized : u.mobile === normalized
  );

  if (idx === -1) {
    return { ok: false, error: "No account found for that email or mobile number." };
  }

  const salt = randomHex(16);
  const passwordHash = await hashPassword(input.newPassword, salt);
  users[idx] = { ...users[idx], salt, passwordHash };
  writeUsers(users);
  return { ok: true, user: toPublicUser(users[idx]) };
}

export function signOutAccount() {
  window.localStorage.removeItem(SESSION_KEY);
  notifyAuthChange();
}
