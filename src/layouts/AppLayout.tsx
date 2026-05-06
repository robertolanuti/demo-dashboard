import { Bell, Car, Gauge, Map, Settings } from 'lucide-react';
import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { useLogout } from '../hooks/useTelematics';
import { useAuthStore } from '../store/authStore';

const navItems = [
  { to: '/', label: 'Dashboard', icon: Gauge },
  { to: '/vehicles', label: 'Vehicles', icon: Car },
  { to: '/events', label: 'Events & alarms', icon: Bell },
  { to: '/settings', label: 'Provider settings', icon: Settings },
];

export function AppLayout({ children }: { children: ReactNode }) {
  const tenant = useAuthStore((state) => state.tenant);
  const user = useAuthStore((state) => state.user);
  const logout = useLogout();

  return (
    <div className="min-h-screen bg-slate-100 text-slate-950 lg:flex">
      <aside className="bg-slate-950 text-white lg:fixed lg:inset-y-0 lg:w-72">
        <div className="flex h-full flex-col p-5">
          <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-4">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-500"><Map size={22} /></div>
            <div>
              <p className="font-bold">Telematics</p>
              <p className="text-xs text-slate-300">Strangler-ready fleet UI</p>
            </div>
          </div>
          <nav className="mt-8 grid gap-2">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({ isActive }) => `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${isActive ? 'bg-white text-slate-950' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}>
                <item.icon size={18} /> {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-auto rounded-2xl bg-white/10 p-4 text-sm">
            <p className="font-semibold">{user?.name ?? 'Demo user'}</p>
            <p className="text-slate-300">{tenant?.name ?? 'Local tenant'}</p>
            <button onClick={() => logout.mutate()} className="mt-4 rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/20">Sign out</button>
          </div>
        </div>
      </aside>
      <main className="min-h-screen flex-1 p-4 sm:p-6 lg:ml-72 lg:p-8">{children}</main>
    </div>
  );
}
