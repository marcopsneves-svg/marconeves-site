import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';
import FontePreferidaGoogle from './FontePreferidaGoogle';
import { IconMensagem } from './Icons';

export default function Footer({ mostrarFontePreferida = true }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logos">
            <img src="/logo-mn.png" alt="Marco Neves, consultor imobiliário" className="footer-logo-mn" />
            <img src="/logo-remax-branco.png" alt="RE/MAX Grupo Vantagem" className="footer-logo" />
          </div>
          <p className="footer-desc">
            Compra, venda e arrendamento de imóveis em Vila Franca de Xira, Alverca e arredores.
          </p>
        </div>
        <div className="footer-links">
          <h4>Navegação</h4>
          <Link to="/">Início</Link>
          <Link to="/imoveis">Imóveis</Link>
          <Link to="/avaliacao-gratuita">Avaliação gratuita</Link>
          <Link to="/contacto">Contacto</Link>
          <Link to="/cartao">Cartão digital</Link>
        </div>
        <div className="footer-contact">
          <h4>Contacto direto</h4>
          <a href="tel:+351969692793">+351 969 692 793</a>
          <a href="mailto:marcopsneves@remax.pt">marcopsneves@remax.pt</a>
          <a href="https://wa.me/351969692793?text=Olá%20Marco,%20gostaria%20de%20mais%20informações." target="_blank" rel="noopener noreferrer" className="footer-whatsapp">
            <IconMensagem size={16} />
            WhatsApp
          </a>
        </div>
      </div>
      {mostrarFontePreferida && (
        <FontePreferidaGoogle
          variante="rodape"
          titulo="Veja primeiro as minhas análises de mercado no Google"
          texto="Adicione Marco Neves como fonte preferida e as minhas análises sobre casas, crédito e impostos passam a aparecer mais vezes nas suas pesquisas."
        />
      )}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Marco Neves · RE/MAX Grupo Vantagem. Todos os direitos reservados.</p>
        <p>Licença AMI: 7772</p>
      </div>
    </footer>
  );
}
