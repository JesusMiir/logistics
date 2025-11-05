import { createContext, useContext } from 'react';

type Auth = { user: { name: string } | null };

const AuthContext = createContext<Auth>({ user: null });

export const useAuth = () => useContext(AuthContext);

export default AuthContext;

