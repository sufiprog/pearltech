import { Metadata } from "next"
import { SignupForm } from "@/components/auth/signup-form"

export const metadata: Metadata = {
  title: "Sign Up | PearlTech",
  description: "Create your PearlTech account and start automating your business today.",
}

export default function SignupPage() {
  return <SignupForm />
}
