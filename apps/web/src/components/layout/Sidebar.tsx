import { NavLink } from 'react-router';
import { X } from 'lucide-react';
import { navItems } from '../../app/navigation';
import { useUIStore } from '../../stores/ui';
import { cn } from '../../lib/cn';

export function Sidebar() {
    const sidebarOpen = useUIStore((s) => s.sidebarOpen);
    const closeSidebar = useUIStore((s) => s.closeSidebar);

    return (
        <>
            {/* Mobile backdrop */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                    onClick={closeSidebar}
                    aria-hidden="true"
                />
            )}

            {/* Sidebar */}
            <aside
                className={cn(
                    'fixed inset-y-0 left-0 z-50 w-64 bg-surface border-r border-border-default',
                    'flex flex-col',
                    'transition-transform duration-200 ease-in-out',
                    'lg:translate-x-0',
                    sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                )}
            >
                {/* Brand / logo area */}
                <div className="flex items-center justify-between h-16 px-6 border-b border-border-default">
                    <span className="text-lg font-bold text-text-primary">
                        Enterprise<span className="text-brand">Dash</span>
                    </span>
                    <button
                        onClick={closeSidebar}
                        aria-label="Close menu"
                        className="p-1 rounded-md text-text-secondary hovr:bg-surface-hover lg:hidden"
                    >
                        <X size={20} aria-hidden="true" />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-3 py-4 space-y-1" aria-label="Main navigation">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/'}
                            onClick={closeSidebar}
                            className={({ isActive }) =>
                                cn(
                                    'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                                    isActive
                                        ? 'bg-brand text-brand-foreground'
                                        : 'text-text-secondary hover:bg-surface-hover hover:text-text-primary'
                                )
                            }
                        >
                            <item.icon size={18} aria-hidden="true" />
                            {item.label}
                        </NavLink>
                    ))}
                </nav>
            </aside>
        </>
    );
}