import { SignIn } from "@clerk/nextjs";
import Image from "next/image";

export default function SignInPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 bg-slate-50">
      <div className="mb-8 text-center">
        <Image
          src="/logo.png"
          alt="JIVYYA Logo"
          width={64}
          height={64}
          className="mx-auto mb-3 object-contain"
          priority
        />
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Jivyya Portal</h1>
        <p className="text-sm text-slate-600 mt-1">Sign in to your clinical or administrative account</p>
      </div>
      <SignIn
        appearance={{
          elements: {
            rootBox: "mx-auto shadow-lg rounded-xl",
            card: "shadow-none border border-slate-200",
          },
        }}
      />
    </main>
  );
}
