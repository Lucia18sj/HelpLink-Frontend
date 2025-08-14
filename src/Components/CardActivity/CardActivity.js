import React, { useEffect, useState } from 'react';
import './cardActivity.css';
import { Link } from 'react-router-dom';
import axios from 'axios';

export const CardActivity = () => {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3100/api/activity/getActivities')
      .then(res => {
        setActivities(res.data.data || []);
      })
      .catch(err => console.error('Error al obtener actividades:', err));
  }, []);

  return (
    <>
      {activities.map(activity => (
        <div key={activity.id_activity} className='card-activity' style={{backgroundImage: `url(${activity.img || '/carrusel/image4.png'})`}}>
          <div className='card-text'>
            <h5 className='title'>{activity.title}</h5>
            <p className='location'><i className="bi bi-geo-alt-fill me-2"></i>{activity.city || 'Ciudad no definida'}</p>
            <p className='description'>{activity.description}</p>
            <hr/>
            <div className='card-footer mt-2'>
              <Link to={`/activity/${activity.id_activity}`} className='btn-link'>
                Ver Más <i className="bi bi-caret-right-fill"></i>
              </Link>
            </div>
          </div>
          <div className='overlay'></div>
        </div>
      ))}
    </>
  );
}
