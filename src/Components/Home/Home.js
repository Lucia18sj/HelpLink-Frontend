
import './home.css';
import { CardActivity } from '../CardActivity/CardActivity';
import { Skills } from '../Skills/Skills';
import { Comment } from '../Comment/Comment';
export const Home = () => {
  return (
    <>
    <section>
      <img src='/helpLink.svg'/>
    </section>
      <div id="carouselExampleCaptions" class="carousel slide">
      <div class="carousel-inner">
        <div class="carousel-item active">
          <img src="/carrusel/image4.png" alt="..."/>
          </div>
          <div class="carousel-item">
            <img src="/carrusel/image3.png" alt="..."/>
          </div>
          <div class="carousel-item">
            <img src="/carrusel/image2.png" alt="..."/>
          </div>
          <div class="carousel-item">
            <img src="/carrusel/image1.png" alt="..."/>
          </div>
        </div>
        <div className='carousel-stats'>
          <p>+1,200 voluntarios activos</p>
          <p>+350 proyectos realizados</p>
          <p>Presente en 15 ciudades</p>
        </div>
        <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Previous</span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Next</span>
        </button>
        <div className='carousel-text'>
          <h4>HelpLink</h4>
          <p>HelpLink es la plataforma que une voluntarios con organizaciones para generar un impacto real.</p>
          <button className='primary'>Comenzar</button>
        </div>
      </div>
      <div className='home-activities mt-5 p-3'>
        <h3 className='home-text'>Actividades Recientes</h3>
        <div>
          <CardActivity/>
        </div>
      </div>
      <div>
        <h3 className='home-text ms-3'>Ve Actividades según tus Skills</h3>
        <div className='home-skills'>
          <Skills></Skills>
        </div>
      </div>
      <div>
        <h3 className='home-text ms-3'>Conoce a mas Voluntarios</h3>
        <div className='home-comments'>
          <Comment/>
        </div>
      </div>
    </>
  )
}
