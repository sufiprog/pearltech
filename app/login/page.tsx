import { Metadata } from "next"
import { LoginForm } from "@/components/auth/login-form"

export const metadata: Metadata = {
  title: "Log In | PearlTech",
  description: "Log in to your PearlTech account to access your automation dashboard.",
}

export default function LoginPage() {
  return <LoginForm />
}
