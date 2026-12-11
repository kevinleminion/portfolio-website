import React from "react";
import './Contacts.css';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';

const Contacts = () => {
    return (
        <section className="contacts-container">
            <h1 className="contacts-header">Contacts</h1>
            <hr className="contacts-line" />

            <div className="contacts-layout">
                {/* left side for a short introduction */}
                <div className="contacts-intro">
                    <h2>Let's get in touch.</h2>
                    <p>Feel free to reach out using any of the links here.</p>
                </div>

                {/* right side for contact information */}
                <div className="contacts-links">
                    {/* replace the placeholder email with your own */}
                    <a className="contact-link" href="mailto:you@example.com">
                        <FaEnvelope aria-hidden="true" />
                        <span>Email</span>
                    </a>

                    <a className="contact-link" href="https://github.com/kevinleminion" target="_blank" rel="noreferrer">
                        <FaGithub aria-hidden="true" />
                        <span>GitHub</span>
                    </a>

                    <a className="contact-link" href="https://www.linkedin.com/in/jordan-tran-2429b5352/" target="_blank" rel="noreferrer">
                        <FaLinkedin aria-hidden="true" />
                        <span>LinkedIn</span>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Contacts;
