
import { FcGoogle } from "react-icons/fc"
import { FaLinkedin } from "react-icons/fa"

import "./LoginBody.css"

function LoginBody() {
    return (
        <section id="login-body">
            <div id="login-form">

                <div id="logo-container">
                    <img
                        id="login-logo"
                        src="/brand/logo.svg"
                        alt="Eletrostore"
                    />

                    <p>Entre na sua conta</p>
                </div>

                <div id="input-container">
                    <input
                        type="text"
                        placeholder="Digite seu usuário"
                        aria-label="Usuário"
                        autoComplete="username"
                    />

                    <input
                        type="password"
                        placeholder="Digite sua senha"
                        aria-label="Senha"
                        autoComplete="current-password"
                    />

                    <a href="">Esqueceu a senha?</a>

                    <button type="button">
                        Entrar
                    </button>
                </div>

                <div id="container-links">

                    <div id="container-entre-com">
                        <hr />
                        <p>Ou entre com:</p>
                        <hr />
                    </div>

                    <div id="container-button">
                        <button type="button">
                            <FcGoogle size={20} />
                            Google
                        </button>

                        <button type="button">
                            <FaLinkedin color="#0077B5" size={20} />
                            LinkedIn
                        </button>
                    </div>

                    <div id="container-cadastre-se">
                        <p>
                            Ainda não tem uma conta?{" "}
                            <a href="">Cadastre-se aqui</a>
                        </p>
                    </div>

                </div>

            </div>
        </section>
    )
}

export default LoginBody
