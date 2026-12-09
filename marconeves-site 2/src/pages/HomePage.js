import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LeadForm from '../components/LeadForm';
import { IMOVEIS } from './ImoveisPage';
import {
  IconCasa, IconChave, IconCalculadora, IconContrato, IconLocal, IconCama,
  IconBanho, IconArea, IconTelefone, IconEmail, IconMensagem, IconSeta,
  IconDescida, Estrelas,
} from '../components/Icons';
// HomePage.css fica importado porque outras páginas usam classes dele
// (.container, .section-label, .btn-primary…). A página inicial usa só Home.css.
import './HomePage.css';
import './Home.css';

// Perfil Google (nota e número de opiniões verificados em dez/2026)
const GOOGLE_PERFIL = 'https://maps.google.com/?cid=5227939923767109054';
const GOOGLE_NOTA = '5,0';
const GOOGLE_OPINIOES = 41;

const WHATSAPP = 'https://wa.me/351969692793?text=Olá%20Marco,%20vim%20do%20seu%20site%20e%20gostaria%20de%20mais%20informações.';

// A montra mostra sempre os 3 imóveis mais recentes da lista de ImoveisPage.js
// (o primeiro da lista é o mais recente). Já não há uma segunda lista para manter.
const IMOVEIS_DESTAQUE = IMOVEIS.slice(0, 3);

const SERVICOS = [
  {
    Icon: IconCasa,
    titulo: 'Venda de imóveis',
    desc: 'Estratégia de marketing profissional, fotografia, visitas e negociação para vender ao melhor preço.',
    link: { to: '/vender', texto: 'Ver o meu método' },
  },
  {
    Icon: IconChave,
    titulo: 'Compra de imóveis',
    desc: 'Acompanhamento completo na procura, análise e negociação do imóvel ideal para si.',
    link: { to: '/viabilidade-de-credito', texto: 'Pedir viabilidade financeira' },
  },
  {
    Icon: IconCalculadora,
    titulo: 'Avaliação gratuita',
    desc: 'Saiba o valor real do seu imóvel no mercado atual, sem compromisso e sem custos.',
    link: { to: '/avaliacao-gratuita', texto: 'Avaliar em 2 minutos' },
  },
  {
    Icon: IconContrato,
    titulo: 'Arrendamento',
    desc: 'Gestão e mediação de arrendamentos com segurança jurídica e máxima rentabilidade.',
    link: { to: '/contacto', texto: 'Falar comigo' },
  },
];

// Opiniões reais do perfil Google, transcritas sem alterações
const TESTEMUNHOS = [
  {
    nome: 'Anabela Veloso',
    texto: 'Profissional de Grande Categoria! O Marco foi profissional, cuidadoso e teve sempre os nossos interesses como prioridade. Recomendo a todos.',
  },
  {
    nome: 'Rita Graça',
    texto: 'Nos tempos incertos que vivemos nem acreditava que ia encontrar casa mas o Marco foi exímio ao ajudar-me a realizar o meu sonho. Recomendo mesmo muito a ajuda dele!',
  },
  {
    nome: 'Pedro dos Santos',
    texto: 'Excelente profissional e muito competente. O Marco de certeza que o poderá ajudar na procura ou venda do imóvel que pretende.',
  },
];

function SeloGoogle({ className = '' }) {
  return (
    <a href={GOOGLE_PERFIL} target="_blank" rel="noopener noreferrer" className={`hm-selo ${className}`}>
      <Estrelas size={14} />
      <span className="hm-selo-nota">{GOOGLE_NOTA}</span>
      <span className="hm-selo-sep" aria-hidden="true">·</span>
      <span>{GOOGLE_OPINIOES} opiniões no Google</span>
    </a>
  );
}

