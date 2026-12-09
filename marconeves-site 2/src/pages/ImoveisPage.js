import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CartaoImovel from '../components/CartaoImovel';
import { IconMensagem } from '../components/Icons';
import './ImoveisPage.css';

export const IMOVEIS = [
  {
    id: 9, slug: 't1-alverca-centro', tipo: 'T1', preco: '220 000 €',
    zona: 'Alverca do Ribatejo', freguesia: 'Centro',
    area: '55,8 m²', quartos: 1, wc: 1, piso: 'Rés-do-chão',
    destaque: 'Centro de Alverca · Pé-direito de 2,79 m · Para remodelar',
    desc: 'T1 para remodelar no núcleo antigo de Alverca, junto à Igreja Matriz. Pé-direito de 2,79 m e comboio para Lisboa a poucos minutos.',
    foto: '/imoveis/t1-alverca-centro/foto_sala1.jpg',
    ref: 'MN-ALV-001', energia: 'D',
  },
  {
    id: 8, slug: 't2-arcena', tipo: 'T2', preco: '305 000 €',
    zona: 'Alverca do Ribatejo', freguesia: 'Arcena',
    area: '80 m²', quartos: 2, wc: 1, piso: '1.º Andar',
    destaque: 'Garagem + arrecadação · Escritório montado · Cozinha e WC melhorados',
    desc: 'T2 remodelado em Arcena com garagem individual, arrecadação e um dos quartos pronto a usar como escritório.',
    foto: '/imoveis/t2-arcena/foto_sala1.jpg',
    ref: 'MN-ARC-001', energia: 'D',
  },
  {
    id: 7, slug: 't2-sobralinho', tipo: 'T2', preco: '299 000 €',
    zona: 'Vila Franca de Xira', freguesia: 'Sobralinho',
    area: '90 m²', quartos: 2, wc: 1, piso: '2.º Andar',
    destaque: 'A 50m da escola · Elevador · Estacionamento interior',
    desc: 'T2 de 2009 a 50 metros do Centro Social do Sobralinho. Elevador, estacionamento interior e varanda com vista aberta.',
    foto: '/imoveis/t2-sobralinho/foto_quarto2.jpg',
    ref: 'MN-SBL-001', energia: 'C',
  },
  {
    id: 6, slug: 't3-vila-franca-a1', tipo: 'T3', preco: '435 000 €',
    zona: 'Vila Franca de Xira', freguesia: 'Vila Franca de Xira',
    area: '120 m²', quartos: 3, wc: 2, piso: 'Andar Alto',
    destaque: 'Vista de rio · Box fechada · Acesso imediato à A1',
    desc: 'Apartamento T3 com vista de rio, escritório equipado e garagem box fechada. A poucos minutos da A1, rodeado de comércio e serviços.',
    foto: '/imoveis/t3-vila-franca-a1/foto_predio.jpg',
    ref: 'MN-VFX-002', energia: 'C',
  },
  {
    id: 5, slug: 't3-benavente-historica', tipo: 'T3', preco: '290 000 €', precoAnterior: '295 000 €',
    zona: 'Benavente', freguesia: 'Centro Histórico',
    area: '150 m² (97 m² licenciados)', quartos: 3, wc: 2, piso: 'Moradia 2 Pisos',
    destaque: 'Terraço · Sala com lareira · A10 a 6 min · Suite',
    desc: 'Moradia com carácter no centro histórico de Benavente, a menos de 400 m do Pelourinho. Terraço, sala com lareira e suite. Preço negociável.',
    foto: '/imoveis/t3-benavente-historica/fachada.jpg',
    ref: '121981481-15', energia: 'E',
  },
  {
    id: 1, slug: 't3-povos', tipo: 'T3', preco: '290 000 €',
    zona: 'Vila Franca de Xira', freguesia: 'Povos',
    area: '106 m²', quartos: 3, wc: 2, piso: '3.º Andar',
    destaque: 'Perto do Hospital · Acesso A1',
    desc: 'Apartamento luminoso com 3 quartos (1 suite), sala ampla e arrecadação. Elevador. Excelente localização.',
    foto: '/imoveis/t3-povos/foto-1.jpg',
    ref: '121981557-1', energia: 'D',
  },
  {
    id: 2, slug: 't4-malvarosa', tipo: 'T4', preco: '689 000 €', precoAnterior: '699 000 €',
    zona: 'Alverca do Ribatejo', freguesia: 'Malvarosa',
    area: '180 m²', quartos: 4, wc: 3, piso: '6.º Andar',
    destaque: 'Redução de preço · Garagem 4 carros',
    desc: 'T4 na praça principal da Malvarosa. Duas frentes, 180m² úteis e garagem para 4 carros.',
    foto: '/imoveis/t4-malvarosa/foto-1.jpg',
    ref: '121981260-247', energia: 'C',
  },
  {
    id: 3, slug: 't3-malvarosa-plaza', tipo: 'T3', preco: '545 000 €',
    zona: 'Alverca do Ribatejo', freguesia: 'Condomínio Plaza · Malvarosa',
    area: '169 m²', quartos: 3, wc: 3, piso: '3.º Andar',
    destaque: 'Condomínio fechado · Piscina · Jardim',
    desc: 'T3 no único condomínio fechado da Malvarosa com piscina, jardim e sala de festas.',
    foto: '/imoveis/t3-malvarosa-plaza/foto-1.jpg',
    ref: '121981260-238', energia: 'B',
  },
  {
    id: 4, slug: 't2-parque-nacoes', tipo: 'T2', preco: '685 000 €',
    zona: 'Lisboa', freguesia: 'Parque das Nações',
    area: '107 m²', quartos: 2, wc: 1, piso: '7.º Andar',
    destaque: 'Vista de rio · Parque das Nações',
    desc: 'T2 premium com vista de rio do 7.º andar. Cozinha equipada e estacionamento incluído.',
    foto: '/imoveis/t2-parque-nacoes/foto-1.jpg',
    ref: '121981260-236', energia: 'C',
  },
];

