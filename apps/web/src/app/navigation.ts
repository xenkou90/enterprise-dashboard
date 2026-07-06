export interface NavItem {
    label: string;
    path: string;
}

export const navItems: NavItem[] = [
    { label: 'Dashboard', path: '/' },
    { label: 'Analytics', path: '/analytics' },
    { label: 'Users', path: '/users' },
    { label: 'Settings', path: '/settings' },
];