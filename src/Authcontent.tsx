import { createContext } from "react";

type AuthContextType = {
    user: {
        firstName: string;
        lastName: string;
        email: string;
        organization: string;}
    }

export const Authcontext = createContext<AuthContextType>(null!)