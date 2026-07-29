import "server-only";

import { cookies } from "next/headers";
import { Account, Client, type Models } from "node-appwrite";
import { z } from "zod";

export const ADMIN_SESSION_COOKIE = "acrylic_admin_session";

const adminConfigSchema = z.object({
  endpoint: z.url(),
  projectId: z.string().trim().min(1),
  apiKey: z.string().trim().min(20),
  adminEmails: z
    .string()
    .transform((value) =>
      value
        .split(",")
        .map((email) => email.trim().toLowerCase())
        .filter(Boolean),
    )
    .refine((emails) => emails.length > 0),
});

function getAdminConfig() {
  return adminConfigSchema.parse({
    endpoint: process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT,
    projectId: process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID,
    apiKey: process.env.APPWRITE_API_KEY,
    adminEmails: process.env.ADMIN_EMAILS,
  });
}

function createAccountClient(options?: { apiKey?: string; session?: string }) {
  const config = getAdminConfig();
  const client = new Client()
    .setEndpoint(config.endpoint)
    .setProject(config.projectId);

  if (options?.apiKey) {
    client.setKey(options.apiKey);
  }

  if (options?.session) {
    client.setSession(options.session);
  }

  return new Account(client);
}

function isAllowedAdmin(email: string) {
  const config = getAdminConfig();
  return config.adminEmails.includes(email.trim().toLowerCase());
}

export async function createAdminSession(
  email: string,
  password: string,
): Promise<Models.Session> {
  const config = getAdminConfig();
  const account = createAccountClient({ apiKey: config.apiKey });
  const session = await account.createEmailPasswordSession({ email, password });

  if (!session.secret) {
    throw new Error("Appwrite did not return a server session secret.");
  }

  const sessionAccount = createAccountClient({ session: session.secret });
  const user = await sessionAccount.get();

  if (!isAllowedAdmin(user.email)) {
    await sessionAccount.deleteSession({ sessionId: "current" });
    throw new Error("This account is not authorized for website editing.");
  }

  return session;
}

export async function getAdminUser(): Promise<Models.User | null> {
  try {
    const cookieStore = await cookies();
    const session = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;

    if (!session) {
      return null;
    }

    const user = await createAccountClient({ session }).get();
    return isAllowedAdmin(user.email) ? user : null;
  } catch {
    return null;
  }
}
export async function deleteAdminSession() {
  const cookieStore = await cookies();
  const session = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;

  if (session) {
    try {
      await createAccountClient({ session }).deleteSession({
        sessionId: "current",
      });
    } catch {
      // The local cookie is still removed when Appwrite already expired it.
    }
  }
}