export default function ImoveisPage() {
  const [filtro, setFiltro] = useState('todos');

  const imovelFiltrado = IMOVEIS.filter(im =>
    filtro === 'todos' ? true : im.tipo === filtro
  );

  return (
    <div className="imoveis-page">
      <Navbar />

      <header className="mn-hero">
        <div className="container">
          <span className="mn-eyebrow">Portfólio</span>
          <h1>Imóveis à venda</h1>
          <p className="mn-hero-lead">Acompanho pessoalmente cada imóvel, do primeiro contacto à escritura.</p>
          <div className="mn-numeros">
            <div><strong>{IMOVEIS.length}</strong><span>Imóveis ativos</span></div>
            <div><strong>24h</strong><span>Resposta garantida</span></div>
            <div><strong>AMI 7772</strong><span>Licença RE/MAX</span></div>
          </div>
        </div>
      </header>

      <div className="imoveis-body">
        <div className="container">
          <div className="filtros" role="group" aria-label="Filtrar por tipologia">
            {['todos','T1','T2','T3','T4'].map(f => (
              <button key={f} type="button" className={`filtro-btn ${filtro===f?'ativo':''}`} aria-pressed={filtro===f} onClick={() => setFiltro(f)}>
                {f === 'todos' ? 'Todos' : f}
              </button>
            ))}
          </div>

          {imovelFiltrado.length > 0 ? (
            <div className="imoveis-grid">
              {imovelFiltrado.map(im => <CartaoImovel key={im.id} im={im} mostrarPiso mostrarRef />)}
            </div>
          ) : (
            <p className="imoveis-vazio">Neste momento não tenho imóveis {filtro} à venda. Fale comigo e procuro por si.</p>
          )}

          <div className="imoveis-nao-encontrou">
            <div>
              <h3>Não encontrou o que procura?</h3>
              <p>Diga-me o que procura e encontro o imóvel certo para si — tenho acesso a todo o portfólio RE/MAX.</p>
            </div>
            <a href="https://wa.me/351969692793?text=Olá%20Marco,%20estou%20à%20procura%20de%20um%20imóvel%20e%20não%20encontrei%20no%20seu%20site." target="_blank" rel="noopener noreferrer" className="mn-btn mn-btn-secundario">
              <IconMensagem />
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
