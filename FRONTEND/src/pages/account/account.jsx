// importação dos estilos do account
import './account.css';
import { useContext } from "react";
import { UserContext } from '../../context/userContext';
import { NavLink, Outlet } from "react-router-dom"

const Account = () => {
    const { userLogged } = useContext(UserContext);
    return (
        <>
            <section className="accountContent">
                    <div>
                        <div className="containerButton">
                            <NavLink to="/account/profile" className={({ isActive }) => `internalRedirect ${isActive ? "buttonsUserActive" : "buttonsUser"}`}>Perfil</NavLink>
                            <NavLink to="/account/favorites" className={({ isActive }) => `internalRedirect ${isActive ? "buttonsUserActive" : "buttonsUser"}`}>Favoritos</NavLink>
                            {userLogged?.role === "admin" && (
                                <NavLink to="/account/devotionals" className={({ isActive }) => `internalRedirect ${isActive ? "buttonsUserActive" : "buttonsUser"}`}>Devocionais (tools)</NavLink>
                            )}
                        </div>
                    </div>
                <Outlet />
            </section>
        </>
    );
}

export default Account;