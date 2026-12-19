
import { createContext, useState, useContext } from "react";
import api from "./api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);

    const login = async (email, password) => {
        const response = await api.post("/login", {
            email,
            password,
        });

        // Match the backend's UserLoginResponse schema
        const accessToken = response.data.token;
        console.log("Access Token:", accessToken); // Log the access token for debugging
        localStorage.setItem("token", accessToken);
        setToken(accessToken);

        setUser({
            id: response.data.id,
            email: response.data.email,
            full_name: response.data.full_name,
        });

        // Attach JWT to future requests
        api.defaults.headers.common["Authorization"] =
            `Bearer ${accessToken}`;

        return response.data;
    };

    const logout = () => {
        setToken(null);
        setUser(null);

        delete api.defaults.headers.common["Authorization"];
    };

    return (
        <AuthContext.Provider
            value={{ user, token, login, logout }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
