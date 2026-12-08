import PasswordStrength from "../PasswordStrength/PasswordStrength"
import { isPasswordValid } from "../PasswordStrength/passwordRules"
import { useState } from "react"
import { Link } from "react-router-dom"
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa"
import { useAuth } from "../../contexts/useAuth.js"

import "./RegisterBody.css"

function RegisterBody() {

    const [nome, setNome] = useState("")
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")
    const [confirmarSenha, setConfirmarSenha] = useState("")
    const [mostrarSenha, setMostrarSenha] = useState(false)
    const [mensagem, setMensagem] = useState("")
    const [sucesso, setSucesso] = useState(false)
    const { cadastrar } = useAuth()


    const senhaValida = isPasswordValid(senha)

    function handleRegister(event) {
        event.preventDefault()

        setSucesso(false)

        if (!nome.trim() || !email.trim() || !senha || !confirmarSenha) {
            setMensagem("Preencha todos os campos.")
            return
        }

        if (!senhaValida) {
            setMensagem("Sua senha precisa atender a todos os requisitos.")
            return
        }

        if (senha !== confirmarSenha) {
            setMensagem("As senhas não coincidem.")
            return
        }

        cadastrar(nome, email, senha)
        
        setSucesso(true)

        setSenha("")
        setConfirmarSenha("")

        setMensagem(
            "Conta demonstrativa criada! Você já pode realizar o login."
        )
    }

    return (
        <main className="register-page">

            <section className="register-brand">

                <img
                    className="register-logo"
                    src="/brand/logo-white.svg"
                    alt="Eletrostore"
                />

                <div className="register-brand-content">

                    <span>SUA JORNADA COMEÇA AQUI.</span>

                    <h1>
                        O futuro está <br />
                        ao seu alcance.
                    </h1>

                    <p>
                        Crie sua conta e descubra uma nova
                        experiência em tecnologia.
                    </p>

                </div>

                <div className="register-decoration" aria-hidden="true">
                    <img src="/brand/symbol.svg" alt="" />
                </div>

                <footer className="register-footer">
                    © 2026 Eletrostore. Todos os direitos reservados.
                </footer>

            </section>

            <section className="register-content">

                <div className="register-container">

                    <div className="register-heading">
                        <h2>Crie sua conta.</h2>
                        <p>Preencha seus dados para começar.</p>
                    </div>

                    <form
                        className="register-form"
                        onSubmit={handleRegister}
                    >

                        <div className="register-field">

                            <label htmlFor="nome">Nome completo</label>

                            <input
                                id="nome"
                                type="text"
                                placeholder="Digite seu nome completo"
                                value={nome}
                                onChange={(event) => setNome(event.target.value)}
                                autoComplete="name"
                                required
                            />

                        </div>

                        <div className="register-field">

                            <label htmlFor="email">E-mail</label>

                            <input
                                id="email"
                                type="email"
                                placeholder="Digite seu e-mail"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                autoComplete="email"
                                required
                            />

                        </div>

                        <div className="register-field">

                            <label htmlFor="register-senha">Senha</label>

                            <div className="register-password">

                                <input
                                    id="register-senha"
                                    type={mostrarSenha ? "text" : "password"}
                                    placeholder="Crie uma senha"
                                    value={senha}
                                    onChange={(event) => setSenha(event.target.value)}
                                    autoComplete="new-password"
                                    required
                                />

                                <button
                                    type="button"
                                    aria-label={
                                        mostrarSenha
                                            ? "Ocultar senhas"
                                            : "Mostrar senhas"
                                    }
                                    onClick={() => setMostrarSenha(!mostrarSenha)}
                                >
                                    {mostrarSenha
                                        ? <FaRegEyeSlash />
                                        : <FaRegEye />
                                    }
                                </button>

                            </div>


                            <PasswordStrength senha={senha} />


                        </div>



                        <div className="register-field">

                            <label htmlFor="confirmar-senha">
                                Confirme sua senha
                            </label>

                            <input
                                id="confirmar-senha"
                                type={mostrarSenha ? "text" : "password"}
                                placeholder="Digite a senha novamente"
                                value={confirmarSenha}
                                onChange={(event) => setConfirmarSenha(event.target.value)}
                                autoComplete="new-password"
                                required
                            />

                        </div>


                        <button
                            className="register-submit"
                            type="submit"
                        >
                            Criar minha conta
                        </button>

                        {mensagem && (
                            <p
                                role="status"
                                className={
                                    sucesso
                                        ? "register-message success"
                                        : "register-message error"
                                }
                            >
                                {mensagem}
                            </p>
                        )}

                    </form>

                    <div className="register-back">
                        Já possui uma conta?{" "}
                        <Link to="/login">Entrar</Link>
                    </div>

                </div>

            </section>

        </main>
    )
}

export default RegisterBody
