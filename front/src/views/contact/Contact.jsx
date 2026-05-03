import React from "react";
import "./Contact.css";

export default function Contact() {
    return (
        <div className="contact-container">
            <h2 className="contact-title">Contacto</h2>
            <div className="contact-grid">
                <div className="contact-item">
                    <span className="contact-icon">📱</span>
                    <h4 className="contact-label">WhatsApp</h4>
                    <p className="contact-data">+54 9 3489 552205</p>
                </div>
                <div className="contact-item">
                    <span className="contact-icon">📧</span>
                    <h4 className="contact-label">Email</h4>
                    <p className="contact-data">federicoshaieb@gmail.com</p>
                </div>
            </div>
        </div>
    );
}