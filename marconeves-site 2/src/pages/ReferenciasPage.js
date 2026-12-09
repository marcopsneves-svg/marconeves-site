import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { IconMensagem, IconCheck, IconPresente, IconPessoas } from '../components/Icons';
import './ReferenciasPage.css';

const LEAD_EMAIL = 'marcopsneves@remax.pt';

export default function ReferenciasPage() {
  const [estado, setEstado] = useState('idle');
  const [form, setForm] = useState({
    nome_quem_indica: '',
    telefone_quem_indica: '',
    email_quem_indica: '',
    nome_contacto: '',
    telefone_contacto: '',
    zona_imovel: '',
    notas: '',
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEstado('loading');

    const dados = {
      ...form,
      tipo: 'Referência de Amigo',
      _subject: `[Marco Neves] Nova Referência de ${form.nome_quem_indica} → ${form.nome_contacto}`,
      _captcha: 'false',
      _template: 'table',
    };

    try {
      const r = await fetch(`https://formsubmit.co/ajax/${LEAD_EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(dados),
      });

      if (r.ok) {
        setEstado('sucesso');
        if (window.fbq) { window.fbq('track', 'Lead'); }
        if (window.dataLayer) { window.dataLayer.push({ event: 'referencia_enviada' }); }

        setTimeout(() => {
          const msg = encodeURIComponent(
            `Olá Marco! Tenho um amigo/a que pode precisar de ti para vender a casa.\n\n` +
            `O meu nome: ${form.nome_quem_indica}\n` +
            `Contacto do amigo/a: ${form.nome_contacto} · ${form.telefone_contacto}\n` +
            `Zona: ${form.zona_imovel || 'Não indicada'}`
          );
          window.open(`https://wa.me/351969692793?text=${msg}`, '_blank');
        }, 1500);
      } else {
        setEstado('erro');
      }
    } catch {
      setEstado('erro');
    }
  };

  const limpar = () => {
    setEstado('idle');
    setForm({ nome_quem_indica: '', telefone_quem_indica: '', email_quem_indica: '', nome_contacto: '', telefone_contacto: '', zona_imovel: '', notas: '' });
  };

  return (
    <div className="ref-page">
      <Navbar />

      <header className="mn-hero">
        <div className="container">
          <span className="mn-eyebrow">Programa de referências</span>
          <h1>Ajude um amigo e ganhe 300€ por isso</h1>
          <p className="mn-hero-lead">
            Conhece alguém que quer vender casa? Apresente-mo e, se fecharmos negócio, recebe um
            cartão de 300€ em compras de supermercado — como obrigado.
          </p>
        </div>
      </header>

      <section className="ref-como">
        <div className="container ref-como-grid">
          <div className="ref-como-texto">
            <span className="section-label">Como funciona</span>
            <h2>É simples como ajudar um amigo</h2>
            <p className="ref-intro">
              Sabe quando um amigo está a pensar vender a casa e não sabe bem por onde começar?
              É exatamente aí que entra. Apresenta-mo, eu trato de tudo — e quando a escritura
              estiver feita, agradeço-lhe com 300€ em compras.
            </p>

            <ol className="ref-passos">
              <li>
                <span className="rp-num">01</span>
                <div>
                  <h3>Partilha o contacto</h3>
                  <p>Preenche o formulário com o nome e o telefone do seu amigo. Demora 2 minutos.</p>
                </div>
              </li>
              <li>
                <span className="rp-num">02</span>
                <div>
                  <h3>Eu contacto e trato de tudo</h3>
                  <p>Entro em contacto, faço a avaliação gratuita e acompanho todo o processo de venda.</p>
                </div>
              </li>
              <li>
                <span className="rp-num">03</span>
                <div>
                  <h3>Casa vendida, 300€ para si</h3>
                  <p>Quando a escritura for feita, recebe um cartão de 300€ em compras de supermercado.</p>
                </div>
              </li>
            </ol>

            <div className="ref-destaque">
              <span className="ref-icone"><IconPessoas /></span>
              <div>
                <h4>Porque confio em quem me recomenda</h4>
                <p>
                  Não há nada mais valioso do que a confiança. Quando diz a um amigo "fala com o Marco",
                  está a dar-lhe a garantia de que vai ser bem tratado — e isso vale muito para mim.
                </p>
              </div>
            </div>
          </div>

          <div className="ref-form-col">
            <div className="ref-form-card">
              {estado === 'sucesso' ? (
                <div className="ref-sucesso">
                  <span className="rs-icon"><IconCheck size={24} /></span>
                  <h3>Referência enviada</h3>
                  <p>Recebi a informação e vou entrar em contacto brevemente. Obrigado por confiar no meu trabalho.</p>
                  <a
                    href={`https://wa.me/351969692793?text=${encodeURIComponent('Olá Marco! Enviei uma referência pelo site.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mn-btn mn-btn-primario"
                  >
                    <IconMensagem size={18} />
                    Confirmar no WhatsApp
                  </a>
                  <button type="button" className="rs-reset" onClick={limpar}>Enviar outra referência</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="ref-form">
                  <div>
                    <h3>Partilhe o contacto</h3>
                    <p className="ref-form-sub">Preencha os campos abaixo e eu trato do resto.</p>
                  </div>

                  <fieldset>
                    <legend>Os seus dados</legend>
                    <div className="rf-row">
                      <label>O seu nome *
                        <input type="text" name="nome_quem_indica" value={form.nome_quem_indica} onChange={handleChange} placeholder="O seu nome completo" required />
                      </label>
                      <label>O seu telefone *
                        <input type="tel" name="telefone_quem_indica" value={form.telefone_quem_indica} onChange={handleChange} placeholder="+351 9XX XXX XXX" required />
                      </label>
                    </div>
                    <label>O seu email
                      <input type="email" name="email_quem_indica" value={form.email_quem_indica} onChange={handleChange} placeholder="Para lhe confirmar quando o negócio fechar" />
                    </label>
                  </fieldset>

                  <fieldset>
                    <legend>Dados do seu amigo</legend>
                    <div className="rf-row">
                      <label>Nome do amigo *
                        <input type="text" name="nome_contacto" value={form.nome_contacto} onChange={handleChange} placeholder="Nome do seu amigo" required />
                      </label>
                      <label>Telefone do amigo *
                        <input type="tel" name="telefone_contacto" value={form.telefone_contacto} onChange={handleChange} placeholder="+351 9XX XXX XXX" required />
                      </label>
                    </div>
                    <label>Zona do imóvel
                      <input type="text" name="zona_imovel" value={form.zona_imovel} onChange={handleChange} placeholder="Ex.: Alverca, Vila Franca de Xira" />
                    </label>
                    <label>Notas adicionais (opcional)
                      <textarea name="notas" value={form.notas} onChange={handleChange} placeholder="Alguma informação que queira partilhar" rows={3} />
                    </label>
                  </fieldset>

                  <button type="submit" className="mn-btn mn-btn-primario rf-btn" disabled={estado === 'loading'}>
                    {estado === 'loading' ? 'A enviar…' : 'Enviar referência'}
                  </button>

                  {estado === 'erro' && (
                    <p className="rf-erro">Erro ao enviar. Ligue para <a href="tel:+351969692793">+351 969 692 793</a>.</p>
                  )}

                  <p className="rf-disclaimer">
                    Os dados são confidenciais e usados apenas para este programa. O seu amigo será
                    contactado com respeito e sem pressão.
                  </p>
                </form>
              )}
            </div>

            <div className="ref-wa-alt">
              <span>Prefere enviar pelo WhatsApp?</span>
              <a
                href="https://wa.me/351969692793?text=Olá%20Marco!%20Tenho%20um%20amigo%20que%20quer%20vender%20casa%20e%20quero%20fazer%20uma%20referência."
                target="_blank"
                rel="noopener noreferrer"
                className="mn-link"
              >
                <IconMensagem size={16} />
                Enviar referência pelo WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="ref-banner">
        <div className="container">
          <div className="ref-banner-inner">
            <div className="ref-banner-premio">
              <span className="ref-icone"><IconPresente /></span>
              <div>
                <strong>300€</strong>
                <span>em cartão de supermercado</span>
              </div>
            </div>
            <div className="ref-banner-texto">
              <h3>Por cada amigo que vende a casa comigo</h3>
              <p>
                Só precisa de partilhar um contacto. Eu trato de tudo com o mesmo profissionalismo e
                cuidado de sempre — e no final é recompensado pela sua confiança.
              </p>
            </div>
            <a
              href="https://wa.me/351969692793?text=Olá%20Marco!%20Quero%20saber%20mais%20sobre%20o%20programa%20de%20referências."
              target="_blank"
              rel="noopener noreferrer"
              className="mn-btn mn-btn-secundario"
            >
              Saber mais
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
