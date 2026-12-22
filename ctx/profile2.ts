import { getUser } from "./users";

export async function showEmail(id: string) {
  const user = getUser(id);
  return user.email;
}


