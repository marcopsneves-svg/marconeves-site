import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LeadForm from '../components/LeadForm';
import { IconTelefone, IconEmail, IconMensagem, IconPredio } from '../components/Icons';
import './ContactoPage.css';

const WHATSAPP = 'https://wa.me/351969692793?text=Olá%20Marco,%20gostaria%20de%20mais%20informações.';

export default function ContactoPage() {
  return (
    <div className="contacto-page">
      <Navbar />

      <header className="mn-hero">
        <div className="container">
          <span className="mn-eyebrow">Estou disponível para si</span>
          <h1>Entre em contacto</h1>
          <p className="mn-hero-lead">Respondo sempre em menos de 24 horas. Para urgências, prefira o WhatsApp.</p>
        </div>
      </header>

      <div className="contacto-body">
        <div className="container contacto-grid">
          <div className="contacto-info">
            <h2>Informações de contacto</h2>

            <ul className="contacto-items">
              <li>
                <span className="contacto-icone"><IconTelefone /></span>
                <div><span>Telefone</span><a href="tel:+351969692793">+351 969 692 793</a></div>
              </li>
              <li>
                <span className="contacto-icone"><IconEmail /></span>
                <div><span>Email</span><a href="mailto:marcopsneves@remax.pt">marcopsneves@remax.pt</a></div>
              </li>
              <li>
                <span className="contacto-icone"><IconMensagem /></span>
                <div><span>WhatsApp</span><a href={WHATSAPP} target="_blank" rel="noopener noreferrer">Enviar mensagem</a></div>
              </li>
              <li>
                <span className="contacto-icone"><IconPredio /></span>
                <div><span>Agência</span><strong>RE/MAX Grupo Vantagem · Vila Franca de Xira, Alverca e arredores</strong></div>
              </li>
            </ul>

            <div className="contacto-horario">
              <h3>Horário de atendimento</h3>
              <dl>
                <div><dt>Segunda a sexta</dt><dd>09:00 – 19:00</dd></div>
                <div><dt>Sábado</dt><dd>09:00 – 13:00</dd></div>
                <div><dt>Domingo</dt><dd>Urgências por WhatsApp</dd></div>
              </dl>
            </div>

            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="mn-btn mn-btn-secundario">
              <IconMensagem size={18} />
              Falar no WhatsApp agora
            </a>
          </div>

          <div className="contacto-form-col">
            <LeadForm
              tipo="contacto"
              titulo="Envie uma mensagem"
              subtitulo="Preencha o formulário e respondo em menos de 24 horas."
            />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
