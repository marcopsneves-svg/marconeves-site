import React from 'react';
import { Link } from 'react-router-dom';
import { IconLocal, IconCama, IconBanho, IconArea, IconPiso, IconSeta, IconDescida } from './Icons';
import './CartaoImovel.css';

// Cartão de imóvel único, usado na página inicial, na lista de imóveis
// e em "Outros imóveis" nas fichas. Mudar aqui muda em todo o site.
export default function CartaoImovel({ im, mostrarPiso = false, mostrarRef = false, compacto = false }) {
  const energia = im.energia ? String(im.energia) : '';
  const classeEnergia = energia.toLowerCase().replace('+', '-plus').replace(/-$/, '-minus');
  return (
    <Link to={`/imoveis/${im.slug}`} className={`ci ${compacto ? 'ci-compacto' : ''}`}>
      <div className="ci-foto">
        <img src={im.foto} alt={`${im.tipo} em ${im.zona}`} loading="lazy" />
        <span className="ci-tipo">{im.tipo}</span>
        {im.precoAnterior && (
          <span className="ci-reducao"><IconDescida size={14} />Preço reduzido</span>
        )}
      </div>
      <div className="ci-corpo">
        <p className="ci-zona"><IconLocal size={16} />{im.freguesia}, {im.zona}</p>
        <div className="ci-topo">
          <h3>{im.tipo} em {im.zona}</h3>
          <div className="ci-preco">
            {im.precoAnterior && <span className="ci-preco-ant">{im.precoAnterior}</span>}
            <span>{im.preco}</span>
          </div>
        </div>
        {!compacto && im.destaque && <p className="ci-destaque">{im.destaque}</p>}
        {!compacto && im.desc && <p className="ci-desc">{im.desc}</p>}
        <ul className="ci-specs">
          {im.quartos != null && <li><IconCama size={16} />{im.quartos}</li>}
          {im.wc != null && <li><IconBanho size={16} />{im.wc}</li>}
          {im.area && <li><IconArea size={16} />{im.area}</li>}
          {mostrarPiso && im.piso && <li><IconPiso size={16} />{im.piso}</li>}
          {energia && (
            <li>
              <span className={`energia-ponto energia-ponto-${classeEnergia}`} />
              Energia {energia}
            </li>
          )}
        </ul>
        <div className="ci-rodape">
          <span className="ci-cta">Ver ficha completa<IconSeta size={16} /></span>
          {mostrarRef && im.ref && <span className="ci-ref">Ref. {im.ref}</span>}
        </div>
      </div>
    </Link>
  );
}
