// importação dos estilos da HOME
import '../home/home.css';

// Importação Item
import Item from '../../components/item/item.jsx';

// Importar estado do usuário
import { useState } from 'react';

// importante:
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function Home() {
  const [index, setIndex] = useState(0)
  const images = [
    "/src/assets/images/Administrar.png",
    "/src/assets/images/Consolo.png",
    "/src/assets/images/Sabedoria.png",
    "/src/assets/images/Salvacao.png"
  ]

  function nextSlide() {
    setIndex((prev) => (prev + 1) % images.length)
  }

  function prevSlide() {
    setIndex((prev) => (prev - 1 + images.length) % images.length)
  }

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

  return (
    <>
      <main>
        <h2 id="titleDevotionalsRecent">Acesse nossos devocionais mais recentes!</h2>
        <section className="slider">
          <button onClick={prevSlide}>◀</button>

          <img src={images[index]} alt="slide" />
          <button onClick={nextSlide}>▶</button>
        </section>
        <nav>
          <p id='home-slider-counter'>{index + 1} / {images.length}</p>
        </nav>

        <hr />
        <h1>Devocionais!</h1>
        <section id="categoriesDevotionals">
          <Item />
          <Item />
          <Item />
          <Item />
          <Item />
          <Item />
          <Item />
          <Item />
          <Item />
          <Item />
          <Item />
          <Item />
          <Item />
          <Item />
          <Item />
        </section>
        {/* TESTE */}
      </main>

    </>
  );
}

export default Home;