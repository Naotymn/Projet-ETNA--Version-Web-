import { Home, Grid3x3, Calendar, Mail, MessageSquare, Search } from 'lucide-react';
import { Link, useLocation, Outlet } from 'react-router';
import { EtnaLogo } from './EtnaLogo';
import { ScrollRestoration } from './ScrollRestoration';

export function Layout() {
  const location = useLocation();

  const navItems = [
    { icon: Home, path: '/', label: 'Accueil' },
    { icon: Grid3x3, path: '/modules', label: 'Modules' },
    { icon: Calendar, path: '/planning', label: 'Planning' },
    { icon: Mail, path: '/messagerie', label: 'Messagerie', badge: '4', badgeColor: 'bg-red-500' },
    { icon: MessageSquare, path: '/murs', label: 'Murs', badge: '99+', badgeColor: 'bg-blue-500' }
  ];

  return (
    <div className="min-h-screen bg-[#141E2E] relative overflow-x-hidden">
      {/* Pattern diagonal SVG */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0L60 60M0 60L60 0' stroke='rgba(59,130,246,0.06)' stroke-width='1' fill='none'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Watermark ETNA */}
      <div className="fixed bottom-8 right-8 pointer-events-none select-none opacity-[0.07] text-[80px] sm:text-[150px] font-bold text-[#3B82F6] z-0 hidden sm:block">
        ETNA
      </div>

      {/* Navbar Sticky */}
      <nav className="sticky top-0 z-50 h-[60px] bg-[#141E2E]/80 backdrop-blur-sm border-b border-white/5 shadow-[0_1px_0_0_rgba(59,130,246,0.2)]">
        <div className="h-full px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo */}
          <Link to="/" className="hover:opacity-80 transition-opacity flex-shrink-0">
            <EtnaLogo />
          </Link>

          {/* Navigation Icons */}
          <div className="flex items-center gap-3 sm:gap-6 md:gap-8">
            {navItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={index}
                  to={item.path}
                  className="relative group cursor-pointer"
                >
                  <Icon className={`w-4 h-4 sm:w-5 sm:h-5 transition-colors ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} />
                  {isActive && (
                    <div className="absolute -bottom-[19px] left-0 right-0 h-[2px] bg-[#3B82F6]"></div>
                  )}
                  {item.badge && (
                    <div className={`absolute -top-1 ${item.badge === '99+' ? '-right-3' : '-right-2'} ${item.badgeColor} text-white ${item.badge === '99+' ? 'text-[9px]' : 'text-[10px]'} font-bold rounded-full ${item.badge === '99+' ? 'px-1.5 py-0.5 min-w-[22px]' : 'w-4 h-4'} flex items-center justify-center`}>
                      {item.badge}
                    </div>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Search & Avatar */}
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Rechercher..."
                className="bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-[#3B82F6] w-48 lg:w-64"
              />
            </div>
            <button className="md:hidden p-2 hover:bg-white/5 rounded-lg transition-colors">
              <Search className="w-5 h-5 text-gray-400" />
            </button>
            <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#3B82F6] rounded-md flex items-center justify-center text-white font-bold text-xs sm:text-sm flex-shrink-0">
              DP
            </div>
          </div>
        </div>
      </nav>

      {/* Contenu Principal */}
      <main className="relative z-10">
        <ScrollRestoration />
        <Outlet />
      </main>
    </div>
  );
}
