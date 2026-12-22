import { Link } from "react-router-dom";
import "../../pages/account/account.css";

// accprofile = Account Profile
const AccProfile = ({ userLogged }) => {
  return (
    <div className="containerUser">
        <p>Logado como {userLogged?.name} ({userLogged?.email})</p>
        <Link to="/" class="buttonsUser">Logout</Link>
    </div>
  )
}

export default AccProfile;