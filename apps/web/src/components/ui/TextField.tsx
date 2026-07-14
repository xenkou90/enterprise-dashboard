import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
    function TextField({ label, error, id, className, ...props }, ref) {
        return (
            <div className="space-y-1">
                <label htmlFor={id} className="block text-sm font-medium text-text-secondary">
                    {label}
                </label>
                <input
                    id={id}
                    ref={ref}
                    className={cn(
                        'w-full px-3 py-2 rounded-lg text-sm',
                        'bg-background border text-text-primary',
                        'placeholder:text-text-muted',
                        'focus:outline-none focus:ring-2 focus:ring-brand/50',
                        'transition-colors',
                        error ? 'border-danger' : 'border-border-default',
                        className
                    )}
                    aria-invalid={error ? 'true' : undefined}
                    aria-describedby={error ? `${id}-error` : undefined}
                    {...props}
                />
                {error && (
                    <p id={`${id}-error`} className="text-sm text-danger">
                        {error}
                    </p>
                )}
            </div>
        );
    }
);