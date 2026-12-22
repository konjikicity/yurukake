import useSWR from "swr";
import type { User } from "@/lib/auth";
import { useStorage } from "@/lib/storage";

export function useUser() {
  const token = useStorage("token");
  return useSWR<User>(token ? "/api/user" : null);
}
