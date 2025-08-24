import { create } from "zustand";
import { auth } from "../services/firebase";
import firebase from "firebase/compat/app";
import "firebase/compat/auth";

interface AuthState {
  user: firebase.User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => {
  auth.onAuthStateChanged((user) => {
    set({ user });
  });

  return {
    user: null,
    login: async (email, password) => {
      try {
        const userCredential = await auth.signInWithEmailAndPassword(
          email,
          password
        );
        set({ user: userCredential.user });
      } catch (error: any) {
        console.error("Login error:", error.message);
        throw error;
      }
    },
    logout: async () => {
      try {
        await auth.signOut();
        set({ user: null });
      } catch (error: any) {
        console.error("Logout error:", error.message);
      }
    },
  };
});
