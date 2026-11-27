"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
  useMemo,
} from "react";

type User = {
  name: string;
  email: string;
  role: string;
  plan: "Free" | "Pro";
};

type AuthContextValue = {
  user: User | null;
  isAuthenticated: boolean;
  isInitializing: boolean;
  plan: "Free" | "Pro";
  isPro: boolean;
  login: () => void;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  signupWithEmail: (
    name: string,
    email: string,
    password: string
  ) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

/** Error codes thrown by login/signup; map to translation keys in UI. */
export const AUTH_ERROR_CODES = {
  INVALID_CREDENTIALS: "AUTH_INVALID_CREDENTIALS",
  EMAIL_TAKEN: "AUTH_EMAIL_TAKEN",
  PASSWORD_TOO_SHORT: "AUTH_PASSWORD_TOO_SHORT",
} as const;

const STORAGE_KEY = "mock-auth-user";

const mockUser: User = {
  name: "Maya Lin",
  email: "maya@acme.io",
  role: "Workspace Admin",
  plan: "Pro",
};

const sleep = (ms: number) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener("demo-session", listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener("demo-session", listener);
  };
}

function saveSession(user: User | null) {
  if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  else localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event("demo-session"));
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const raw = useSyncExternalStore(subscribe, () => localStorage.getItem(STORAGE_KEY), () => undefined);
  const isInitializing = raw === undefined;
  const user = useMemo<User | null>(() => {
    if (!raw) return null;
    try {
      const value = JSON.parse(raw);
      return typeof value?.email === "string" && typeof value.name === "string" &&
        (value.plan === "Free" || value.plan === "Pro") ? value : null;
    } catch {
      return null;
    }
  }, [raw]);

  const login = useCallback(() => {
    saveSession(mockUser);
  }, []);

  const loginWithEmail = useCallback(
    async (email: string, password: string) => {
      await sleep(700);
      if (email.includes("error") || password.length < 6) {
        throw new Error(AUTH_ERROR_CODES.INVALID_CREDENTIALS);
      }
      const nextUser: User = {
        name: email.split("@")[0]?.replace(".", " ") || mockUser.name,
        email,
        role: "Workspace Member",
        plan: "Free",
      };
      saveSession(nextUser);
    },
    []
  );

  const signupWithEmail = useCallback(
    async (name: string, email: string, password: string) => {
      await sleep(900);
      if (email.includes("taken")) {
        throw new Error(AUTH_ERROR_CODES.EMAIL_TAKEN);
      }
      if (password.length < 8) {
        throw new Error(AUTH_ERROR_CODES.PASSWORD_TOO_SHORT);
      }
      const nextUser: User = {
        name,
        email,
        role: "Workspace Admin",
        plan: "Free",
      };
      saveSession(nextUser);
    },
    []
  );

  const logout = useCallback(() => {
    saveSession(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isInitializing,
      plan: user?.plan ?? "Free",
      isPro: user?.plan === "Pro",
      login,
      loginWithEmail,
      signupWithEmail,
      logout,
    }),
    [user, isInitializing, login, loginWithEmail, signupWithEmail, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
