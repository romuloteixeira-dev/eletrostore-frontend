
import { useState } from "react"
import { AuthContext } from "./AuthContext.jsx"

export function AuthProvider({ children }) {

    const [conta, setConta] = useState(null)
    const [usuario, setUsuario] = useState(null)

    function cadastrar(nome, email, senha) {

        setConta({
            nome: nome.trim(),
            email: email.trim().toLowerCase(),
            senha
        })

        setUsuario(null)
    }

    function entrar(email, senha) {

        if (
            !conta ||
            conta.email !== email.trim().toLowerCase()
        ) {
            return {
                sucesso: false,
                mensagem: "Conta não encontrada."
            }
        }

        if (conta.senha !== senha) {
            return {
                sucesso: false,
                mensagem: "Senha incorreta."
            }
        }

        setUsuario({
            nome: conta.nome,
            email: conta.email
        })

        return {
            sucesso: true
        }
    }

    function recuperarSenha(email, novaSenha) {

        if (
            !conta ||
            conta.email !== email.trim().toLowerCase()
        ) {
            return false
        }

        setConta({
            ...conta,
            senha: novaSenha
        })

        setUsuario(null)

        return true
    }

    function sair() {
        setUsuario(null)
    }

    return (
        <AuthContext.Provider
            value={{
                usuario,
                cadastrar,
                entrar,
                recuperarSenha,
                sair
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}
