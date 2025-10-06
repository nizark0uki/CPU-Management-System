'use client'
import './globals.css'
import { AuthProvider, useAuth } from '@/app/context/AuthContext';
import SideNav from '@/app/components/SideNav';
import { usePathname } from 'next/navigation';

function LayoutWithAuth({ children }) {
  const { user } = useAuth();
  const pathname = usePathname();

  const showSideNav = user && pathname !== '/login';

  return (
    <>
      {showSideNav && <SideNav />}
      <main className={showSideNav ? "ml-72 flex-1 p-8 bg-gray-50 min-h-screen" : "flex-1 min-h-screen"}>
        {children}
      </main>
    </>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>CPU Management System</title>
      </head>
      <body>
        <AuthProvider>
          <LayoutWithAuth>{children}</LayoutWithAuth>
        </AuthProvider>
      </body>
    </html>
  );
}