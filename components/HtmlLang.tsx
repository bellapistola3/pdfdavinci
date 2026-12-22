'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function HtmlLang() {
  const pathname = usePathname() || '/';
  useEffect(() => {
    const bulgarian = pathname === '/bg' || pathname.startsWith('/bg/');
    document.documentElement.lang = bulgarian ? 'bg' : 'en';
  }, [pathname]);
  return null;
}
