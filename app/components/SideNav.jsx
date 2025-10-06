'use client'
import Link from 'next/link';
import { useAuth } from '../context/AuthContext';

const SideNav = () => {
  const { logout } = useAuth();
  return (
    <nav className="fixed top-0 left-0 h-screen w-72 bg-gradient-to-b from-gray-100 to-gray-200 text-gray-900 border-r border-gray-300/50">
      <div className="flex flex-col h-full">
        {/* Logo and Title */}
        <Link href="/" className="flex flex-col items-center gap-2 p-8 border-b border-gray-300/50">
          <img
            src="/cpu.jpg"
            alt="CPU ISIMM Logo"
            className="w-25 h-25 rounded-full object-cover border-2 border-gray-400"
          />
          <span className="text-2xl font-bold tracking-tight text-gray-800">CPU Management</span>
          <span className="text-2xl font-bold tracking-tight text-gray-800">System</span>
        </Link>

        {/* Navigation Links */}
        <div className="flex flex-col gap-1 pt-6 flex-1">
          <Link
            href="/workshops"
            className="flex items-center gap-3 py-3 px-4 hover:bg-blue-500/80 hover:text-white transition-colors duration-200 font-medium text-gray-700 bg-gray-300/50"
          >
            <img
              src="/workshop.png"
              alt="Workshops"
              className="w-6 h-6 object-contain"
            />
            Workshops
          </Link>
          <Link
            href="/attendance"
            className="flex items-center gap-3 py-3 px-4  hover:bg-blue-500/80 hover:text-white transition-colors duration-200 font-medium text-gray-700 bg-gray-300/50"
          >
            <img
              src="/members.png"
              alt="Members"
              className="w-6 h-6 object-contain"
            />
            Attendance
          </Link>
          <Link
            href="/send-emails"
            className="flex items-center gap-3 py-3 px-4 hover:bg-blue-500/80 hover:text-white transition-colors duration-200 font-medium text-gray-700 bg-gray-300/50"
          >
            <img
              src="/email.png"
              alt="Send Emails"
              className="w-6 h-6 object-contain"
            />
            Send Emails
          </Link>
          <Link
            href="/certificates"
            className="flex items-center gap-3 py-3 px-4 hover:bg-blue-500/80 hover:text-white transition-colors duration-200 font-medium text-gray-700 bg-gray-300/50"
          >
            <img
              src="/certificate.png"
              alt="Certificates"
              className="w-6 h-6 object-contain"
            />
            Certificates
          </Link>
        </div>
        <button
          onClick={logout}
          className="m-4 mt-auto bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default SideNav;