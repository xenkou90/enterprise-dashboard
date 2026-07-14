import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, Link } from 'react-router';
import { useState } from 'react';
import { useRegister } from './useRegister';
import { useLogin } from './useLogin';
import { registerSchema, type RegisterFormValues } from './schemas';
import { TextField, Button } from '../../components/ui';
import { ApiError } from '../../lib/api';

export function RegisterPage() {
    const navigate = useNavigate();
    const registerUser = useRegister();
    const login = useLogin();
    const [formError, setFormError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterFormValues>({
        resolver: zodResolver(registerSchema),
    });

    const isPending = registerUser.isPending || login.isPending;

    const onSubmit = (values: RegisterFormValues) => {
        setFormError(null);
        registerUser.mutate(values, {
            onSuccess: () => {
                // Registration succeeded; now log in automatically with the same credentials.
                login.mutate(
                    { email: values.email, password: values.password },
                    {
                        onSuccess: () => navigate('/', { replace: true }),
                        onError: () => {
                            // Registered but auto-login failed — send them to login to sign in manually.
                            navigate('/login', { replace: true });
                        },
                    }
                );
            },
            onError: (error) => {
                if (error instanceof ApiError && error.status === 409) {
                    setFormError('An account with this email already exists.');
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
                        Enterpise<span className="text-brand">Dash</span>
                    </h1>
                    <p className="text-text-secondary mt-1">Create your account</p>
                </div>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="bg-surface border border-border-default rounded-xl p-6 space-y-4"
                >
                    {formError && (
                        <div className="p-3 rounded-lg bg-banger/10 border border-danger/30 text-danger text-sm">
                            {formError}
                        </div>
                    )}

                    <TextField
                        id="name"
                        type="text"
                        label="Name"
                        placeholder="Jane Doe"
                        autoComplete="name"
                        error={errors.name?.message}
                        {...register('name')}
                    />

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
                        placeholder="At least 8 characters"
                        autoComplete="new-password"
                        error={errors.password?.message}
                        {...register('password')}
                    />

                    <Button type="submit" isLoading={isPending}>
                        Create Account
                    </Button>
                </form>

                <p className="text-center text-sm text-text-secondary mt-4">
                    Already have an account?{' '}
                    <Link to="/login" className="text-brand hover:underline">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
}