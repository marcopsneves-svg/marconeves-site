import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { IconMensagem, IconTelefone, IconCheck, IconSeta } from '../components/Icons';
import { ZONAS } from '../data/zonas';
import './ZonaPage.css';

function FormAvaliacao({ concelho }) {
  const [form, setForm] = useState({ nome: '', telefone: '', email: '', morada: '', tipo: 'Apartamento', mensagem: '' });
  const [enviado, setEnviado] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState('');
  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    if (!form.nome || !form.telefone) { setErro('Preencha o nome e o telefone.'); return; }
    setErro('');
    setEnviando(true);
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: form.nome,
          telefone: form.telefone,
          email: form.email,
          assunto: 'Avaliação Gratuita – ' + concelho,
          mensagem: form.morada + (form.mensagem ? ' | ' + form.mensagem : ''),
        }),
      });
    } catch (err) { console.warn(err); }
    setEnviando(false);
    setEnviado(true);
  };

  if (enviado) {
    return (
      <div className="zn-form zn-sucesso">
        <span className="zn-sucesso-icone"><IconCheck size={24} /></span>
        <h3>Pedido enviado</h3>
        <p>Vou contactá-lo em menos de 24 horas.</p>
      </div>
    );
  }

  return (
    <form className="zn-form" onSubmit={submit} noValidate>
      <h3>Quanto vale o seu imóvel em {concelho}?</h3>
      <p className="zn-form-sub">Avaliação gratuita, resposta em menos de 24 horas.</p>
      <div className="zn-grid2">
        <label>Nome *<input name="nome" placeholder="O seu nome" value={form.nome} onChange={handle} autoComplete="name" /></label>
        <label>Telefone *<input name="telefone" type="tel" placeholder="+351 9XX XXX XXX" value={form.telefone} onChange={handle} autoComplete="tel" /></label>
      </div>
      <label>Email<input name="email" type="email" placeholder="email@exemplo.com" value={form.email} onChange={handle} autoComplete="email" /></label>
      <label>Morada do imóvel<input name="morada" placeholder={`Rua, n.º, ${concelho}`} value={form.morada} onChange={handle} /></label>
      <label>Tipo de imóvel
        <select name="tipo" value={form.tipo} onChange={handle}>
          <option>Apartamento</option><option>Moradia</option><option>Terreno</option><option>Comercial</option>
        </select>
      </label>
      <label>Notas adicionais<textarea name="mensagem" rows={3} placeholder="Informação adicional" value={form.mensagem} onChange={handle} /></label>
      {erro && <p className="zn-erro" role="alert">{erro}</p>}
      <button type="submit" className="mn-btn mn-btn-primario" disabled={enviando}>
        {enviando ? 'A enviar…' : 'Pedir avaliação gratuita'}
      </button>
    </form>
  );
}

// Modelo único para as páginas de concelho
export default function ZonaPage({ zona }) {
  const z = ZONAS[zona];
  const servicos = [
    ['Avaliação gratuita do imóvel', `Análise comparativa com dados reais de transações recentes ${z.transacoes}`],
    ['Estratégia de venda personalizada', 'Fotografia profissional, marketing digital e exposição na rede RE/MAX'],
    ['Prospeção de compradores', `Base de dados ativa de compradores ${z.compradores}`],
    ['Apoio jurídico e documental', 'Acompanhamento completo desde a proposta até à escritura'],
    ['Simulação de financiamento', 'Parceria com GOLD by Maxfinance para as melhores condições de crédito'],
  ];
  const wa = `https://wa.me/351969692793?text=${encodeURIComponent(`Olá Marco, quero saber mais sobre imóveis em ${z.concelho}`)}`;

  return (
    <div className="zona-page">
      <Navbar />

      <header className="mn-hero">
        <div className="container">
          <span className="mn-eyebrow">Consultor imobiliário · RE/MAX · AMI 7772</span>
          <h1>Especialista em {z.concelho}</h1>
          <p className="mn-hero-lead">{z.lead}</p>
          <div className="zn-ctas">
            <Link to="/avaliacao-gratuita" className="mn-btn mn-btn-primario">Avaliar a minha casa em 2 minutos</Link>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="mn-btn mn-btn-secundario"><IconMensagem size={18} />WhatsApp</a>
            <a href="tel:+351969692793" className="mn-btn mn-btn-secundario"><IconTelefone size={18} />969 692 793</a>
          </div>
        </div>
      </header>

      <div className="container zn-layout">
        <article className="zn-artigo">
          <section>
            <span className="section-label">Mercado local 2026</span>
            <h2>Imobiliário em {z.concelho}</h2>
            {z.paragrafos.map((p, i) => <p key={i}>{p}</p>)}
            <dl className="zn-numeros">
              {z.numeros.map(([num, label]) => (
                <div key={label}><dd>{num}</dd><dt>{label}</dt></div>
              ))}
            </dl>
          </section>

          <section>
            <span className="section-label">Como posso ajudar</span>
            <h2>Serviços em {z.concelho}</h2>
            <ul className="zn-servicos">
              {servicos.map(([t, d]) => (
                <li key={t}>
                  <IconCheck size={16} />
                  <div><strong>{t}</strong><span>{d}</span></div>
                </li>
              ))}
            </ul>
            <Link to="/imoveis" className="mn-link">Ver os imóveis à venda<IconSeta size={16} /></Link>
          </section>
        </article>

        <aside className="zn-lateral">
          <FormAvaliacao concelho={z.concelho} />
        </aside>
      </div>

      <Footer />
    </div>
  );
}
