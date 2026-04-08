'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated } from '@/lib/auth';
import { EyeIcon } from '@heroicons/react/24/outline';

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
          <EyeIcon className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-text-primary">Eyesight</h1>
        <p className="text-text-secondary">Loading...</p>
      </div>
    </div>
  );
}
