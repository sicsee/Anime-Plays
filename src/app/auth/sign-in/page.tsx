import type { Metadata } from "next";
import { SignInForm } from "@/components/auth/sign-in-form";

export const metadata: Metadata = {
  title: "Entrar",
  description: "Entre na sua conta do Anime Plays para acessar seu diário de animes.",
};

export default function SignInPage() {
  return <SignInForm initialMode="sign-in" />;
}
