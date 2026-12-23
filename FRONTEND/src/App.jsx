// Arquivo principal, importar COMPONENTES e CSS aqui!

// Props são informações ou funções que um componente pai
// envia para um componente filho. Neste caso, o App envia
// o usuário para o Header e a função setUser para o Login.
// Assim, o Login consegue atualizar o estado que pertence
// ao App, e o Header consegue mostrar o usuário atualizado.

import { useState, useEffect, useContext } from 'react';
// Proteção da rota admin para o usuário comum não acessar
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
// Rotas frontend
import Header from './components/header/header.jsx'
import Home from './pages/home/home.jsx'
import Login from './pages/login/login.jsx'
import Register from './pages/register/register.jsx'
import Account from './pages/account/account.jsx';
import Profile from './pages/account/profile/Profile.jsx';
import Favorites from './pages/account/favorites/Favorites.jsx';
// Rota do admin
import DevotionalsTools from './pages/account/devotionals_tools/Devotionals_tools.jsx';
// Axios é 
import axios from 'axios';
import { UserContext } from './context/userContext.jsx';

axios.defaults.baseURL = import.meta.env.VITE_AXIOS_BASE_URL;
axios.defaults.withCredentials = true;

// ============================================================================
// CATRACA 1 (PrivateRoute)
// Protege rotas que exigem login (common ou admin).
// Se não houver usuário logado, manda para "/login" levando um "bilhete" (state)
// com a mensagem de alerta para a página de Login exibir.
// ============================================================================
const PrivateRoute = ({  children }) => {
  const { userLogged } = useContext(UserContext);
  // Se não tiver ninguém logado (null), manda para a página de login
  if (!userLogged) {
    return (
      <Navigate to="/login" state={{ alerta: "Faça login para acessar a sua conta e os seus devocionais favoritos!"}} replace />
    );
  }

  // Se estiver logado, abre a catraca e mostra a página
  return children;
  };

// ============================================================================
// CATRACA 2 (AdminRoute)
// Protege rotas exclusivas de administrador.
// O "?." evita erro caso userLogged seja null. Se não for "admin",
// manda para a Home ("/") levando o bilhete com o aviso.
// ============================================================================
const AdminRoute = ({ children }) => {
  const { userLogged } = useContext(UserContext);
  // Se o usuário não existir OU o cargo dele não for "admin":
  if(userLogged?.role !== "admin"){
    // Expulsa para a página inicial (Home)
    return (
      <Navigate to="/" state={{ alerta: "Você não tem permissão para acessar essa página."}} replace />
    );
  }

  // Se for admin, entrega o recheio (a página protegida)!
  return children;
}

const App = () => {
  const [userLogged, setUserLogged] = useState(null);
  // Estado que segura a tela enquanto o backend verifica se o usuário já está logado
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const axiosGet = async () => {
      try {
        const { data } = await axios.get('/users/profile');
        setUserLogged(data);
      } catch (error) {
        console.log("Erro ao verificar usuário:", error);
      } finally {
        // O finally roda sempre no final (com ou sem erro), liberando a tela
        setIsLoading(false);
      }
    };
    axiosGet();
  }, []);

  // Enquanto estiver perguntando ao backend (fração de segundo no F5), não desenha nada.
  // Isso evita que a catraca expulse um usuário logado antes da resposta chegar.
  if (isLoading) {
    return null;
  }


  return (
    // Contexto para evitar sempre repetir prop
    <UserContext.Provider value={{ userLogged, setUserLogged }}>
      <BrowserRouter>
        <Header userLogged={userLogged} />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login userLogged={userLogged} setUserLogged={setUserLogged} />} />
          <Route path='/register' element={<Register setUserLogged={setUserLogged} />} />

          {/* O Account fica livre como moldura para os botões NavLink e o <Outlet /> aparecerem */}
          <Route path="/account" element={<Account />}>

            {/* Catraca 1 protege apenas profile e favorites */}
            <Route path="profile" element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
            } />

            <Route path="favorites" element={
            <PrivateRoute>
              <Favorites />
            </PrivateRoute>
            } />

            {/* Catraca 2 protege apenas devotionals */}
            <Route path="devotionals" element={
            <AdminRoute>
              <DevotionalsTools />
            </AdminRoute>
            } />

          </Route>
          {/* <Route path='/salvation' element={<Salvation/>}/> */}
        </Routes>
        {/* <Footer/> */}
      </BrowserRouter>
    </UserContext.Provider>
  )
}

export default App