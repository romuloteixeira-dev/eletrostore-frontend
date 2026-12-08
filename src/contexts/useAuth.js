
import { useContext } from "react"
import { AuthContext } from "./AuthContext.jsx"

export function useAuth() {

    const contexto = useContext(AuthContext)

    if (!contexto) {
        throw new Error(
            "useAuth precisa estar dentro do AuthProvider."
        )
    }

    return contexto
}
