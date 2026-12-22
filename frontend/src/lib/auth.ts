import { mutate } from "swr";
import api from "./api";
import { writeStorage } from "./storage";

export type User = {
  id: number;
  name: string;
  email: string;
  is_guest: boolean;
  guest_expires_at: string | null;
};

type Session = { token: string; user: User };

function switchSession(token: string | null) {
  writeStorage("token", token);
  return mutate(() => true, undefined, { revalidate: token !== null });
}

export async function login(email: string, password: string) {
  const { data } = await api.post<Session>("/api/login", { email, password });
  await switchSession(data.token);
  return data;
}

export async function register(name: string, email: string, password: string, password_confirmation: string) {
  const { data } = await api.post<Session>("/api/register", {
    name,
    email,
    password,
    password_confirmation,
  });
  await switchSession(data.token);
  return data;
}

export async function startGuest() {
  const { data } = await api.post<Session>("/api/guest");
  await switchSession(data.token);
  return data;
}

export async function logout() {
  await api.post("/api/logout");
  await switchSession(null);
}

export async function getUser() {
  const { data } = await api.get<User>("/api/user");
  return data;
}
