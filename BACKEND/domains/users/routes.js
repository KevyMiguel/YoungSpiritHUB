// Código por ChatGPT para criar a chave aleatória de validação do JWT
// import crypto from 'crypto';
// const secret = crypto.randomBytes(32).toString('hex');
// console.log(secret);

// POST http://localhost:3000/users = para criar usuários
// POST http://localhost:3000/users/login = para fazer login
// GET  http://localhost:3000/users = para buscar todos os usuários

// ATENÇÃO: Futuramente, tratar erros do Axios e mostrar mensagens
// amigáveis para o usuário na interface.

import "dotenv/config";
import { Router } from "express";
import { connectDb } from "../../config/db.js";
import User from './model.js';
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Gerenciador de rotas do usuário
const router = Router();
const bcryptSalt = bcrypt.genSaltSync();
// Desestruturação para pegar a chave pelo .env sem mostrar a chave no código
const { JWT_SECRET_KEY } = process.env;

// Toda vez que eu der um "GET users" eu quero buscar todas as informações que eu tenho no meu 'collection' (de usuários: "USERS") no banco de dados e quero responder com o que está no código abaixo

// Se eu acessar esse caminho com a req. do tipo GET ele me responderá com um JSON
router.get('/', async (req, res) => {
    connectDb();

    try {
        const userDoc = await User.find();
        res.json(userDoc);
    } catch (error) {
        res.status(404).json(error);
    }

})

// Get de profile (receber as informações do usuário após o login)
router.get('/profile', async (req, res) => {
    const { login } = req.cookies;

    // Se existe token
    if (login) {
        const userInfo = jwt.verify(login, JWT_SECRET_KEY, {}, (error, userInfo) => {
            if (error) throw error;
            res.json(userInfo);
        });
    } else {
        res.json(null);
    }

})

// NÃO MEXER PFFFF, regra de criar cookie ao registrar
// Endpoint que alimenta o DB (criar registro)
router.post("/", async (req, res) => {
    connectDb();

    // Estou pegando do objeto "body", da requisição: nome, email e senha
    const { name, email, password } = req.body;
    // Quando o frontend estiver ligado com o backend fará mais sentido
    const encryptedPassword = bcrypt.hashSync(password, bcryptSalt);

    try {
        const newUserDoc = await User.create({
            name, email, password: encryptedPassword,
        });

        const { _id, role } = newUserDoc;
        // Quando um novo usuário for criado, ele receba o "_id" (do mongoDB), o nome, o email e o cargo que por padrão é "comum"
        const newUserObj = { _id, name, email, role };
        // Criando o token JWT
        jwt.sign(newUserObj, JWT_SECRET_KEY, {}, (error, token) => {
            if (error) throw error;
            // PAREI: "https://youtu.be/S8GYT8nvI0Q?list=PLpdAy0tYrnKzswWFck3df5gL6pmRjZkK5&t=351"
            // "05:51"
            // Criando o cookie e enviando os dados ao frontend
            res.cookie("login", token).json(newUserObj);
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Este e-mail já está cadastrado."
            });
        }
        console.error(error);
        res.status(500).json({
            message: "Não foi possível criar sua conta."
        });
        throw error;
    }
});

// Rota de fazer login
router.post("/login", async (req, res) => {
    connectDb();

    const { email, password } = req.body;

    try {
        // Lançar erro para testar o erro 500 ao criar usuário:
        // throw new Error("Erro de teste");
        const userDoc = await User.findOne({ email: email });

        // Se existir um usuário, vai pro próximo "if/else", aí tem que comparar a senha, e aprovar ou rejeitar o login
        if (userDoc) {
            const passwordCorrect = bcrypt.compareSync(password, userDoc.password);
            const { _id, name, email, role } = userDoc;
            // Depois de verificar que o usuário não é um fantasma, verifica se a senha tá correta
            if (passwordCorrect == true) {
                const newUserObj = { _id, name, email, role };
                // Criando Cookie de permânencia de login
                const token = jwt.sign(newUserObj, JWT_SECRET_KEY);

                res.cookie("login", token).json(newUserObj);
                // res.json({userDoc});
            } else {
                res.status(401).json({
                    message: "Senha incorreta!"
                });
            }
        } else {
            return res.status(404).json({
                message: "Usuário não encontrado!"
            });
        }

    } catch (error) {
        res.status(500).json(error)
    }
});

// Endpoint para excluir cookie de login e sair do site
router.post("/logout", (req, res) => {
    res.clearCookie("login").json("Deslogado com sucesso!");
    // OU
    // res.cookie("login", "").json("Deslogado com sucesso!");
});

export default router;