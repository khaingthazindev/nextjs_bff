
import {cookies} from "next/headers";

export default async function getAuthToken() {
  const cookieStore = await cookies()
  let authToken = cookieStore.get('auth-token');
  return authToken?.value;
}