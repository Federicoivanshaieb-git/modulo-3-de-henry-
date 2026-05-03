import React from "react";
import "./About.css";

export default function About() {
    return (
        <div className="about-container">
            <h2 className="about-title">Sobre Mí</h2>
            <div className="about-content">
                <p>
                    Soy un desarrollador en formación con una fuerte base en tecnologías de Front-end y Back-end. 
                    Actualmente estoy enfocado en el dominio de **React, Node.js y Express**, construyendo 
                    arquitecturas limpias y funcionales.
                </p>
                <p>
                    Mi objetivo es transformar ideas complejas en interfaces intuitivas. Me apasiona 
                    la lógica detrás del código y siempre busco optimizar el rendimiento de mis aplicaciones 
                    para ofrecer la mejor experiencia de usuario posible.
                </p>
                <div className="skills-tag">
                    <span>JavaScript</span>
                    <span>React</span>
                    <span>Node.js</span>
                    <span>PostgreSQL</span>
                </div>
            </div>
        </div>
    );
}