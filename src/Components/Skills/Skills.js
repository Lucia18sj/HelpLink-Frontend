import React, { useEffect, useState } from 'react';
import './skills.css';
import axios from 'axios';

export const Skills = () => {
  const [skills, setSkills] = useState([]);
  const userId = localStorage.getItem('id_user'); // ejemplo si guardas id en login

  useEffect(() => {
    if (userId) {
      axios.get(`http://localhost:3000/api/profiles/${userId}`)
        .then(res => {
          if (res.data.data?.skill) {
            setSkills(JSON.parse(res.data.data.skill));
          }
        })
        .catch(err => console.error(err));
    } else {
      setSkills(['Comunicación', 'Trabajo en equipo', 'Liderazgo', 'Creatividad']);
    }
  }, [userId]);

  return (
    <>
      {skills.map((skill, index) => (
        <div key={index} className='skill'>
          <h5>{skill}</h5>
        </div>
      ))}
    </>
  );
};
