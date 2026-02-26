'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSidebar } from '@/context/SidebarContext';

const Sidebar = () => {
  const pathname = usePathname();
  const { isOpen, setIsOpen } = useSidebar();

  const items = [
    { label: 'Companies', href: '/companies', icon: '🏢' },
    { label: 'Lists', href: '/lists', icon: '📋' },
    { label: 'Saved Searches', href: '/saved-searches', icon: '🔍' },
    { label: 'Thesis', href: '/thesis', icon: '🎯' },
  ];

  return (
    <>
      <div className={`${
        isOpen ? 'w-64' : 'w-20'
      } bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white h-screen fixed left-0 top-0 border-r border-slate-700 transition-all duration-300 shadow-xl z-50`}>
        {/* Logo */}
        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center font-bold text-sm">
              VC
            </div>
            {isOpen && <span className="font-bold text-lg">Scout</span>}
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {items.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                {isOpen && <span className="text-sm font-medium">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Toggle Button */}
        <div className="absolute bottom-4 left-4 right-4">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full p-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-white transition-colors"
          >
            {isOpen ? '←' : '→'}
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
