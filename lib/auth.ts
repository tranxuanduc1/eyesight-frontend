const TOKEN_KEY = 'eyesight_token';
const USER_KEY = 'eyesight_user';

export function getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(TOKEN_KEY, token);
    document.cookie = `eyesight_token=${token}; path=/; SameSite=Lax`;
}

export function removeToken(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    document.cookie = 'eyesight_token=; path=/; Max-Age=0; SameSite=Lax';
    document.cookie = 'eyesight_role=; path=/; Max-Age=0; SameSite=Lax';
}

export function setRoleCookie(role: string): void {
    if (typeof window === 'undefined') return;
    document.cookie = `eyesight_role=${role}; path=/; SameSite=Lax`;
}

export function isAuthenticated(): boolean {
    return !!getToken();
}

export function getUserId(): number | null {
    if (typeof window === 'undefined') return null;
    const userStr = localStorage.getItem(USER_KEY);
    if (!userStr) return null;
    try {
        const user = JSON.parse(userStr);
        return user.id;
    } catch {
        return null;
    }
}

export function setUser(user: { id: number; email: string; name?: string; role?: string }): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function getUser(): { id: number; email: string; name?: string; role?: string } | null {
    if (typeof window === 'undefined') return null;
    const userStr = localStorage.getItem(USER_KEY);
    if (!userStr) return null;
    try {
        return JSON.parse(userStr);
    } catch {
        return null;
    }
}
