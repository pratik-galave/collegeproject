import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/Button';
import { InputField } from '@/components/InputField';
import Link from 'next/link';

export default function SignupPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-[--color-surface] flex items-center justify-center py-24 px-6">
        <div className="w-full max-w-md">
          <div className="bg-[--color-surface-container-lowest] rounded-[32px] p-10 shadow-[var(--shadow-ambient)]">
             <div className="mb-10 text-center">
                <h1 className="text-2xl font-bold tracking-tight text-[--color-on-surface] inline-block mb-2">Create Account</h1>
                <p className="text-[--color-on-surface-variant]">Join the TechNexus platform</p>
             </div>
             
             <form className="flex flex-col gap-6">
                <div className="grid grid-cols-2 gap-4">
                  <InputField label="First Name" id="firstName" placeholder="Jane" />
                  <InputField label="Last Name" id="lastName" placeholder="Doe" />
                </div>
                <InputField label="Email Address" id="email" type="email" placeholder="curator@technexus.com" />
                <InputField label="Password" id="password" type="password" placeholder="••••••••" />
                
                <div className="mt-2 text-sm text-[--color-on-surface-variant]">
                   By creating an account, you agree to our <Link href="#" className="underline">Terms of Service</Link> and <Link href="#" className="underline">Privacy Policy</Link>.
                </div>
                
                <Button className="w-full mt-4">Create Account</Button>
             </form>
             
             <div className="mt-8 text-center text-sm text-[--color-on-surface-variant]">
                Already have an account? <Link href="/login" className="text-[--color-primary] font-medium hover:underline">Sign in</Link>
             </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
