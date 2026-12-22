// Arquivo principal, importar COMPONENTES e CSS aqui!

// Props são informações ou funções que um componente pai
// envia para um componente filho. Neste caso, o App envia
// o usuário para o Header e a função setUser para o Login.
// Assim, o Login consegue atualizar o estado que pertence
// ao App, e o Header consegue mostrar o usuário atualizado.

import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from 'react-router-dom'
// Rotas frontend
import Header from './components/header/header.jsx'
import Home from './pages/home/home.jsx'
import Login from './pages/login/login.jsx'
import Register from './pages/register/register.jsx'
import Account from './pages/account/account.jsx';
// import Favorites from './pages/favorites/favorites.jsx';
import axios from 'axios';

axios.defaults.baseURL = import.meta.env.VITE_AXIOS_BASE_URL;
axios.defaults.withCredentials = true;

const App = () => {
  const [ userLogged, setUserLogged] = useState(null);
  // Usando o Hook useEffect para verificação se existe usuário 
  useEffect(() => {
    const axiosGet = async () => {
      // Try / catch pelo chatgpt
      try {
        const { data } = await axios.get('/users/profile');
      
        setUserLogged(data);
      // const axiosResponse = await axios.get('/users/profile');
    } catch(error) {
      console.log("Erro ao verificar usuário:", error);
      }
    };
    axiosGet();
  }, []);

  return (
    <BrowserRouter>
        <Header userLogged={userLogged}/>
        <Routes>
            <Route path='/' element={<Home />}/>
            <Route path='/login' element={<Login userLogged={userLogged} setUserLogged={setUserLogged} />}/>
            <Route path='/register' element={<Register setUserLogged={setUserLogged} />}/>
            <Route path='/account/:subpage?' element={<Account userLogged={userLogged} />}/>
            {/* <Route path='/salvation' element={<Salvation/>}/> */}
        </Routes>
        {/* <Footer/> */}
    </BrowserRouter>
  )
}

export default App