export default function HomePage() {
  return (
    <div className="home hm">
      <Navbar />

      {/* HERO */}
      <section className="hm-hero">
        <div className="hm-wrap hm-hero-grid">
          <div className="hm-hero-texto">
            <p className="hm-eyebrow">Marco Neves · Consultor RE/MAX Grupo Vantagem</p>
            <h1 className="hm-hero-titulo">Vender casa em Vila Franca de Xira e Alverca</h1>
            <p className="hm-hero-sub">
              Em 2 minutos recebe três valores para o seu imóvel — venda rápida, valor de mercado
              e potencial máximo — calculados com as escrituras reais da sua freguesia.
            </p>
            <div className="hm-hero-ctas">
              <Link to="/avaliacao-gratuita" className="hm-btn hm-btn-primario">
                Avaliar a minha casa em 2 minutos
              </Link>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="hm-btn hm-btn-secundario">
                <IconMensagem />
                Falar no WhatsApp
              </a>
            </div>
          </div>

          <figure className="hm-hero-foto">
            <img src="/marco-camisa.jpg" alt="Marco Neves, consultor imobiliário RE/MAX" />
            <figcaption>
              <SeloGoogle className="hm-selo-foto" />
            </figcaption>
          </figure>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section className="hm-seccao hm-servicos">
        <div className="hm-wrap hm-servicos-grid">
          <div className="hm-servicos-intro">
            <p className="hm-label">Serviços</p>
            <h2 className="hm-titulo">Do primeiro contacto à escritura</h2>
            <p className="hm-intro">
              Trabalho o concelho de Vila Franca de Xira — Alverca, Póvoa de Santa Iria, Alhandra
              e Vila Franca — com a estrutura da RE/MAX Grupo Vantagem.
            </p>
          </div>
          <div className="hm-servicos-lista">
            {SERVICOS.map(({ Icon, titulo, desc, link }) => (
              <div className="hm-servico" key={titulo}>
                <span className="hm-servico-icone"><Icon /></span>
                <h3>{titulo}</h3>
                <p>{desc}</p>
                <Link to={link.to} className="hm-link">
                  {link.texto}
                  <IconSeta size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMÓVEIS */}
      <section className="hm-seccao hm-imoveis">
        <div className="hm-wrap">
          <p className="hm-label">Portfólio</p>
          <h2 className="hm-titulo">Imóveis à venda</h2>

          <div className="hm-imoveis-grid">
            {IMOVEIS_DESTAQUE.map(im => (
              <Link to={`/imoveis/${im.slug}`} key={im.id} className="hm-imovel">
                <div className="hm-imovel-foto">
                  <img src={im.foto} alt={`${im.tipo} em ${im.zona}`} loading="lazy" />
                  <span className="hm-imovel-tipo">{im.tipo}</span>
                  {im.precoAnterior && (
                    <span className="hm-imovel-reducao"><IconDescida size={14} />Preço reduzido</span>
                  )}
                </div>
                <div className="hm-imovel-corpo">
                  <p className="hm-imovel-zona"><IconLocal size={16} />{im.freguesia}, {im.zona}</p>
                  <div className="hm-imovel-topo">
                    <h3>{im.tipo} em {im.zona}</h3>
                    <div className="hm-imovel-preco">
                      {im.precoAnterior && <span className="hm-imovel-preco-ant">{im.precoAnterior}</span>}
                      <span>{im.preco}</span>
                    </div>
                  </div>
                  {im.destaque && <p className="hm-imovel-destaque">{im.destaque}</p>}
                  <p className="hm-imovel-desc">{im.desc}</p>
                  <ul className="hm-imovel-specs">
                    <li><IconCama size={16} />{im.quartos}</li>
                    <li><IconBanho size={16} />{im.wc}</li>
                    <li><IconArea size={16} />{im.area}</li>
                    {im.energia && (
                      <li className="hm-energia">
                        <span className={`hm-energia-ponto energia-ponto-${im.energia.toLowerCase()}`} />
                        Energia {im.energia}
                      </li>
                    )}
                  </ul>
                  <span className="hm-imovel-cta">Ver ficha completa<IconSeta size={16} /></span>
                </div>
              </Link>
            ))}
          </div>

          <div className="hm-imoveis-rodape">
            <Link to="/imoveis" className="hm-btn hm-btn-secundario">Ver todos os imóveis</Link>
            <p className="hm-imoveis-credito">
              Vai comprar? Saiba primeiro quanto o banco lhe empresta.{' '}
              <Link to="/viabilidade-de-credito" className="hm-link">
                Pedir viabilidade financeira<IconSeta size={16} />
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section className="hm-seccao hm-sobre">
        <div className="hm-wrap hm-sobre-grid">
          <figure className="hm-sobre-foto">
            <img src="/marco-fato.jpg" alt="Marco Neves, consultor imobiliário" loading="lazy" />
          </figure>
          <div className="hm-sobre-texto">
            <p className="hm-label">Sobre mim</p>
            <h2 className="hm-titulo">Marco Neves</h2>
            <p className="hm-slogan">Confiança é o início… Resultados são o caminho</p>
            <p>
              Comecei no imobiliário em 2023 e trabalho com a RE/MAX Grupo Vantagem no concelho de
              Vila Franca de Xira. O meu trabalho assenta na confiança, no rigor e no acompanhamento
              personalizado de cada cliente.
            </p>
            <p>
              Seja para vender, comprar ou arrendar, estou disponível para guiar o processo do início
              ao fim, com transparência.
            </p>
            <dl className="hm-numeros">
              <div>
                <dt>Imóveis angariados e vendidos</dt>
                <dd>30</dd>
              </div>
              <div>
                <dt>No Google, com {GOOGLE_OPINIOES} opiniões</dt>
                <dd>{GOOGLE_NOTA}</dd>
              </div>
              <div>
                <dt>Para avaliar a sua casa online</dt>
                <dd>2 min</dd>
              </div>
            </dl>
            <div className="hm-contactos">
              <a href="tel:+351969692793"><IconTelefone />+351 969 692 793</a>
              <a href="mailto:marcopsneves@remax.pt"><IconEmail />marcopsneves@remax.pt</a>
            </div>
          </div>
        </div>
      </section>

      {/* FORMULÁRIO */}
      <section className="hm-seccao hm-form">
        <div className="hm-wrap">
          <LeadForm
            tipo="avaliacao"
            titulo="Peça a sua avaliação gratuita"
            subtitulo="Preencha o formulário e entro em contacto nas próximas 24 horas."
          />
        </div>
      </section>

      {/* TESTEMUNHOS */}
      <section className="hm-seccao hm-testemunhos">
        <div className="hm-wrap">
          <div className="hm-testemunhos-topo">
            <div>
              <p className="hm-label">Clientes</p>
              <h2 className="hm-titulo">O que dizem os clientes</h2>
            </div>
            <SeloGoogle />
          </div>
          <div className="hm-testemunhos-grid">
            {TESTEMUNHOS.map(t => (
              <figure className="hm-testemunho" key={t.nome}>
                <Estrelas size={14} />
                <blockquote>{t.texto}</blockquote>
                <figcaption>
                  <strong>{t.nome}</strong>
                  <span>Opinião no Google</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
