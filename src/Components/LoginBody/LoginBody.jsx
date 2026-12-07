
import { useState } from "react"
import { FcGoogle } from "react-icons/fc"
import { FaLinkedin, FaRegEye, FaRegEyeSlash } from "react-icons/fa"
import { Link } from "react-router-dom"

import "./LoginBody.css"

function LoginBody() {

    const [usuario, setUsuario] = useState("")
    const [senha, setSenha] = useState("")
    const [mostrarSenha, setMostrarSenha] = useState(false)
    const [mensagem, setMensagem] = useState("")

    function handleLogin(event) {
        event.preventDefault()

        if (!usuario.trim() || !senha.trim()) {
            setMensagem("Preencha todos os campos.")
            return
        }

        setMensagem("Autenticação ainda não integrada ao servidor.")
    }

    return (
        <main className="login-page">

            {/* PAINEL INSTITUCIONAL */}

            <section className="login-brand">

                <img
                    className="brand-logo"
                    src="/brand/logo-white.svg"
                    alt="Eletrostore"
                />

                <div className="brand-content">

                    <span className="brand-tag">
                        O FUTURO É DIGITAL.
                    </span>

                    <h1>
                        Conecte-se <br />
                        ao futuro.
                    </h1>

                    <p>
                        As melhores tecnologias, em um só lugar.
                        Uma nova experiência começa aqui.
                    </p>

                </div>

                <div className="brand-decoration" aria-hidden="true">
                    <img src="/brand/symbol.svg" alt="" />
                </div>

                <footer className="brand-footer">
                    © 2026 Eletrostore.
                    Todos os direitos reservados.
                </footer>

            </section>

            {/* PAINEL DE LOGIN */}

            <section className="login-content">

                <div className="login-container">

                    <div className="login-heading">

                        <h2>Bem-vindo de volta.</h2>

                        <p>
                            Acesse sua conta para continuar.
                        </p>

                    </div>

                    <form
                        className="login-form"
                        onSubmit={handleLogin}
                    >

                        <div className="form-group">

                            <label htmlFor="usuario">
                                Usuário ou e-mail
                            </label>

                            <input
                                id="usuario"
                                type="text"
                                placeholder="Digite seu usuário"
                                autoComplete="username"
                                value={usuario}
                                onChange={(event) =>
                                    setUsuario(event.target.value)
                                }
                                required
                            />

                        </div>

                        <div className="form-group">

                            <label htmlFor="senha">
                                Senha
                            </label>

                            <div className="password-field">

                                <input
                                    id="senha"
                                    type={mostrarSenha ? "text" : "password"}
                                    placeholder="Digite sua senha"
                                    autoComplete="current-password"
                                    value={senha}
                                    onChange={(event) =>
                                        setSenha(event.target.value)
                                    }
                                    required
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    aria-label={
                                        mostrarSenha
                                            ? "Ocultar senha"
                                            : "Mostrar senha"
                                    }
                                    onClick={() =>
                                        setMostrarSenha(!mostrarSenha)
                                    }
                                >

                                    {mostrarSenha
                                        ? <FaRegEyeSlash />
                                        : <FaRegEye />
                                    }

                                </button>

                            </div>

                        </div>

                        <button
                            type="button"
                            className="forgot-password"
                            onClick={() =>
                                setMensagem("Recuperação de senha em desenvolvimento.")
                            }
                        >
                            Esqueceu a senha?
                        </button>

                        <button
                            type="submit"
                            className="login-button"
                        >
                            Entrar
                        </button>

                        {mensagem && (
                            <p className="login-message" role="status">
                                {mensagem}
                            </p>
                        )}

                    </form>

                    <div className="login-divider">
                        <span></span>
                        <p>Ou entre com</p>
                        <span></span>
                    </div>

                    <div className="social-buttons">

                        <button
                            type="button"
                            onClick={() =>
                                setMensagem("Login com Google em desenvolvimento.")
                            }
                        >
                            <FcGoogle size={21} />
                            Google
                        </button>

                        <button
                            type="button"
                            onClick={() =>
                                setMensagem("Login com LinkedIn em desenvolvimento.")
                            }
                        >
                            <FaLinkedin
                                size={21}
                                color="#0077B5"
                            />
                            LinkedIn
                        </button>

                    </div>

                    <div className="register-link">

                        <p>Ainda não tem uma conta?</p>

                        <Link to="/cadastro">
                            Cadastre-se
                        </Link>

                    </div>

                </div>

            </section>

        </main>
    )
}

export default LoginBody
