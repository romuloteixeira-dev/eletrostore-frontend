
import { useState } from "react"
import { FcGoogle } from "react-icons/fc"
import {
    FaLinkedin,
    FaRegEye,
    FaRegEyeSlash
} from "react-icons/fa"

import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../../contexts/useAuth.js"

import "./LoginBody.css"

function LoginBody() {

    // CONTEXTO E NAVEGAÇÃO

    const { entrar } = useAuth()
    const navigate = useNavigate()

    // ESTADOS

    const [usuario, setUsuario] = useState("")
    const [senha, setSenha] = useState("")
    const [mostrarSenha, setMostrarSenha] = useState(false)
    const [mensagem, setMensagem] = useState("")

    // LOGIN DEMONSTRATIVO

    function handleLogin(event) {

        event.preventDefault()

        if (!usuario.trim() || !senha.trim()) {
            setMensagem("Preencha todos os campos.")
            return
        }

        const acessoPermitido = entrar(usuario)

        if (!acessoPermitido) {

            setMensagem(
                "Conta demonstrativa não encontrada. Realize o cadastro primeiro."
            )

            return
        }

        setMensagem("")
        setSenha("")

        navigate("/minha-conta")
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

                <div
                    className="brand-decoration"
                    aria-hidden="true"
                >
                    <img
                        src="/brand/symbol.svg"
                        alt=""
                    />
                </div>

                <footer className="brand-footer">
                    © 2026 Eletrostore.
                    Todos os direitos reservados.
                </footer>

            </section>

            {/* PAINEL DE LOGIN */}

            <section className="login-content">

                <div className="login-container">

                    {/* TÍTULO */}

                    <div className="login-heading">

                        <h2>Bem-vindo de volta.</h2>

                        <p>
                            Acesse sua conta para continuar.
                        </p>

                    </div>

                    {/* FORMULÁRIO */}

                    <form
                        className="login-form"
                        onSubmit={handleLogin}
                    >

                        {/* CAMPO DE E-MAIL */}

                        <div className="form-group">

                            <label htmlFor="usuario">
                                E-mail
                            </label>

                            <input
                                id="usuario"
                                type="email"
                                placeholder="Digite seu e-mail"
                                autoComplete="username"
                                value={usuario}
                                onChange={(event) => {
                                    setUsuario(event.target.value)
                                    setMensagem("")
                                }}
                                required
                            />

                        </div>

                        {/* CAMPO DE SENHA */}

                        <div className="form-group">

                            <label htmlFor="senha">
                                Senha
                            </label>

                            <div className="password-field">

                                <input
                                    id="senha"
                                    type={
                                        mostrarSenha
                                            ? "text"
                                            : "password"
                                    }
                                    placeholder="Digite sua senha"
                                    autoComplete="current-password"
                                    value={senha}
                                    onChange={(event) => {
                                        setSenha(event.target.value)
                                        setMensagem("")
                                    }}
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

                        {/* RECUPERAÇÃO DE SENHA */}

                        <Link
                            className="forgot-password"
                            to="/recuperar-senha"
                        >
                            Esqueceu a senha?
                        </Link>

                        {/* BOTÃO DE LOGIN */}

                        <button
                            type="submit"
                            className="login-button"
                        >
                            Entrar
                        </button>

                        {/* MENSAGENS DE FEEDBACK */}

                        {mensagem && (

                            <p
                                className="login-message"
                                role="status"
                            >
                                {mensagem}
                            </p>

                        )}

                    </form>

                    {/* DIVISOR */}

                    <div className="login-divider">

                        <span></span>

                        <p>Ou entre com</p>

                        <span></span>

                    </div>

                    {/* LOGIN SOCIAL */}

                    <div className="social-buttons">

                        <button
                            type="button"
                            onClick={() =>
                                setMensagem(
                                    "Login com Google em desenvolvimento."
                                )
                            }
                        >

                            <FcGoogle size={21} />

                            Google

                        </button>

                        <button
                            type="button"
                            onClick={() =>
                                setMensagem(
                                    "Login com LinkedIn em desenvolvimento."
                                )
                            }
                        >

                            <FaLinkedin
                                size={21}
                                color="#0077B5"
                            />

                            LinkedIn

                        </button>

                    </div>

                    {/* LINK DE CADASTRO */}

                    <div className="register-link">

                        <p>
                            Ainda não tem uma conta?
                        </p>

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
