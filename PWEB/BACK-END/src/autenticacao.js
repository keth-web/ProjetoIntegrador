
require('dotenv').config();

const jwt = require('jsonwebtoken');

const CHAVE_SECRETA = process.env.JWT_SECRET;

if (!CHAVE_SECRETA) {
    throw new Error('JWT_SECRET não foi definida no arquivo .env.');
}

function gerarToken(usuario) {
    return jwt.sign(
        {
            cpf: usuario.cpf,
            perfil: usuario.perfil
        },
        CHAVE_SECRETA,
        {
            algorithm: 'HS256',
            expiresIn: '7d'
        }
    );
}

function verificarToken(req, res, next) {
    const token = req.cookies && req.cookies.usuario;

    if (!token) {
        return res.status(401).json({
            mensagem: 'Faça login para continuar.'
        });
    }

    try {
        req.usuario = jwt.verify(token, CHAVE_SECRETA, {
            algorithms: ['HS256']
        });

        return next();
    } catch (erro) {
        return res.status(401).json({
            mensagem: 'Sessão inválida ou expirada. Faça login novamente.'
        });
    }
}

module.exports = {
    gerarToken,
    verificarToken
};
