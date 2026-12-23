// Arquivo principal, importar COMPONENTES e CSS aqui!

// Props são informações ou funções que um componente pai
// envia para um componente filho. Neste caso, o App envia
// o usuário para o Header e a função setUser para o Login.
// Assim, o Login consegue atualizar o estado que pertence
// ao App, e o Header consegue mostrar o usuário atualizado.

import React, { useState, useEffect } from "react";
// Proteção da rota admin para o usuário comum não acessar
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
// Rotas frontend
import Header from './components/header/header.jsx'
import Home from './pages/home/home.jsx'
import Login from './pages/login/login.jsx'
import Register from './pages/register/register.jsx'
import Account from './pages/account/account.jsx';
import Profile from "./pages/account/profile/Profile.jsx";
import Favorites from "./pages/account/favorites/Favorites.jsx";
// Rota do admin
import DevotionalsTools from "./pages/account/devotionals_tools/Devotionals_tools.jsx";
// Axios é 
import axios from 'axios';

axios.defaults.baseURL = import.meta.env.VITE_AXIOS_BASE_URL;
axios.defaults.withCredentials = true;

const AdminRoute = ({ userLogged, children }) => {
  // Se o usuário não existir OU o cargo dele não for "admin":
  if(userLogged?.role !== "admin"){
    // Expulsa para a página inicial (Home)
    return <Navigate to="/" replace />;
  }

  // Se for admin, entrega o recheio (a página protegida)!
  return children;
}

const App = () => {
  const [userLogged, setUserLogged] = useState(null);
  // Usando o Hook useEffect para verificação se existe usuário 
  useEffect(() => {
    const axiosGet = async () => {
      // Try / catch pelo chatgpt
      try {
        const { data } = await axios.get('/users/profile');

        setUserLogged(data);
        // const axiosResponse = await axios.get('/users/profile');
      } catch (error) {
        console.log("Erro ao verificar usuário:", error);
      }
    };
    axiosGet();
  }, []);

  return (
    <BrowserRouter>
      <Header userLogged={userLogged} />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login userLogged={userLogged} setUserLogged={setUserLogged} />} />
        <Route path='/register' element={<Register setUserLogged={setUserLogged} />} />
        {/* Rotas filhas de "/account": profile e favorites (devocionais para ADMIN) */}
        <Route path="/account" element={<Account userLogged={userLogged} />}>
          <Route path="profile" element={<Profile userLogged={userLogged} />} />
          <Route path="favorites" element={<Favorites userLogged={userLogged} />} />
          {/* Proteção da rota ADMIN */}
          <Route path="devotionals" element={
            <AdminRoute userLogged={userLogged}>
              <DevotionalsTools userLogged={userLogged} />
            </AdminRoute>} />
          {/* <Route path="devotionals" element={<DevotionalsTools userLogged={userLogged} />} /> */}
        </Route>
        {/* <Route path='/salvation' element={<Salvation/>}/> */}
      </Routes>
      {/* <Footer/> */}
    </BrowserRouter>
  )
}

export default App