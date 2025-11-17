import { useContext , createContext } from "react";

import axios from "axios";

interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
}


interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
    register: (name: string, email: string, password: string) => Promise<void>;
    refeshUser: () => Promise<void>;
    token: string | null;
}

// const AuthContext = createContext<AuthCOntextRype | undefined>(undefined);

const login = async (email: string, password: string) =>{
    const response = await axios.post("/users/login", { email, password });
    
}