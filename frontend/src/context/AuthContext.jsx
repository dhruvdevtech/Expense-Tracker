import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";
import api from "../api/axios";

const AuthContext = createContext();
export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    // -----------------------
    // Check Logged In User

    const checkAuth = async () => {
        try {
            const res = await api.get("/user/me")
            setUser(res.data.user)
        }
        catch (err) {
            // No token
            setUser(null)
        }
        finally {
            setLoading(false)
        }
    };

    // -----------------------
    // Register

    const register = async (formData) => {
        try {
            const res = await api.post("/user/register", formData)
            // console.log(res.data.message)
            return res.data;
        }
        catch (err) {
            console.log(err)
            throw err
        }
    };

    // -----------------------
    // Login

    const login = async (formData) => {
        try {
            const res = await api.post("/user/login", formData)
            setUser(res.data.user)
            return res.data
        }
        catch (err) {
            alert(err.response.data.message)
        }
    }

    // -----------------------
    // Logout

    const logout = async () => {
        try {
            const res = await api.post("/user/logout")
            // console.log(res.data.message)
        }
        catch (err) {
            console.log(err)
        }
        finally {
            setUser(null)
            setLoading(false)
        }
    }

    useEffect(() => {
        checkAuth()
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                logout,
                register,
                checkAuth
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)
