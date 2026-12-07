
export function getPasswordRules(senha) {

    return [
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
            valido: /[^\p{L}\p{N}\s]/u.test(senha)
        }
    ]
}

export function isPasswordValid(senha) {
    return getPasswordRules(senha).every(
        requisito => requisito.valido
    )
}
