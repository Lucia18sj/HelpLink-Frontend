import React, { useEffect, useState } from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { Home } from './Components/Home/Home.js'
import './App.css';
import { Login } from './Components/Login/Login.js';
import axios from 'axios';

export const App = () => {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3100/api/activity/getActivities')
      .then(res => {
        setActivities(res.data.data || []);
      })
      .catch(err => console.error('Error al obtener actividades:', err));
  }, []);
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg">
  <div className="container-fluid">
    <Link clasclassNames="navbar-brand" to="/"><img src='/favicon.svg'></img></Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarScroll" aria-controls="navbarScroll" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarScroll">
      <ul className="navbar-nav me-auto my-2 my-lg-0 navbar-nav-scroll">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" href="#">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" href="#">Nosotros</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" href="#">Contacto</Link>
        </li>
        <li className="nav-item dropdown">
          <Link className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Categorias
          </Link>
          {activities.map(activity => (
            <ul className="dropdown-menu" key={activity.id_activity}>
              <li><a className="dropdown-item" href="#">{activity.category_name}</a></li>
            </ul>
          ))}
        </li>
      </ul>
      <Link to='/login'><img src='/account.svg'></img></Link>
    </div>
  </div>
</nav>

        <Routes>
          <Route path='/' element = {<Home></Home>}></Route>
          <Route path='/login' element = {<Login></Login>}></Route>
        </Routes>
    </BrowserRouter>
  )
}