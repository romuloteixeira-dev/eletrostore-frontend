
import { Navigate, useNavigate } from "react-router-dom"
import { useAuth } from "../../contexts/useAuth.js"

import {
    FaSignOutAlt,
    FaUser,
    FaInfoCircle,
    FaShoppingBag,
    FaHeart,
    FaBox
} from "react-icons/fa"

import "./AccountBody.css"

function AccountBody() {

    const { usuario, sair } = useAuth()
    const navigate = useNavigate()

    if (!usuario) {
        return <Navigate to="/login" replace />
    }

    const primeiroNome = usuario.nome.split(" ")[0]

    const iniciais = usuario.nome
        .split(/\s+/)
        .slice(0, 2)
        .map(nome => nome[0])
        .join("")
        .toUpperCase()

    function handleLogout() {
        sair()
        navigate("/login", { replace: true })
    }

    return (

        <main className="account-page">

            <header className="account-header">

                <img
                    src="/brand/logo-white.svg"
                    alt="Eletrostore"
                />

                <button onClick={handleLogout}>
                    <FaSignOutAlt />
                    Sair da conta
                </button>

            </header>

            <section className="account-content">

                <div className="account-heading">

                    <span>MINHA CONTA</span>

                    <h1>Olá, {primeiroNome}!</h1>

                    <p>
                        Seja bem-vindo à sua experiência Eletrostore.
                    </p>

                </div>

                <div className="account-notice">

                    <FaInfoCircle />

                    <p>
                        Você está utilizando uma conta demonstrativa.
                        Nenhuma autenticação real foi realizada.
                        Os dados serão descartados ao recarregar a página.
                    </p>

                </div>

                <div className="account-profile">

                    <div className="account-profile-heading">

                        <div className="account-avatar">
                            {iniciais}
                        </div>

                        <div>
                            <h2>{usuario.nome}</h2>
                            <p>{usuario.email}</p>
                        </div>

                    </div>

                    <div className="account-detail">
                        <span>Tipo de conta</span>
                        <strong>Demonstrativa</strong>
                    </div>

                    <div className="account-detail">
                        <span>Sessão</span>
                        <strong className="account-active">
                            Ativa
                        </strong>
                    </div>

                </div>

                <div className="account-features">

                    <article className="account-feature">
                        <FaUser />
                        <h3>Meu perfil</h3>
                        <p>Informações pessoais</p>
                        <span>Em breve</span>
                    </article>

                    <article className="account-feature">
                        <FaShoppingBag />
                        <h3>Minhas compras</h3>
                        <p>Histórico de compras</p>
                        <span>Em breve</span>
                    </article>

                    <article className="account-feature">
                        <FaHeart />
                        <h3>Favoritos</h3>
                        <p>Seus produtos favoritos</p>
                        <span>Em breve</span>
                    </article>

                    <article className="account-feature">
                        <FaBox />
                        <h3>Meus pedidos</h3>
                        <p>Acompanhe suas entregas</p>
                        <span>Em breve</span>
                    </article>

                </div>

                <div className="account-banner">

                    <span>O FUTURO É DIGITAL.</span>

                    <h2>
                        Sua experiência está apenas começando.
                    </h2>

                    <p>
                        Novidades, produtos e muito mais nas
                        próximas versões da Eletrostore.
                    </p>

                    <img
                        src="/brand/symbol.svg"
                        alt=""
                        aria-hidden="true"
                    />

                </div>

            </section>

            <footer className="account-footer">
                © 2026 Eletrostore. Todos os direitos reservados.
            </footer>

        </main>

    )
}

export default AccountBody
