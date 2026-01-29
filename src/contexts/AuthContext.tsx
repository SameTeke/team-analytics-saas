"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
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

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setUser(JSON.parse(stored) as User);
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }
    setIsInitializing(false);
  }, []);

  const login = useCallback(() => {
    setUser(mockUser);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(mockUser));
  }, []);

  const loginWithEmail = useCallback(
    async (email: string, password: string) => {
      await sleep(700);
      if (email === "admin@gmail.com" && password === "admin") {
        const adminUser: User = {
          name: "Admin",
          email,
          role: "Workspace Admin",
          plan: "Pro",
        };
        setUser(adminUser);
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(adminUser));
        return;
      }
      if (email.includes("error") || password.length < 6) {
        throw new Error("Invalid credentials. Please try again.");
      }
      const nextUser: User = {
        name: email.split("@")[0]?.replace(".", " ") || mockUser.name,
        email,
        role: "Workspace Member",
        plan: "Free",
      };
      setUser(nextUser);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
    },
    []
  );

  const signupWithEmail = useCallback(
    async (name: string, email: string, password: string) => {
      await sleep(900);
      if (email.includes("taken")) {
        throw new Error("This email is already in use.");
      }
      if (password.length < 8) {
        throw new Error("Password must be at least 8 characters.");
      }
      const nextUser: User = {
        name,
        email,
        role: "Workspace Admin",
        plan: "Free",
      };
      setUser(nextUser);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
    },
    []
  );

  const logout = useCallback(() => {
    setUser(null);
    window.localStorage.removeItem(STORAGE_KEY);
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
