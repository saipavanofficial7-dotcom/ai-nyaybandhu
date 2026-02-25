import { createContext, useContext, useEffect, useState } from "react";

export interface User {
    id: string;
    name: string;
    email: string;
    phone?: string;
    state?: string;
    verified?: boolean;
}

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    login: (userData: User) => void;
    signup: (userData: User) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const savedUser = localStorage.getItem('nyaymitra-user');
        if (savedUser) {
            try {
                setUser(JSON.parse(savedUser));
            } catch (error) {
                console.error("Failed to parse saved user", error);
                localStorage.removeItem('nyaymitra-user');
            }
        }
        setIsLoading(false);
    }, []);

    const login = (userData: User) => {
        setUser(userData);
        localStorage.setItem('nyaymitra-user', JSON.stringify(userData));
        localStorage.setItem('token', 'mock-jwt-token');
    };

    const signup = (userData: User) => {
        setUser(userData);
        localStorage.setItem('nyaymitra-user', JSON.stringify(userData));
        localStorage.setItem('token', 'mock-jwt-token');
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('nyaymitra-user');
        localStorage.removeItem('token');
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
