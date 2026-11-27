"use server";

// This is your server-side hook. It runs on the server only.
// Right now it just validates the identifier and pretends to advance to the
// password step. Wire it up to your own auth / database / OAuth provider here.

export type SignInState = {
  ok: boolean;
  message: string;
};

export async function signIn(
  _prev: SignInState,
  formData: FormData
): Promise<SignInState> {
  const identifier = String(formData.get("identifier") ?? "").trim();

  if (!identifier) {
    return { ok: false, message: "Please enter your email, mobile, or username." };
  }

  const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier);
  const looksLikePhone = /^\+?[0-9\s\-()]{7,}$/.test(identifier);
  const looksLikeUsername = /^[a-zA-Z0-9._-]{3,}$/.test(identifier);

  if (!looksLikeEmail && !looksLikePhone && !looksLikeUsername) {
    return {
      ok: false,
      message: "That doesn't look like a valid email, mobile, or username.",
    };
  }

  // TODO: replace with your real lookup, e.g.
  //   const user = await db.user.findByIdentifier(identifier);
  //   if (!user) return { ok: false, message: "We couldn't find that account." };
  // then redirect to the password step, send a magic link, start OAuth, etc.

  return {
    ok: true,
    message: `Looks good — next you'd send ${identifier} to the password step.`,
  };
}
