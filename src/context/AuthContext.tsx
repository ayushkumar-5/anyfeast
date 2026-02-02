"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface User {
    name: string;
    email: string;
    avatar: string;
}

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    login: () => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Check local storage on mount (simulating session)
    useEffect(() => {
        const storedUser = localStorage.getItem("anyfeast_user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setIsLoading(false);
    }, []);

    const login = () => {
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            const mockUser = {
                name: "Pankaj Kale",
                email: "pankaj@anyfeast.com",
                avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop",
            };
            setUser(mockUser);
            localStorage.setItem("anyfeast_user", JSON.stringify(mockUser));
            setIsLoading(false);
        }, 1000);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("anyfeast_user");
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
