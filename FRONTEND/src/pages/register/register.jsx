import '../../assets/global.css';
import '../register/register.css';
import { Link, Navigate } from 'react-router-dom'
import React, { useState } from "react";
import axios from 'axios';

const Register = ({ setUserLogged }) => {

  // Estou usando uma varíavel de estado que dá dois argumentos (valores), o 
  // primeiro se refere à variavel que estou criando: "email", o 
  // segundo se refereà função que atualiza o valor entre 'parentêses' 
  // após a palavra "useState"
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [redirect, setRedirect] = useState(false);

  const handleSubmit = async (e) => {
    console.log("HANDLE SUBMIT FOI EXECUTADO!");
    e.preventDefault();

    if (name !== "" && email !== "" && password) {
      try {
        console.log("ANTES DO AXIOS");
        // Se os três campos estão preenchidos
        const { data: userDoc } = await axios.post('/users', {
            name,
            email,
            password
        });

        console.log("RESPOSTA DO BACKEND", userDoc);
        // console.log("Usuário recebido:", userDoc);
        setUserLogged(userDoc);
        setRedirect(true);

      } catch (error) {
            console.log("ERRO NO CADASTRO", error);
            if(error.response?.status === 409){
                alert(error.response.data.message);
            } else {
                // Exibe a mensagem recebida do backend.
                // Assim, a mensagem de erro é unificada entre backend e frontend,
                // sem precisar escrever o mesmo texto nos dois lados.
                alert(`Erro ${error.response?.status}: ${error.response?.data?.message || "Contate o administrador: kevyfreelancer@gmail.com"}`);
            }
        // alert(`Deu um erro ao cadastrar o usuário: ${JSON.stringify(error)}`)
        // console.log(`Deu um erro ao cadastrar o usuário: ${JSON.stringify(error)}`);


        // TESTE
        // console.log(error.response?.status);
        // console.log(error.response?.data);
        // console.log(error.message);
      }
    } else {
      alert('Você precisa preencher o nome, o email e a senha')
    }

  };

  // Verificação

  if (redirect) return <Navigate to='/' />
  return (
    <>
        <form id="registerWrapper" onSubmit={handleSubmit}>
            <section id="registerElements">
                <h1>Faça seu cadastro</h1>
                {/* <label htmlFor="nameInput">Nome:</label> */}
                <input 
                    id="nameInput"
                    type="text"
                    placeholder="Digite seu nome"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                {/* <label htmlFor="emailInput">E-mail:</label> */}
                <input
                    id="emailInput"
                    type="email"
                    placeholder="Digite seu email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                {/* <label htmlFor="passwordInput">Senha:</label> */}
                <input
                    id="passwordInput"
                    type="password"
                    placeholder="Digite sua senha"
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit">Cadastrar</button>

                <p className="internalRedirect">
                    <Link to="/login">Tenho uma conta</Link>
                </p>
            </section>
        </form>
    </>
  )
}

export default Register