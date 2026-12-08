
import { useState } from "react"
import { AuthContext } from "./AuthContext.jsx"

export function AuthProvider({ children }) {

    const [conta, setConta] = useState(null)
    const [usuario, setUsuario] = useState(null)

    function cadastrar(nome, email) {

        setConta({
            nome: nome.trim(),
            email: email.trim().toLowerCase()
        })

        setUsuario(null)
    }

    function entrar(email) {

        if (
            !conta ||
            conta.email !== email.trim().toLowerCase()
        ) {
            return false
        }

        setUsuario(conta)

        return true
    }

    function sair() {
        setUsuario(null)
    }

    return (
        <AuthContext.Provider
            value={{
                conta,
                usuario,
                cadastrar,
                entrar,
                sair
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}
