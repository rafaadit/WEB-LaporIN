'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getUser, isAdmin } from '@/lib/auth';

export default function AdminGuard({ children }) {
  const router = useRouter();

  useEffect(() => {
    const user = getUser();
    if (!user || !isAdmin(user)) {
      router.replace('/home');
    }
  }, [router]);

  return children;
}
