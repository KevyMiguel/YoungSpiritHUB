// importação dos estilos do account
import './account.css';

import { Link, NavLink, Outlet } from "react-router-dom"

const Account = ({ userLogged }) => {
    return (
        <>
            <section className="accountContent">
                    <div>
                        <div className="containerButtons">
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