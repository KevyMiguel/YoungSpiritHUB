// importação dos estilos do login
import './login.css';

import { Link, Navigate } from 'react-router-dom'
import React, { useState } from "react";
import axios from 'axios';
// importante:
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const Login = ({userLogged, setUserLogged}) => {

  // Estou usando uma varíavel de estado que dá dois argumentos (valores), o 
  // primeiro se refere à variavel que estou criando: "email", o 
  // segundo se refereà função que atualiza o valor entre 'parentêses' 
  // após a palavra "useState"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [redirect, setRedirect] = useState(false);

  // LOGIN
  const handleSubmit = async (e) => {
    e.preventDefault();

// console.log(axios.defaults.baseURL);
// console.log(axios.getUri({ url: '/users/login' }));


    if (email !== "" && password !== "") {
      try {
        // Se os dois campos estão preenchidos
        const { data: userDoc } = await axios.post('/users/login', {
          email,
          password
        });

        // console.log(axiosResponse);
        setUserLogged(userDoc);
        setRedirect(true);

        console.log(userDoc);
      } catch (error) {
        // Catch de 404 (user not found) por ChatGPT
        alert(error.response?.data?.message || "Ocorreu um erro inesperado. Tente novamente.");

        // Código por ChatGPT
        // if (axios.isAxiosError(error)) {
        //     console.error("Status HTTP:", error.response?.status);
        //     console.error("Resposta do servidor:", error.response?.data);

        //     const message =
        //         typeof error.response?.data === "string"
        //             ? error.response.data
        //             : error.response?.data?.message || error.message;

        //     alert(`Não foi possível fazer login: ${message}`);
        // } else {
        //     console.error("Erro inesperado:", error);
        //     alert("Ocorreu um erro inesperado.");
        // }
}
    } else {
      alert('Você precisa preencher o e-mail e a senha')
    }

  };


// console.log("Usuário logado:", userLogged);
// console.log("Redirecionar:", redirect);


  // O useLocation permite ler informações extras (como o "state") enviadas pelo <Navigate />
  const location = useLocation();

  // Roda sempre que a localização/rota mudar
  useEffect(() => {
    // Verifica se chegou algum "bilhete" chamado "alerta" vindo de uma catraca
    if (location.state?.alerta) {
      alert(location.state.alerta);
      
      // Limpa o histórico do navegador para o alerta não aparecer de novo se o usuário der F5
      window.history.replaceState({}, document.title);
    }
  }, [location]);


  // Verificação

  if (redirect || userLogged) return <Navigate to='/' />
  return (
    <>
    <form id='loginWrapper' onSubmit={handleSubmit}>
      <section id="elementsLogin">
        <h1>Faça seu login</h1>
        {/* Toda vez que eu alterar o meu input, eu estou capturando o evento de interação */}
        <input type="email" placeholder='Digite seu email' autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)}/>
        <input type="password" placeholder='Digite sua senha' autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)}/>
        <button type="submit">Entrar</button>
        <p className='internalRedirect'><Link to="/register" style={{ color: "inherit"}}>Não tenho uma conta.</Link></p>
      </section>
    </form>
    </>
  )
}

export default Login