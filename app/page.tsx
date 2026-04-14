'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated } from '@/lib/auth';
import Image from 'next/image';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Redirect based on auth status
    const checkAuth = () => {
      if (isAuthenticated()) {
        router.push('/chat');
      } else {
        router.push('/login');
      }
    };

    // Small delay to check localStorage
    const timer = setTimeout(checkAuth, 100);
    return () => clearTimeout(timer);
  }, [router]);

  // Show loading state while redirecting
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <div className="w-20 h-20 rounded-2xl bg-primary flex items-center justify-center animate-pulse">
          <Image src="/logo_eyesight.png" alt="Eyesight Logo" width={40} height={40} />
        </div>
        <h1 className="text-2xl font-bold text-text-primary">Eyesight</h1>
        <p className="text-text-secondary">Loading...</p>
      </div>
    </div>
  );
}
