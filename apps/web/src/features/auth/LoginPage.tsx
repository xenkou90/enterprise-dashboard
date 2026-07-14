import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, useLocation, Link } from 'react-router';
import { useLogin } from './useLogin';
import { loginSchema, type LoginFormValues } from './schemas';
import { TextField, Button } from '../../components/ui';
import { ApiError } from '../../lib/api';
import { useState } from 'react';

export function LoginPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const login = useLogin();
    const [formError, setFormError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
    });

    const from = (location.state as { from?: string })?.from ?? '/';

    const onSubmit = (values: LoginFormValues) => {
        setFormError(null);
        login.mutate(values, {
            onSuccess: () => navigate(from, { replace: true }),
            onError: (error) => {
                if (error instanceof ApiError && error.status === 401) {
                    setFormError('Invalid email or password.');
                } else {
                    setFormError('Something went wrong. Please try again.');
                }
            },
        });
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4">
            <div className="w-full max-w-sm">
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-text-primary">
                        Enterprise<span className="text-brand">Dash</span>
                    </h1>
                    <p className="text-text-secondart mt-1">Sign in to your account</p>
                </div>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="bg-surface border border-border-default rounded-xl p-6 space-y-4"
                >
                    {formError && (
                        <div className="p-3 rounded-lg bg-danger/10 border border-danger/30 text-danger text-sm">
                            {formError}
                        </div>
                    )}

                    <TextField
                        id="email"
                        type="email"
                        label="Email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        error={errors.email?.message}
                        {...register('email')}
                    />

                    <TextField
                        id="password"
                        type="password"
                        label="Password"
                        placeholder="••••••••"
                        autoComplete="current-password"
                        error={errors.password?.message}
                        {...register('password')}
                    />

                    <Button type="submit" isLoading={login.isPending}>
                        Sign in
                    </Button>
                </form>

                <p className="text-center text-sm text-text-secondary mt-4">
                    Don't have an account?{' '}
                    <Link to="/register" className="text-brand hover:underline">
                        Create one
                    </Link>
                </p>
            </div>
        </div>
    );
}