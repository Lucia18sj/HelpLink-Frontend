import React, { useEffect, useState } from 'react';
import './comment.css';
import axios from 'axios';

export const Comment = () => {
  const [profiles, setProfiles] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3100/api/profile/getProfiles')
      .then(res => {
        console.log('Perfiles recibidos:', res.data);
        setProfiles(res.data.data || []);
      })
      .catch(err => console.error('Error al obtener perfiles:', err));
  }, []);

  return (
    <>
      {profiles.map(profile => (
        <div key={profile.id_profile} className='comment'>
          <img
            className='image'
            src='/accountDark.svg'
            alt={profile.name} 
          />
          <div className='comment-text'>
            <p className='name'>{profile.name}</p>
            <p className='description'>{profile.description}</p>
            <p className='location'>Voluntario</p>
          </div>
        </div>
      ))}
    </>
  );
};
