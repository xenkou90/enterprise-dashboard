import { type ButtonHTMLAttributes } from "react";
import { cn } from '../../lib/cn';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    isLoading?: boolean;
}

export function Button({ isLoading, disabled, children, className, ...props}: ButtonProps) {
    return (
        <button
            disabled={disabled || isLoading}
            className={cn(
                'w-full py-2 rounded-lg font-medium text-sm',
                'bg-brand text-brand-foreground',
                'hover:bg-brand-hover',
                'focus:outline-none focus:ring-2 focus:ring-brand/50',
                'disabled:opacity-50 disabled:cursor-not-allowed',
                'transition-colors',
                className
            )}
            {...props}
        >
            {isLoading ? 'Please wait...' : children}
        </button>
    );
}