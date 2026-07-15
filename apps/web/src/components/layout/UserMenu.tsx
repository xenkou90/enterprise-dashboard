import { useState, useRef, useEffect } from 'react';
import { LogOut, ChevronDown } from 'lucide-react';
import { useUser, useLogout } from '../../features/auth';
import { useNavigate } from 'react-router';
import { cn } from '../../lib/cn';

export function UserMenu() {
    const { data: user } = useUser();
    const logout = useLogout();
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    // Close the menu when clicking outside of it.
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node )) {
                setOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    if (!user) return null;

    const displayName = user.name ?? user.email;
    const initial = displayName.charAt(0).toUpperCase();

    return (
        <div className="relative" ref={menuRef}>
            <button
                onClick={() => setOpen((o) => !o)}
                className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-surface-hover transition-colors"
                aria-haspopup="menu"
                aria-expanded={open}
            >
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-brand text-brand=foreground text-sm font-semibold">
                    {initial}
                </span>
                <span className="hidden sm:block text-sm font-medium text-text-primary max-w-[10rem] truncate">
                    {displayName}
                </span>
                <ChevronDown size={16} className="text-text-secondary" aria-hidden="true" />
            </button>

            {open && (
                <div
                    role="menu"
                    className={cn(
                        'absolute right-0 mt-2 w-48 z-50',
                        'bg-surface border border-border-default rounded-lg shadow-lg',
                        'py-1'
                    )}
                >
                    <div className="px-3 py-2 border-b border-border-default">
                        <p className="text-sm font-medium text-text-primary truncate">{user.name ?? 'Account'}</p>
                        <p className="text-xs text-text-muted truncate">{user.email}</p>
                    </div>
                    <button
                        role="menuitem"
                        onClick={() => {
                            logout();
                            navigate('/login', { replace: true });
                        }}
                        className="flex items-center gap-2 w-full px-3 py-2 text-sm text-text-secondary hover:bg-surface-hover hover:text-text-primary transition-colors"
                    >
                        <LogOut size={16} aria-hidden="true" />
                        Sign out
                    </button>
                </div>
            )}
        </div>
    );
}