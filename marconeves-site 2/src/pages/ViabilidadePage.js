import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { IconMensagem, IconTelefone, IconSeta, IconCheck } from '../components/Icons';
import './ViabilidadePage.css';

// O pedido de viabilidade passou a ser feito no espaço de crédito habitação do Marco
// (Marco Neves · Habitação), onde o cliente acompanha depois todas as fases do processo.
const PEDIDO_URL = 'https://marconeves-hubfinal.vercel.app/habitacao.html?origem=site';

function marcarInicio() {
  if (window.gtag) window.gtag('event', 'inicio_viabilidade', { event_category: 'formulario', event_label: 'viabilidade_credito' });
  if (window.fbq) window.fbq('trackCustom', 'InicioViabilidade');
}

const PASSOS = [
  { n: '01', t: 'Preenche o formulário', d: 'Rendimento, entrada disponível e situação bancária atual. Menos de 3 minutos.' },
  { n: '02', t: 'Analiso a sua capacidade', d: 'Cruzo os seus dados com os critérios reais que os bancos usam hoje, não com médias genéricas.' },
  { n: '03', t: 'Resposta honesta em 24h', d: 'Digo-lhe o que pode pedir, o que falta preparar e que bancos fazem sentido para o seu perfil.' },
  { n: '04', t: 'Só depois procuramos casa', d: 'Sabendo o seu orçamento real, poupa tempo a ver imóveis fora do alcance.' },
];

export default function ViabilidadePage() {
  return (
    <div className="viabilidade-page">
      <Navbar />

      <header className="mn-hero">
        <div className="container">
          <span className="mn-eyebrow">Sem compromisso · 100% gratuito</span>
          <h1>Viabilidade de crédito à habitação</h1>
          <p className="mn-hero-lead">
            Antes de se apaixonar por uma casa, saiba exatamente quanto pode pedir emprestado.
            Análise honesta da sua capacidade financeira, sem letra pequena.
          </p>
        </div>
      </header>

      <div className="viabilidade-body">
        <div className="container viabilidade-grid">
          <div className="viabilidade-info">
            <h2>Como funciona</h2>
            <ol className="passos">
              {PASSOS.map(p => (
                <li className="passo" key={p.n}>
                  <span className="passo-num">{p.n}</span>
                  <div>
                    <h3>{p.t}</h3>
                    <p>{p.d}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="viabilidade-contacto-direto">
              <p>Prefere falar já?</p>
              <div className="vcd-botoes">
                <a
                  href="https://wa.me/351969692793?text=Olá%20Marco,%20gostaria%20de%20saber%20a%20minha%20viabilidade%20de%20crédito."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mn-btn mn-btn-secundario"
                >
                  <IconMensagem size={18} />
                  WhatsApp
                </a>
                <a href="tel:+351969692793" className="mn-btn mn-btn-secundario">
                  <IconTelefone size={18} />
                  +351 969 692 793
                </a>
              </div>
            </div>
          </div>

          <div className="viabilidade-form-col">
            <div className="viab-cta">
              <h2>Faça o pedido em 3 minutos</h2>
              <p className="viab-cta-sub">
                Rendimentos, poupanças e a casa que procura. Respondo com quanto pode pedir,
                com que prestação e o que falta preparar.
              </p>
              <ul className="viab-cta-lista">
                <li><IconCheck size={18} /> Sem documentos nesta fase</li>
                <li><IconCheck size={18} /> Gratuito e sem compromisso</li>
                <li><IconCheck size={18} /> Resposta em 24 horas</li>
              </ul>
              <a href={PEDIDO_URL} className="mn-btn mn-btn-primario viab-cta-btn" onClick={marcarInicio}>
                Fazer o pedido
                <IconSeta size={18} />
              </a>
              <p className="viab-cta-nota">
                O pedido abre no meu espaço de crédito habitação, Marco Neves · Habitação,
                onde depois acompanha cada passo até à escritura.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
