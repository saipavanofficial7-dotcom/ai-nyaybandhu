import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Scale, Lock, Mail, ChevronRight, ArrowLeft, UserPlus } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';

const Register = () => {
    const navigate = useNavigate();
    const { signup } = useAuth();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }

        if (password.length < 6) {
            toast.error('Password must be at least 6 characters');
            return;
        }

        setIsLoading(true);

        try {
            // Mock signup
            await new Promise(resolve => setTimeout(resolve, 1000));

            signup({
                id: 'mock-user-' + Math.random().toString(36).substr(2, 9),
                email,
                name,
                verified: true
            });

            toast.success('Account created successfully!');
            navigate('/dashboard');
        } catch (error) {
            toast.error('Registration failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen gradient-hero flex flex-col">
            <div className="tricolor-stripe" />

            <div className="flex-1 flex items-center justify-center px-4 py-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-md"
                >
                    <div className="flex flex-col items-center mb-8">
                        <button
                            onClick={() => navigate('/')}
                            className="mb-6 flex items-center gap-2 text-primary-foreground/80 hover:text-white transition-colors self-start"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            <span>Back to home</span>
                        </button>
                        <div className="w-16 h-16 rounded-2xl bg-saffron flex items-center justify-center shadow-glow mb-4">
                            <Scale className="h-8 w-8 text-saffron-foreground" />
                        </div>
                        <h1 className="text-3xl font-heading font-bold text-white tracking-tight">
                            NyayBandhu
                        </h1>
                        <p className="text-white/60 text-sm">Join Our Legal Platform</p>
                    </div>

                    <Card className="shadow-2xl border-none backdrop-blur-md bg-white/95">
                        <CardHeader className="text-center pb-2">
                            <CardTitle className="text-2xl font-bold">Create Account</CardTitle>
                            <CardDescription>Get started with your AI legal assistant</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleRegister} className="space-y-4 mt-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Full Name</Label>
                                    <div className="relative">
                                        <UserPlus className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="name"
                                            type="text"
                                            placeholder="Your Name"
                                            className="pl-10 h-11"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email Address</Label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="email"
                                            type="email"
                                            placeholder="name@example.com"
                                            className="pl-10 h-11"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="password">Password</Label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="password"
                                            type="password"
                                            placeholder="••••••••"
                                            className="pl-10 h-11"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="confirmPassword"
                                            type="password"
                                            placeholder="••••••••"
                                            className="pl-10 h-11"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>
                                <Button
                                    type="submit"
                                    className="w-full h-12 text-lg font-bold gradient-saffron text-white mt-4"
                                    disabled={isLoading}
                                >
                                    {isLoading ? 'Creating Account...' : 'Sign Up'}
                                    {!isLoading && <ChevronRight className="ml-2 h-5 w-5" />}
                                </Button>
                            </form>

                            <div className="mt-8 text-center">
                                <p className="text-sm text-muted-foreground">
                                    Already have an account?{' '}
                                    <button
                                        onClick={() => navigate('/login')}
                                        className="text-primary font-bold hover:underline"
                                    >
                                        Login
                                    </button>
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <p className="mt-12 text-center text-white/40 text-xs uppercase tracking-widest font-medium">
                        A Digital India Initiative | भारत सरकार
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default Register;
