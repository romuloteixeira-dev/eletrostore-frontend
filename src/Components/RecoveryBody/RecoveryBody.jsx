
import { useState } from "react"
import { Link } from "react-router-dom"
import { useAuth } from "../../contexts/useAuth.js"

import {
    FaRegEnvelope,
    FaShieldAlt,
    FaLock,
    FaCheckCircle,
    FaArrowLeft,
    FaRegEye,
    FaRegEyeSlash
} from "react-icons/fa"

import PasswordStrength from "../PasswordStrength/PasswordStrength"
import { isPasswordValid } from "../PasswordStrength/passwordRules"

import "./RecoveryBody.css"

function RecoveryBody() {

    const [etapa, setEtapa] = useState(1)
    const [email, setEmail] = useState("")
    const [codigo, setCodigo] = useState("")
    const [senha, setSenha] = useState("")
    const [confirmarSenha, setConfirmarSenha] = useState("")
    const [mostrarSenha, setMostrarSenha] = useState(false)
    const [mensagem, setMensagem] = useState("")
    const { recuperarSenha } = useAuth()

    // Código utilizado exclusivamente na simulação

    const codigoDemonstrativo = "123456"

    function handleEmail(event) {

        event.preventDefault()

        if (!email.trim()) {
            setMensagem("Informe seu e-mail.")
            return
        }

        setMensagem("")
        setEtapa(2)
    }

    function handleCodigo(event) {

        event.preventDefault()

        if (codigo !== codigoDemonstrativo) {
            setMensagem("Código incorreto. Tente novamente.")
            return
        }

        setMensagem("")
        setEtapa(3)
    }


    function handleSenha(event) {

        event.preventDefault()

        if (!isPasswordValid(senha)) {
            setMensagem("Atenda a todos os requisitos da senha.")
            return
        }

        if (senha !== confirmarSenha) {
            setMensagem("As senhas não coincidem.")
            return
        }

        const senhaAtualizada = recuperarSenha(email, senha)

        if (!senhaAtualizada) {
            setMensagem("Conta não encontrada. Verifique seu e-mail.")
            return
        }

        setMensagem("")
        setSenha("")
        setConfirmarSenha("")
        setEtapa(4)
    }


    function voltar() {
        setMensagem("")
        setEtapa(anterior => anterior - 1)
    }

    return (

        <main className="recovery-page">

            <div className="recovery-container">

                <Link to="/login">
                    <img
                        className="recovery-logo"
                        src="/brand/logo.svg"
                        alt="Eletrostore"
                    />
                </Link>

                <div className="recovery-progress">

                    {[1, 2, 3, 4].map(numero => (

                        <span
                            key={numero}
                            className={
                                numero <= etapa
                                    ? "recovery-step active"
                                    : "recovery-step"
                            }
                        />

                    ))}

                </div>

                <p className="recovery-step-label">
                    ETAPA {etapa} DE 4
                </p>

                {/* ETAPA 1 — E-MAIL */}

                {etapa === 1 && (

                    <>

                        <div className="recovery-icon">
                            <FaRegEnvelope />
                        </div>

                        <div className="recovery-heading">
                            <h1>Esqueceu sua senha?</h1>

                            <p>
                                Informe seu e-mail para iniciar
                                a recuperação da sua conta.
                            </p>
                        </div>

                        <form
                            className="recovery-form"
                            onSubmit={handleEmail}
                        >

                            <div className="recovery-field">

                                <label htmlFor="recovery-email">
                                    E-mail
                                </label>

                                <input
                                    id="recovery-email"
                                    type="email"
                                    placeholder="Digite seu e-mail"
                                    value={email}
                                    onChange={event =>
                                        setEmail(event.target.value)
                                    }
                                    autoComplete="email"
                                    required
                                />

                            </div>

                            <button className="recovery-submit">
                                Enviar código de recuperação
                            </button>

                        </form>

                    </>

                )}

                {/* ETAPA 2 — VERIFICAÇÃO */}

                {etapa === 2 && (

                    <>

                        <div className="recovery-icon">
                            <FaShieldAlt />
                        </div>

                        <div className="recovery-heading">

                            <h1>Verifique seu e-mail.</h1>

                            <p>
                                Informe o código de recuperação
                                associado ao e-mail:
                            </p>

                            <strong>{email}</strong>

                        </div>

                        <div className="recovery-demo">
                            Simulação: utilize o código 123456.
                            Nenhum e-mail real foi enviado.
                        </div>

                        <form
                            className="recovery-form"
                            onSubmit={handleCodigo}
                        >

                            <div className="recovery-field">

                                <label htmlFor="recovery-code">
                                    Código de verificação
                                </label>

                                <input
                                    id="recovery-code"
                                    className="recovery-code"
                                    type="text"
                                    inputMode="numeric"
                                    autoComplete="one-time-code"
                                    maxLength={6}
                                    placeholder="000000"
                                    value={codigo}
                                    onChange={event =>
                                        setCodigo(
                                            event.target.value
                                                .replace(/\D/g, "")
                                                .slice(0, 6)
                                        )
                                    }
                                    required
                                />

                            </div>

                            <button className="recovery-submit">
                                Verificar código
                            </button>

                            <button
                                type="button"
                                className="recovery-link"
                                onClick={() => {
                                    setCodigo("")
                                    setMensagem(
                                        "Reenvio simulado. Código: 123456."
                                    )
                                }}
                            >
                                Reenviar código
                            </button>

                        </form>

                    </>

                )}

                {/* ETAPA 3 — NOVA SENHA */}

                {etapa === 3 && (

                    <>

                        <div className="recovery-icon">
                            <FaLock />
                        </div>

                        <div className="recovery-heading">

                            <h1>Crie uma nova senha.</h1>

                            <p>
                                Defina uma nova senha para
                                recuperar seu acesso.
                            </p>

                        </div>

                        <form
                            className="recovery-form"
                            onSubmit={handleSenha}
                        >

                            <div className="recovery-field">

                                <label htmlFor="nova-senha">
                                    Nova senha
                                </label>

                                <div className="recovery-password">

                                    <input
                                        id="nova-senha"
                                        type={
                                            mostrarSenha
                                                ? "text"
                                                : "password"
                                        }
                                        placeholder="Digite sua nova senha"
                                        value={senha}
                                        onChange={event =>
                                            setSenha(event.target.value)
                                        }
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

                                <PasswordStrength senha={senha} />

                            </div>

                            <div className="recovery-field">

                                <label htmlFor="confirmar-nova-senha">
                                    Confirme sua nova senha
                                </label>

                                <input
                                    id="confirmar-nova-senha"
                                    type={
                                        mostrarSenha
                                            ? "text"
                                            : "password"
                                    }
                                    placeholder="Confirme sua senha"
                                    value={confirmarSenha}
                                    onChange={event =>
                                        setConfirmarSenha(event.target.value)
                                    }
                                    autoComplete="new-password"
                                    required
                                />

                            </div>

                            <button className="recovery-submit">
                                Redefinir senha
                            </button>

                        </form>

                    </>

                )}

                {/* ETAPA 4 — CONFIRMAÇÃO */}

                {etapa === 4 && (

                    <div className="recovery-success">

                        <div className="recovery-icon success">
                            <FaCheckCircle />
                        </div>

                        <h1>Recuperação concluída!</h1>

                        <p>
                            Sua senha demonstrativa foi atualizada
                            com sucesso. Utilize sua nova senha
                            para acessar sua conta.
                            A senha anterior não é mais válida.
                        </p>

                        <Link
                            className="recovery-submit"
                            to="/login"
                        >
                            Acessar minha conta
                        </Link>

                    </div>

                )}

                {mensagem && (

                    <p
                        className="recovery-message"
                        role="status"
                    >
                        {mensagem}
                    </p>

                )}

                {etapa > 1 && etapa < 4 && (

                    <button
                        type="button"
                        className="recovery-link"
                        onClick={voltar}
                    >
                        <FaArrowLeft /> Voltar etapa
                    </button>

                )}

                {etapa < 4 && (

                    <Link
                        className="recovery-back"
                        to="/login"
                    >
                        <FaArrowLeft /> Voltar para o login
                    </Link>

                )}

            </div>

        </main>

    )
}

export default RecoveryBody
