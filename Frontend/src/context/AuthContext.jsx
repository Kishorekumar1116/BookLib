import { createContext, useState } from 'react';
import API, { setToken } from '../api/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);

    const login = async (email, password) => {
        const res = await API.post('/auth/login', { email, password });
        localStorage.setItem('user', JSON.stringify(res.data.user));
        setToken(res.data.token);
        setUser(res.data.user);
    };

    const signup = async (name, email, password) => {
        await API.post('/auth/signup', { name, email, password });
    };

    const logout = () => {
        localStorage.removeItem('user');
        setToken(null);
        setUser(null);
    };

    return <AuthContext.Provider value={{ user, login, signup, logout }}>{children}</AuthContext.Provider>;
};
