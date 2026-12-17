import type { Metadata } from "next";
import { SignInForm } from "@/components/auth/sign-in-form";

export const metadata: Metadata = {
  title: "Criar conta",
  description: "Crie sua conta no Anime Plays e comece a organizar seu diário de animes.",
};

export default function SignUpPage() {
  return <SignInForm initialMode="sign-up" />;
}
