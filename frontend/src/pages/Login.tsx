import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Scale, Lock, Mail, ChevronRight, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            // Mock login for now as per project requirements for simple auth
            // In a real app, this would call the backend API
            if (email && password) {
                // Simulate delay
                await new Promise(resolve => setTimeout(resolve, 1000));

                login({
                    id: 'mock-user-123',
                    email,
                    name: email.split('@')[0],
                    verified: true
                });

                toast.success('Successfully logged in!');
                navigate('/dashboard');
            } else {
                toast.error('Please enter both email and password');
            }
        } catch (error) {
            toast.error('Login failed. Please check your credentials.');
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
                        <p className="text-white/60 text-sm">Secure Legal Portal</p>
                    </div>

                    <Card className="shadow-2xl border-none backdrop-blur-md bg-white/95">
                        <CardHeader className="text-center pb-2">
                            <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
                            <CardDescription>Login to access your legal assistant</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleLogin} className="space-y-4 mt-4">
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
                                <div className="flex items-center justify-end">
                                    <a href="#" className="text-xs text-primary hover:underline font-medium">
                                        Forgot password?
                                    </a>
                                </div>
                                <Button
                                    type="submit"
                                    className="w-full h-12 text-lg font-bold gradient-saffron text-white mt-2"
                                    disabled={isLoading}
                                >
                                    {isLoading ? 'Authenticating...' : 'Login'}
                                    {!isLoading && <ChevronRight className="ml-2 h-5 w-5" />}
                                </Button>
                            </form>

                            <div className="mt-8 text-center">
                                <p className="text-sm text-muted-foreground">
                                    Don't have an account?{' '}
                                    <button
                                        onClick={() => navigate('/register')}
                                        className="text-primary font-bold hover:underline"
                                    >
                                        Create Account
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

export default Login;
