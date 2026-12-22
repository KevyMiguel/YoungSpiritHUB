// importação dos estilos do account
import './account.css';

import { Link, useParams } from "react-router-dom"
import AccProfile from "../../components/accprofile/accprofile.jsx";

const Account = ({ userLogged }) => {
    console.log(useParams());
    const { subpage } = useParams();

    const buttonClass = (button) => {
        let finalClass = "buttonsUser"
        if(button === subpage){
            finalClass = finalClass + " buttonsUserActive";
        }
        return finalClass;
    };
    // if (userLogged !== null && userLogged.role === "admin") {
    // return <h1>Você é admin!</h1>;
    // }

    // Alternativa usando optional chaining (encadeamento opcional):
    // O operador "?."" verifica se 'userLogged' não é null ou undefined
    // antes de tentar acessar a propriedade role.
    // Caso seja null ou undefined, retorna undefined,
    // evitando o erro de leitura da propriedade.

    // if (userLogged?.role === "admin") {
    //     return <h1>Você é admin!</h1>;
    // }
    return (
        <>
            <section className="accountContent">
                <div>
                    <div className="containerButtons">
                        <Link to="/account/profile" className={buttonClass("profile")}>Perfil</Link>
                        <Link to="/account/favorites" className={buttonClass("favorites")}>Favoritos</Link>
                        {userLogged?.role === "admin" && (
                            <Link to="/account/devotionals" className={buttonClass("devotionals")}>Devocionais (tools)</Link>
                        )};
                    </div>
                    { subpage === "profile" && <AccProfile userLogged={userLogged}/> }
                </div>
            </section>
        </>
    );
}

export default Account;