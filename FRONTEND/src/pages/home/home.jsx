// 09.12.2026 - Por enquanto mexer em outros... depois pensar em ITEMS
// 
// Aula do canal "hashtag treinamentos":
// URL: ""
// Minutagem:

// importação dos estilos da HOME
import '../home/home.css';

// Importação Item
import Item from '../../components/item/item.jsx';

// Importar estado do usuário
import { useState } from 'react';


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