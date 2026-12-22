import { createContext, useContext, useEffect, useState } from "react";
import api from "../service/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    useEffect(() => {
        localStorage.removeItem("token");
    }, []);

    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const login = (data) => {

        localStorage.setItem("user", JSON.stringify(data.user));

        setUser(data.user);

    };

    const logout = async () => {

        try {
            await api.post("/auth/logout");
        } catch (error) {
            console.error("Unable to clear the authentication cookie", error);
        } finally {
            localStorage.removeItem("token");
            localStorage.removeItem("user");

            setUser(null);
        }

    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>

            {children}

        </AuthContext.Provider>
    );

};

export const useAuth = () => useContext(AuthContext);