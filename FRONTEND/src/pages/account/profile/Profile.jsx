import { Link, Navigate } from "react-router-dom";
import '../account.css';
import axios from "axios";
import { useState } from "react";
import { UserContext } from "../../../context/userContext";
import { useContext } from "react";

// accprofile = Account Profile
const Profile = () => {
  const { userLogged, setUserLogged } = useContext(UserContext);
  const [redirect, setRedirect] = useState(false);

  // Lógica para deslogar do site
  const logout = async () => {
    try {
      // TESTE
      // throw new Error("Erro de teste");
      const { data } = await axios.post("users/logout");
      console.log(data);
      setUserLogged(null);
      setRedirect(true);
      console.log("Deslogado com sucesso!")
    } catch (error) {
      alert("Erro ao realizar logout:", error, "");
      alert("Contate o administrador: kevyfreelancer@gmail.com");
    }

    if (redirect){
      return <Navigate to="/"/>
    }
  };

  return (
    <div className="containerUser">
        <p>Logado como {userLogged?.name} ({userLogged?.email})</p>
        <Link to="/" className="internalRedirect buttonsUser" onClick={logout}>Logout</Link>
    </div>
  )
}

export default Profile;