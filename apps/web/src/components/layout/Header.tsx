import { Menu } from 'lucide-react';
import { ThemeToggle } from '../../features/theme';
import { UserMenu } from './UserMenu';
import { useUIStore } from '../../stores/ui';

export function Header() {
    const openSidebar = useUIStore((s) => s.openSidebar);

    return (
        <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 lg:px-8 bg-surface border-b border-border-default">
            <button
                onClick={openSidebar}
                aria-label="Open menu"
                className="p-2 rounded-lg text-text-secondary hover:bg-surface-hover lg:hidden"
            >
                <Menu size={20} aria-hidden="true" />
            </button>

            {/* Spacer pushes actions right when hamburger is hidden */}
            <div className="hidden lg:block" />

            <div className="flex items-center gap-2">
                <ThemeToggle />
                <UserMenu />
            </div>
        </header>
    );
}