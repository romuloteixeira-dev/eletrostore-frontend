
import { getPasswordRules } from "./passwordRules"
import "./PasswordStrength.css"

function PasswordStrength({ senha }) {

    const requisitos = getPasswordRules(senha)

    const pontuacao = requisitos.filter(
        requisito => requisito.valido
    ).length

    const forca =
        pontuacao <= 2
            ? "Fraca"
            : pontuacao <= 4
                ? "Média"
                : "Forte"

    const classe =
        pontuacao <= 2
            ? "weak"
            : pontuacao <= 4
                ? "medium"
                : "strong"

    return (
        <div className="password-strength">

            <div className="strength-bars">

                {[1, 2, 3, 4, 5].map(nivel => (

                    <span
                        key={nivel}
                        className={
                            nivel <= pontuacao
                                ? `strength-bar ${classe}`
                                : "strength-bar"
                        }
                    />

                ))}

            </div>

            <div className="strength-label">

                <span>Força da senha</span>

                <strong className={senha ? classe : ""}>
                    {senha ? forca : "Não definida"}
                </strong>

            </div>

            <div className="password-requirements">

                <p>Sua senha deve conter:</p>

                {requisitos.map(requisito => (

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
    )
}

export default PasswordStrength
