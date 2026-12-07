
import { useState } from "react"
import { Link } from "react-router-dom"
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa"

import "./RegisterBody.css"

function RegisterBody() {

    const [nome, setNome] = useState("")
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")
    const [confirmarSenha, setConfirmarSenha] = useState("")
    const [mostrarSenha, setMostrarSenha] = useState(false)
    const [mensagem, setMensagem] = useState("")
    const [sucesso, setSucesso] = useState(false)


    const requisitosSenha = [
        {
            texto: "No mínimo 8 caracteres",
            valido: senha.length >= 8
        },
        {
            texto: "Uma letra maiúscula",
            valido: /[A-Z]/.test(senha)
        },
        {
            texto: "Uma letra minúscula",
            valido: /[a-z]/.test(senha)
        },
        {
            texto: "Um número",
            valido: /[0-9]/.test(senha)
        },
        {
            texto: "Um caractere especial",
            valido: /[^a-zA-Z0-9\s]/.test(senha)
        }
    ]

    const pontuacaoSenha = requisitosSenha.filter(
        requisito => requisito.valido
    ).length

    const senhaValida = pontuacaoSenha === 5

    const forcaSenha =
        pontuacaoSenha <= 2
            ? "Fraca"
            : pontuacaoSenha <= 4
                ? "Média"
                : "Forte"

    const classeForca =
        pontuacaoSenha <= 2
            ? "weak"
            : pontuacaoSenha <= 4
                ? "medium"
                : "strong"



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

        setSucesso(true)

        setMensagem(
            "Formulário validado com sucesso! Cadastro demonstrativo."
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


                            <div className="password-strength">

                                <div className="strength-bars">

                                    {[1, 2, 3, 4, 5].map((nivel) => (
                                        <span
                                            key={nivel}
                                            className={
                                                nivel <= pontuacaoSenha
                                                    ? `strength-bar ${classeForca}`
                                                    : "strength-bar"
                                            }
                                        />
                                    ))}

                                </div>

                                <div className="strength-label">

                                    <span>Força da senha</span>

                                    <strong className={senha ? classeForca : ""}>
                                        {senha ? forcaSenha : "Não definida"}
                                    </strong>

                                </div>

                                <div className="password-requirements">

                                    <p>Sua senha deve conter:</p>

                                    {requisitosSenha.map((requisito) => (

                                        <div
                                            key={requisito.texto}
                                            className={
                                                requisito.valido
                                                    ? "requirement valid"
                                                    : "requirement"
                                            }
                                        >

                                            <span aria-hidden="true">
                                                {requisito.valido ? "✓" : "○"}
                                            </span>

                                            <span>{requisito.texto}</span>

                                        </div>

                                    ))}

                                </div>

                            </div>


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
