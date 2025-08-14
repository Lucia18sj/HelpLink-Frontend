import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './login.css';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate(); //hook

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await axios.post('http://localhost:3100/api/user/login', { email, password });
      if (res.data.success) {
        localStorage.setItem('token', res.data.token || JSON.stringify(res.data.data));
        navigate('/');
      } else {
        setError(res.data.message || 'Error al iniciar sesión');
      }
      
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Error al iniciar sesión');
    }
  };

  return (
    <div className='login-container'>

      <div className='login-img'>
        <div id="carouselExampleIndicators" className="carousel slide">
          <div className="carousel-indicators">
            <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
            <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
          </div>
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src="/carousel/image1.jpg" className="d-block w-100" alt="Slide 1"/>
            </div>
            <div className="carousel-item">
              <img src="/carousel/image4.jpg" className="d-block w-100" alt="Slide 2"/>
            </div>
            <div className="carousel-item">
              <img src="/carousel/image2.jpg" className="d-block w-100" alt="Slide 3"/>
            </div>
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>

      <div className='login-form'>
        <h2>INICIAR SESIÓN</h2>
        {error && <p className="error-message">{error}</p>}
        <form onSubmit={handleLogin}>
          <label htmlFor='email'>Correo Electrónico</label>
          <input 
            type='email' 
            id='email' 
            value={email} 
            onChange={(e) => setEmail(e.target.value)}
            placeholder='Ingresa tu correo electrónico' 
            required
          />
          <label htmlFor='password'>Contraseña</label>
          <input 
            type='password' 
            id='password' 
            value={password} 
            onChange={(e) => setPassword(e.target.value)}
            placeholder='Ingresa tu contraseña' 
            required
          />
          <button type='submit' className="btn btn-primary">Iniciar Sesión</button>
        </form>
      </div>
    </div>
  );
};
