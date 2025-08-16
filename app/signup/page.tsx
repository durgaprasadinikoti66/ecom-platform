import { SignupForm } from "@/components/auth/signup-form"

export default function SignupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/50">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground">EcomHub</h1>
          <p className="text-muted-foreground mt-2">Create your account</p>
        </div>
        <SignupForm />
      </div>
    </div>
  )
}
