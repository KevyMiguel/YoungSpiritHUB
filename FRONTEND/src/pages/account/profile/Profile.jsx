import { Link } from "react-router-dom";
import '../account.css';

// accprofile = Account Profile
const AccProfile = ({ userLogged }) => {
  return (
    <div className="containerUser">
        <p>Logado como {userLogged?.name} ({userLogged?.email})</p>
        <Link to="/" className="internalRedirect buttonsUser">Logout</Link>
    </div>
  )
}

export default AccProfile;