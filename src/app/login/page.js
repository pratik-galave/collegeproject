import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/Button';
import { InputField } from '@/components/InputField';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-[--color-surface] flex items-center justify-center py-24 px-6">
        <div className="w-full max-w-md">
          <div className="bg-[--color-surface-container-lowest] rounded-[32px] p-10 shadow-[var(--shadow-ambient)]">
             <div className="mb-10 text-center">
                <Link href="/" className="text-2xl font-bold tracking-tight text-[--color-on-surface] inline-block mb-2">TechNexus</Link>
                <p className="text-[--color-on-surface-variant]">Sign in to your account</p>
             </div>
             
             <form className="flex flex-col gap-6">
                <InputField label="Email Address" id="email" type="email" placeholder="curator@technexus.com" />
                <InputField label="Password" id="password" type="password" placeholder="••••••••" />
                
                <div className="flex items-center justify-between mt-2">
                   <div className="flex items-center gap-2">
                      <input type="checkbox" id="remember" className="w-4 h-4 rounded text-[--color-primary] border-[--color-outline-variant]" />
                      <label htmlFor="remember" className="text-sm text-[--color-on-surface-variant]">Remember me</label>
                   </div>
                   <Button variant="tertiary" href="#">Forgot password?</Button>
                </div>
                
                <Button className="w-full mt-4">Sign In</Button>
             </form>
             
             <div className="mt-8 text-center text-sm text-[--color-on-surface-variant]">
                Don't have an account? <Link href="/signup" className="text-[--color-primary] font-medium hover:underline">Sign up</Link>
             </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
