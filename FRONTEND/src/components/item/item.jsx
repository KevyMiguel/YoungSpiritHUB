import React from 'react'
import { Link } from 'react-router-dom';
import '../item/item.css';
import img from '../../assets/images/Salvacao.png';

const Item = () => {
  return (
    <>
    <Link to="/devotional1">
      <article className='item'>
          <img src={img} />
        
        
        <h3>A salvação em Cristo Jesus</h3>
        <p className="descriptionTruncate">Todos nós conhecemos a história da morte espiritual da humanidade. Sabemos que, após a queda, Deus Pai não foi surpreendido, pois, como diz Salmos 139:1-4, Ele é onisciente. Logo após o declínio das pessoas, Deus estabeleceu um plano de redenção que incluía um Cordeiro imaculado (sem manchas) para redimir a humanidade caída, incluindo Adão.
      Sem dúvida, esse plano foi um sucesso. Lamentavelmente, porém, muitas pessoas desvalorizam a graça que tem o poder de transformar o coração do mais pecador.
      De fato, é triste que isso ocorra, mas precisamos cumprir o "ide" que Jesus nos deu em Mateus 28:19-20. (Leia Mateus.)
      Entretanto, pode surgir uma tristeza dentro de nós — seja em crianças, adolescentes ou adultos — quando convidamos um amigo(a) não cristão para visitar a nossa igreja com o desejo de que, se for da vontade de Deus, essa pessoa aceite a Cristo como único e suficiente Salvador. Mas, quando esse amigo(a) recusa o convite, podemos começar a nos questionar o porquê disso ter acontecido, a ponto de nos sentirmos abalados emocionalmente. Nesses momentos, devemos nos lembrar das palavras do salmista Davi: "O choro pode durar uma noite, mas a alegria vem pela manhã" (Salmos 30:5, ARC).
      Assim, mesmo quando nossa alma estiver abatida, não podemos desistir de falar com aquele(a) amigo(a). Devemos lembrar que Jesus nos deu uma ordem, e que, naquela oportunidade em que fizemos o convite, a semente do evangelho foi plantada. Nossa função, agora, é regar essa semente, ou seja, continuar a falar sobre a graça que transforma até o pior dos pecadores para aquele(a) amigo(a).
      Concluímos, então, que, mesmo que nossa alma esteja abatida, devemos confiar que Deus fará o melhor na vida da pessoa que ouviu o evangelho por meio de nós.</p>
        <p>04/12/2024</p>
      </article>
    </Link>
    </>
  )
}

export default Item