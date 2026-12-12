import { goto } from "$app/navigation";

const browser = typeof window !== "undefined";
const TOKEN_KEY = "token";
const USER_KEY = "user";

function bacaUserTersimpan(): { email: string } | null {
  if (!browser) return null;
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as { email: string }) : null;
  } catch {
    return null;
  }
}

export const sesi = $state<{
  token: string | null;
  user: { email: string } | null;
}>({
  token: browser ? localStorage.getItem(TOKEN_KEY) : null,
  user: bacaUserTersimpan(),
});

export function sudahLogin(): boolean {
  return Boolean(sesi.token);
}

export function simpanSesi(token: string, user: { email: string }): void {
  if (browser) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }
  sesi.token = token;
  sesi.user = user;
}

export function logout(): void {
  if (browser) {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }
  sesi.token = null;
  sesi.user = null;
  goto("/login");
}