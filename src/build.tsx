import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import fs from "node:fs";
import path from "node:path";
import { SITE, EMAIL, CNPJ, RAZAO, FANTASIA, DESDE, CIDADE, UF, LOJAS, LINHAS, GUIAS, FAQ_GERAL, MARCAS, MARCAS_FACHADA, mapsUrl, avaliacoesUrl, avaliacoesTxt, type Loja, type Linha, type Guia } from "./data";
import type { Secao } from "./linhas";
import { Icon } from "./icons";

const OUT = process.argv[2] || "site";
const PREVIEW = process.env.PREVIEW === "1"; // links com index.html para a prévia
const HOJE = "2026-11-19";

// ---------- helpers ----------
type Ctx = { depth: number };
const rel = (c: Ctx, p: string) => {
  const up = "../".repeat(c.depth);
  if (p === "") return (up || "./") + (PREVIEW ? "index.html" : "");
  return up + p + (PREVIEW && p.endsWith("/") ? "index.html" : "");
};
const zapL = (l: Loja, msg: string) => `https://wa.me/${l.zap}?text=${encodeURIComponent(msg)}`;
const lojaById = (id: string) => LOJAS.find((l) => l.id === id)!;
const ondeTxt = (x: Linha) => (x.esp ? `Nas duas lojas · especialidade da Loja ${x.esp}` : "Nas duas lojas");
const horasTxt = (l: Loja) => l.horas.map((h) => `${h.dias}: ${h.abre.replace(":00", "h")} às ${h.fecha.replace(":00", "h")}`).join(" · ");

function lojaSchema(l: Loja) {
  return {
    "@type": ["HardwareStore", "Store"],
    "@id": `${SITE}/${l.slug}/#loja`,
    name: l.nome,
    alternateName: l.id === "1" ? ["Casa Forte - Iluminação, Elétrica, Hidráulica e Ferramentas", "Casa Forte Telêmaco Borba"] : ["Casa Forte 2 Rod do Papel", "Casa Forte Rodovia do Papel"],
    description: l.resumo,
    url: `${SITE}/${l.slug}/`,
    image: `${SITE}/assets/og.png`,
    logo: `${SITE}/apple-touch-icon.png`,
    telephone: l.telE164,
    sameAs: [l.id === "1" ? "https://maps.google.com/?cid=2605431346776234760" : "https://maps.google.com/?cid=6031565388885559672", "https://www.instagram.com/casaforte.tb/"],
    email: EMAIL,
    address: { "@type": "PostalAddress", streetAddress: l.rua, addressLocality: CIDADE, addressRegion: UF, postalCode: l.cep, addressCountry: "BR" },
    geo: { "@type": "GeoCoordinates", latitude: l.lat, longitude: l.lng },
    hasMap: mapsUrl(l),
    openingHoursSpecification: l.horas.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.schemaDias, opens: h.abre, closes: h.fecha })),
    areaServed: [{ "@type": "City", name: "Telêmaco Borba" }, { "@type": "AdministrativeArea", name: "Campos Gerais, Paraná" }],
    knowsAbout: l.destaques,
    priceRange: "$$",
    currenciesAccepted: "BRL",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Linhas de produtos da ${l.nome}`,
      itemListElement: LINHAS.filter((x) => x.lojas.includes(l.id)).map((x) => ({
        "@type": "OfferCatalog",
        name: x.curto,
        url: `${SITE}/linhas/${x.slug}/`,
        itemListElement: x.secoes.flatMap((s) => s.itens || []).slice(0, 12).map((it) => ({ "@type": "Offer", itemOffered: { "@type": "Product", name: it } })),
      })),
    },
    parentOrganization: { "@id": `${SITE}/#org` },
  };
}
const orgSchema = {
  "@type": "Organization",
  "@id": `${SITE}/#org`,
  name: "Casa Forte",
  legalName: RAZAO,
  alternateName: [FANTASIA, "Casa Forte Materiais Elétricos", "Casa Forte Telêmaco Borba"],
  slogan: "Na Casa Forte Tem",
  url: `${SITE}/`,
  logo: `${SITE}/apple-touch-icon.png`,
  email: EMAIL,
  foundingDate: DESDE,
  taxID: CNPJ,
  description: "Casa Forte: loja especializada em material elétrico em Telêmaco Borba – PR, com duas lojas. Loja 1: elétrica predial, cabos, iluminação e LED, padrão Copel, painéis de automação, ferramentas, EPIs, marcenaria, hidráulica e miudezas. Loja 2: material elétrico industrial, ferramentas industriais e soluções para a indústria. Parceira B2B de empresas.",
  contactPoint: LOJAS.map((l) => ({ "@type": "ContactPoint", telephone: l.telE164, contactType: "sales", name: `${l.nome} (telefone e WhatsApp)`, availableLanguage: "Portuguese", areaServed: "BR" })),
  areaServed: ["Telêmaco Borba", "Imbaú", "Reserva", "Ortigueira", "Tibagi", "Curiúva", "Ventania", "Campos Gerais"].map((n) => ({ "@type": "Place", name: n })),
  knowsAbout: ["Material elétrico", "Fios e cabos elétricos", "Disjuntores, DR e DPS", "Tomadas e interruptores", "Eletrodutos e conduítes", "Iluminação LED", "Padrão Copel", "Painéis de automação", "Material elétrico industrial", "Ferramentas", "EPI", "Hidráulica", "Parafusos e fixação", "Marcenaria", "Fornecimento para órgãos públicos (cadastro SICAF)"],
  department: LOJAS.map((l) => ({ "@id": `${SITE}/${l.slug}/#loja` })),
  sameAs: ["https://www.instagram.com/casaforte.tb/", "https://maps.google.com/?cid=2605431346776234760", "https://maps.google.com/?cid=6031565388885559672", "https://marceneiro.casafortetem.com.br/"],
};
const faqSchema = (f: { q: string; a: string }[]) => ({ "@type": "FAQPage", mainEntity: f.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })) });
const crumbs = (items: [string, string][]) => ({ "@type": "BreadcrumbList", itemListElement: items.map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: SITE + u })) });

// ---------- layout ----------
function Page(props: { c: Ctx; title: string; desc: string; canon: string; schema: object[]; children: React.ReactNode; body?: string; noindex?: boolean }) {
  const { c } = props;
  const ld = { "@context": "https://schema.org", "@graph": props.schema };
  return (
    <html lang="pt-BR">
      <head>
        <meta charSet="utf-8" />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.className+=' js'" }} />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <title>{props.title}</title>
        <meta name="description" content={props.desc} />
        <meta name="robots" content={props.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1"} />
        <link rel="canonical" href={SITE + props.canon} />
        <meta name="theme-color" content={props.body === "tema-l2" ? "#0F2557" : "#FEC303"} />
        <meta name="geo.region" content="BR-PR" />
        <meta name="geo.placename" content="Telêmaco Borba" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:site_name" content="Casa Forte" />
        <meta property="og:title" content={props.title} />
        <meta property="og:description" content={props.desc} />
        <meta property="og:url" content={SITE + props.canon} />
        <meta property="og:image" content={`${SITE}/assets/og.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="icon" type="image/png" href={rel(c, "favicon.png")} />
        <link rel="apple-touch-icon" href={rel(c, "apple-touch-icon.png")} />
        <link rel="preload" href={rel(c, "assets/anton.woff")} as="font" type="font/woff" crossOrigin="" />
        <link rel="stylesheet" href={rel(c, "assets/style.css")} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </head>
      <body className={props.body}>
        <a className="pular" href="#conteudo">Pular para o conteúdo</a>
        <Nav c={c} />
        <main id="conteudo">{props.children}</main>
        <Rodape c={c} />
        <button type="button" className="zap-fab" data-zap-abrir aria-label="Falar no WhatsApp" aria-controls="zapmenu" aria-expanded="false">
          <Icon n="zap" s={28} />
        </button>
        <ZapMenu />
        <script src={rel(c, "assets/app.js")} defer />
      </body>
    </html>
  );
}

function Logo({ claro }: { claro?: boolean }) {
  return (
    <span className="logo">
      <img src={claro ? "LOGO_AMARELO" : "LOGO_INK"} alt="" width="34" height="32" />
      <b>CASA FORTE</b>
    </span>
  );
}

function Nav({ c }: { c: Ctx }) {
  return (
    <header className="nav" data-nav>
      <div className="nav-in">
        <a href={rel(c, "")} className="nav-mk" aria-label="Casa Forte, página inicial">
          <Logo claro />
        </a>
        <div className="nav-lojas">
          <a className="nl nl1" href={rel(c, "loja-1/")}>Loja 1</a>
          <a className="nl nl2" href={rel(c, "loja-2/")}>Loja 2</a>
        </div>
        <nav aria-label="Principal" className="nav-links">
          <a href={rel(c, "") + "#linhas"}>Linhas</a>
          <a href={rel(c, "empresas/")}>Empresas</a>
          <a href={rel(c, "orgaos-publicos/")}>Órgãos públicos</a>
          <a href={rel(c, "guias/")}>Guias</a>
          <a href={rel(c, "perguntas-frequentes/")}>Dúvidas</a>
        </nav>
        <button type="button" className="nav-cta" data-zap-abrir aria-controls="zapmenu" aria-expanded="false">
          <Icon n="zap" s={18} /> <span>WhatsApp</span>
        </button>
      </div>
    </header>
  );
}

function ZapMenu() {
  return (
    <div className="zapmenu" id="zapmenu" role="dialog" aria-label="Escolha a loja para falar no WhatsApp" hidden>
      <div className="zm-card">
        <div className="zm-top">
          <strong>Falar no WhatsApp</strong>
          <button type="button" className="zm-x" data-zap-fechar aria-label="Fechar">
            ×
          </button>
        </div>
        <p>Cada loja tem o seu WhatsApp. Escolha uma:</p>
        {LOJAS.map((l) => (
          <a key={l.id} className={`zm-loja zl${l.id}`} href={zapL(l, "Olá! Vim pelo site da Casa Forte.")} target="_blank" rel="noopener">
            <span className="zm-num">{l.id}</span>
            <span>
              <b>{l.nome}</b>
              <small>
                {l.tel} · {l.id === "1" ? "elétrica completa, obra e casa" : "indústria e empresas"}
              </small>
            </span>
            <Icon n="zap" s={22} />
          </a>
        ))}
      </div>
    </div>
  );
}

function ZapBtns({ ids, msg, cls }: { ids: string[]; msg: string; cls?: string }) {
  return (
    <>
      {ids.map((id) => {
        const l = lojaById(id);
        return (
          <a key={id} className={`btn ${cls || "btn-ink"} ${id === "2" ? "btn-l2" : ""}`} href={zapL(l, msg)} target="_blank" rel="noopener">
            <Icon n="zap" s={18} /> WhatsApp Loja {id}
          </a>
        );
      })}
    </>
  );
}

function Rodape({ c }: { c: Ctx }) {
  return (
    <footer className="rodape">
      <div className="wrap">
        <div className="rod-top">
          <div>
            <Logo claro />
            <p className="rod-slogan">Na Casa Forte tem.</p>
            <p>Material elétrico em Telêmaco Borba – PR desde {DESDE}. Duas lojas, uma marca.</p>
          </div>
          {LOJAS.map((l) => (
            <address key={l.id}>
              <strong>{l.nome}</strong>
              <br />
              {l.rua}, {l.bairro}
              <br />
              {CIDADE} – {UF}, CEP {l.cep}
              <br />
              <a href={`tel:${l.telE164}`}>{l.tel}</a>
              <br />
              <small>{horasTxt(l)}</small>
            </address>
          ))}
        </div>
        <nav className="rod-links" aria-label="Linhas de produtos">
          {LINHAS.map((x) => (
            <a key={x.slug} href={rel(c, `linhas/${x.slug}/`)}>
              {x.curto}
            </a>
          ))}
          <a href={rel(c, "empresas/")}>Para empresas</a>
          <a href={rel(c, "orgaos-publicos/")}>Para órgãos públicos (SICAF)</a>
          {GUIAS.map((g) => (
            <a key={g.slug} href={rel(c, `guias/${g.slug}/`)}>
              {g.curto}
            </a>
          ))}
          <a href="https://marceneiro.casafortetem.com.br/">Catálogo do Marceneiro</a>
        </nav>
        <p className="rod-fim">
          Casa Forte · {RAZAO} · CNPJ {CNPJ} · <a href={rel(c, "orgaos-publicos/")}>Fornecedor cadastrado no SICAF</a> · <a href={`mailto:${EMAIL}`}>{EMAIL}</a> · WhatsApp {LOJAS.map((l, i) => (
            <React.Fragment key={l.id}>
              {i > 0 && " · "}
              <a href={zapL(l, "Olá! Vim pelo site da Casa Forte.")}>
                Loja {l.id} {l.tel}
              </a>
            </React.Fragment>
          ))}
        </p>
      </div>
    </footer>
  );
}

function LojaChip({ id, c }: { id: string; c: Ctx }) {
  const l = lojaById(id);
  return (
    <a className={`chip chip-l${id}`} href={rel(c, `${l.slug}/`)}>
      <Icon n="pin" s={16} /> {l.apelido}
    </a>
  );
}

function LojaCard({ l, c, grande }: { l: Loja; c: Ctx; grande?: boolean }) {
  return (
    <article className={`loja-card l${l.id}`} data-in data-tilt>
      <div className="lc-top">
        <span className="lc-num">{l.id}</span>
        <div>
          <h3>{l.nome}</h3>
          <p className="lc-foco">{l.foco}</p>
          <p className="lc-aval">
            <a href={avaliacoesUrl(l)} target="_blank" rel="noopener">
              <span aria-hidden="true">★★★★★</span> <b>{l.avaliacoes.nota}</b> no Google · {l.avaliacoes.total} avaliações
            </a>
          </p>
        </div>
      </div>
      <p className="lc-status" data-status={JSON.stringify(l.horas.map((h) => [h.schemaDias.length > 1 ? "1-5" : "6", h.abre, h.fecha]))} />
      {grande && <p className="lc-resumo">{l.resumo}</p>}
      <ul className="lc-dados">
        <li>
          <Icon n="pin" s={20} />
          <span>
            {l.rua} – {l.bairro}, {CIDADE} – {UF}
          </span>
        </li>
        {l.horas.map((h) => (
          <li key={h.dias}>
            <Icon n="relogio" s={20} />
            <span>
              {h.dias}: <b>{h.abre.replace(":00", "h")} às {h.fecha.replace(":00", "h")}</b>
            </span>
          </li>
        ))}
        <li>
          <Icon n="fone" s={20} />
          <span>
            <a href={`tel:${l.telE164}`}>{l.tel}</a> · telefone e WhatsApp
          </span>
        </li>
      </ul>
      <ul className="lc-tags">
        {(grande ? l.destaques : l.destaques.slice(0, 6)).map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
      <div className="lc-btns">
        <a className="btn btn-zap" href={zapL(l, "Olá! Vim pelo site da Casa Forte.")} target="_blank" rel="noopener">
          <Icon n="zap" s={18} /> WhatsApp
        </a>
        <a className="btn btn-line" href={mapsUrl(l)} target="_blank" rel="noopener">
          Como chegar
        </a>
        <a className="btn btn-line" href={`tel:${l.telE164}`}>
          Ligar
        </a>
        {!grande && (
          <a className="btn btn-line" href={rel(c, `${l.slug}/`)}>
            Ver a loja
          </a>
        )}
      </div>
    </article>
  );
}

function Mapa() {
  // Posições reais relativas (Loja 2 fica ~400 m a oeste e ~225 m ao norte da Loja 1)
  return (
    <figure className="mapa" data-scroll aria-label="Mapa ilustrativo com a posição das duas lojas">
      <svg viewBox="0 0 600 380" role="img" aria-hidden="true">
        <defs>
          <pattern id="gr" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M30 0H0V30" fill="none" stroke="currentColor" strokeOpacity=".08" />
          </pattern>
        </defs>
        <rect width="600" height="380" fill="url(#gr)" />
        <path className="m-rua" d="M-10 120 C 120 110, 200 150, 330 140 S 520 120, 610 150" />
        <path className="m-rua fina" d="M-10 300 C 150 290, 300 260, 610 280" />
        <path className="m-rua fina" d="M250 -10 C 240 120, 270 260, 230 390" />
        <path className="m-rua fina" d="M470 -10 C 460 140, 500 260, 480 390" />
        <path className="m-rota" pathLength={1} d="M150 132 C 220 150, 300 200, 360 238 S 430 268, 455 268" />
        <g className="m-pin p2" transform="translate(150 132)">
          <circle r="34" className="m-pulso" />
          <circle r="16" />
          <text y="6">2</text>
        </g>
        <g className="m-pin p1" transform="translate(455 268)">
          <circle r="34" className="m-pulso" />
          <circle r="16" />
          <text y="6">1</text>
        </g>
        <text className="m-lbl" x="150" y="88">
          Loja 2 · Rodovia do Papel, 445
        </text>
        <text className="m-lbl fim" x="585" y="330">
          Loja 1 · Av. Floriano Peixoto, 279
        </text>
      </svg>
      <figcaption>Ilustração fora de escala. As lojas ficam a cerca de 500 m uma da outra, em linha reta.</figcaption>
    </figure>
  );
}

function Secoes({ s }: { s: Secao[] }) {
  return (
    <>
      {s.map((x) => (
        <section key={x.h} className="secao">
          <h2 data-in>{x.h}</h2>
          {x.p && <p data-in>{x.p}</p>}
          {x.itens && (
            <ul className="itens">
              {x.itens.map((it, i) => (
                <li key={it} data-in style={{ ["--d" as any]: i }}>
                  {it}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </>
  );
}

function GuiaLinks({ slugs, c }: { slugs?: string[]; c: Ctx }) {
  if (!slugs || !slugs.length) return null;
  return (
    <div className="guia-links" data-in>
      <strong>
        <Icon n="livro" s={22} /> Guias relacionados
      </strong>
      {slugs.map((s) => {
        const g = GUIAS.find((x) => x.slug === s)!;
        return (
          <a key={s} href={rel(c, `guias/${s}/`)}>
            {g.h1} <Icon n="seta" s={16} />
          </a>
        );
      })}
    </div>
  );
}

function Marcas({ titulo = true }: { titulo?: boolean }) {
  return (
    <section className="marcas" aria-labelledby="marcas-t">
      <div className="wrap">
        <div className="marcas-head" data-in>
          <p className="kicker claro">Marcas que trabalhamos</p>
          <h2 id="marcas-t">{titulo ? "As grandes marcas estão aqui" : "As marcas da Loja 2"}</h2>
          <p>
            As principais marcas do mercado em elétrica, iluminação, ferramentas e hidráulica. As placas com <span className="fach-ico">★</span> estão na fachada da Loja 2. Se a marca que você procura não estiver na prateleira, a gente encomenda.
          </p>
        </div>
        <div className="marcas-grid">
          {MARCAS.map((g) => (
            <div key={g.grupo} className="marcas-grupo">
              <h3 data-in>{g.grupo}</h3>
              <ul className="placas">
                {g.nomes.map((n, i) => (
                  <li key={n} data-in style={{ ["--d" as any]: i }} className={MARCAS_FACHADA.includes(n) ? "fach" : undefined}>
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="lc-btns">
          <button type="button" className="btn btn-amarelo" data-zap-abrir aria-controls="zapmenu">
            <Icon n="zap" s={18} /> Perguntar por uma marca
          </button>
        </div>
      </div>
    </section>
  );
}

function MarcasLinha({ slug }: { slug: string }) {
  const gs = MARCAS.filter((g) => g.linhas.includes(slug));
  if (!gs.length) return null;
  return (
    <section className="secao">
      <h2 data-in>Marcas</h2>
      <p data-in>Trabalhamos com as principais marcas do mercado. O que não estiver na prateleira, a gente encomenda.</p>
      {gs.map((g) => (
        <div key={g.grupo} className="ml-grupo" data-in>
          <strong>{g.grupo}:</strong>
          <ul>
            {g.nomes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

function Faq({ itens }: { itens: { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {itens.map((f, i) => (
        <details key={i} data-in>
          <summary>
            <h3>{f.q}</h3>
            <span className="faq-mais" aria-hidden="true" />
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

// ---------- página inicial ----------
const ICONES_HERO = ["cabo", "lampada", "chave", "capacete", "painel", "torneira", "caixa", "parafuso"];

function Home({ c }: { c: Ctx }) {
  const busca = {
    linhas: LINHAS.map((l) => ({ u: rel(c, `linhas/${l.slug}/`), n: l.curto, l: l.lojas, e: l.esp || "", k: [l.curto, ...l.chaves, ...l.secoes.flatMap((s) => s.itens || []), ...MARCAS.filter((g) => g.linhas.includes(l.slug)).flatMap((g) => g.nomes)] })),
    lojas: LOJAS.map((l) => ({ u: rel(c, `${l.slug}/`), n: l.nome, k: [l.nome, l.apelido, l.rua, `loja ${l.id}`] })),
    zaps: LOJAS.map((l) => ({ id: l.id, u: `https://wa.me/${l.zap}?text=`, t: l.tel })),
  };
  return (
    <>
      <section className="hero" data-scroll>
        <div className="hero-sticky">
          <svg className="hero-mk" viewBox="0 0 100 95" aria-hidden="true">
            <path pathLength={1} d="M4 4H96V91H4Z M16 83V42L43 15L70 42V56H38 M70 56H82V83" />
          </svg>
          <div className="hero-ico" aria-hidden="true">
            {ICONES_HERO.map((n, i) => (
              <span key={n} className={`hi hi${i}`} style={{ ["--i" as any]: i }}>
                <Icon n={n} s={44} />
              </span>
            ))}
          </div>
          <div className="hero-txt wrap">
            <p className="kicker" data-rise>
              Telêmaco Borba · Paraná · desde {DESDE}
            </p>
            <h1>
              <span className="h1-pre" data-rise>
                Material elétrico em Telêmaco Borba?
              </span>
              <span className="h1-big">
                <span data-rise>Na</span> <span data-rise>Casa</span> <span data-rise>Forte</span> <span className="h1-tem" data-rise>tem.</span>
              </span>
            </h1>
            <p className="hero-sub" data-rise>
              A loja de elétrica mais completa da cidade, em <b>duas lojas</b>: a <a href={rel(c, "loja-1/")}>Loja 1</a> para obra, casa e comércio, e a <a href={rel(c, "loja-2/")}>Loja 2</a> para a indústria.
            </p>
            <form className="busca" role="search" data-busca data-rise onSubmit={undefined} action={rel(c, "perguntas-frequentes/")}>
              <label htmlFor="q" className="sr">
                O que você precisa?
              </label>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
              <input id="q" name="q" type="search" autoComplete="off" placeholder="O que você precisa? Ex.: cabo PP, padrão Copel, LED…" />
              <div className="busca-res" data-res hidden />
            </form>
            <script type="application/json" id="busca-dados" dangerouslySetInnerHTML={{ __html: JSON.stringify(busca) }} />
            <div className="hero-chips" data-rise>
              <LojaChip id="1" c={c} />
              <LojaChip id="2" c={c} />
            </div>
          </div>
          <div className="hero-circulo" aria-hidden="true" />
        </div>
      </section>

      <div className="marquee" data-marquee aria-hidden="true">
        <div className="mq-trilho">
          {[0, 1].map((k) => (
            <span key={k}>
              {["Cabos elétricos", "Padrão Copel", "LED", "Painéis de automação", "Ferramentas", "EPIs", "Hidráulica", "Marcenaria", "Elétrica industrial", "Miudezas"].map((t) => (
                <React.Fragment key={t}>
                  {t} <i>✦</i>{" "}
                </React.Fragment>
              ))}
            </span>
          ))}
        </div>
      </div>

      <section className="split" data-scroll id="lojas">
        <div className="split-sticky">
          <div className="wrap split-head">
            <p className="kicker claro">Uma marca. Duas lojas.</p>
            <h2>Um cabo só. Dois caminhos.</h2>
            <p>Siga o cabo: de um lado a elétrica de todo dia, do outro a indústria. As duas pertinho, em Telêmaco Borba.</p>
          </div>
          <svg className="split-svg" viewBox="0 0 1000 420" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <path className="cabo-base" d="M500 0 V150 C500 230 230 210 210 330 V420 M500 150 C500 230 770 210 790 330 V420" />
            <path className="cabo c0" pathLength={1} d="M500 0 V150" />
            <path className="cabo c1" pathLength={1} d="M500 150 C500 230 230 210 210 330 V420" />
            <path className="cabo c2" pathLength={1} d="M500 150 C500 230 770 210 790 330 V420" />
            <circle className="faisca" cx="500" cy="150" r="10" />
          </svg>
          <div className="split-cards wrap">
            {LOJAS.map((l) => (
              <a key={l.id} href={rel(c, `${l.slug}/`)} className={`split-card s${l.id}`}>
                <span className="sc-num">Loja {l.id}</span>
                <strong>{l.id === "1" ? "Elétrica predial" : "Industrial e ferramentas"}</strong>
                <span>{l.id === "1" ? "Especialista em predial: obra · casa · comércio · hidráulica" : "Indústria · ferramentas das grandes marcas · empresas"}</span>
                <em>
                  {l.rua} <Icon n="seta" s={18} />
                </em>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="lojas-sec">
        <div className="wrap">
          <div className="sec-head" data-in>
            <p className="kicker">Endereços e horários</p>
            <h2>Escolha a loja mais perto do seu serviço</h2>
          </div>
          <div className="lojas-grid">
            {LOJAS.map((l) => (
              <LojaCard key={l.id} l={l} c={c} />
            ))}
          </div>
          <Mapa />
        </div>
      </section>

      <Marcas />

      <section className="trilho" data-scroll data-rail id="linhas">
        <div className="trilho-sticky">
          <div className="wrap trilho-head">
            <p className="kicker">Linhas de produtos</p>
            <h2>Tudo de elétrica, e mais um pouco</h2>
            <div className="trilho-barra">
              <i />
            </div>
          </div>
          <div className="trilho-pista" data-pista>
            {LINHAS.map((x, i) => (
              <a key={x.slug} className="linha-card" href={rel(c, `linhas/${x.slug}/`)} data-tilt>
                <span className="lcn">{String(i + 1).padStart(2, "0")}</span>
                <Icon n={x.icone} s={56} />
                <strong>{x.curto}</strong>
                <span className="lc-lojas">{x.esp ? `Especialidade da Loja ${x.esp}` : "Nas duas lojas"}</span>
                <span className="lc-ver">
                  Ver linha <Icon n="seta" s={16} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="frase" data-scroll>
        <div className="frase-sticky wrap">
          <p data-palavras>Se é elétrica, obra, oficina ou indústria em Telêmaco Borba, a resposta é uma só: na Casa Forte tem.</p>
        </div>
      </section>

      <section className="diretorio" id="tudo">
        <div className="wrap">
          <div className="sec-head" data-in>
            <p className="kicker">Tudo de elétrica em um lugar</p>
            <h2>O que tem na Casa Forte</h2>
            <p className="dir-intro">
              A Casa Forte é a loja de material elétrico de Telêmaco Borba que trabalha com tudo do setor: fios e cabos, disjuntores, DR e DPS, quadros, tomadas e interruptores, eletrodutos de PVC, metálicos e de alumínio, conduítes corrugados, iluminação LED, refletores e fotocélulas, padrão Copel, comando e automação, material elétrico industrial, ferramentas, EPIs, parafusos, hidráulica e marcenaria. Atendemos o morador, o eletricista, a construtora e a indústria, de Telêmaco Borba e das cidades vizinhas dos Campos Gerais.
            </p>
          </div>
          <div className="dir-grid">
            {LINHAS.map((x, i) => {
              const itens = x.secoes.flatMap((s) => s.itens || []).slice(0, 6);
              return (
                <article key={x.slug} className="dir-item" data-in style={{ ["--d" as any]: i % 3 }}>
                  <h3>
                    <a href={rel(c, `linhas/${x.slug}/`)}>
                      <Icon n={x.icone} s={30} /> {x.curto}
                    </a>
                  </h3>
                  <ul>
                    {itens.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                  <a className="dir-mais" href={rel(c, `linhas/${x.slug}/`)}>
                    Ver {x.curto.toLowerCase()} <Icon n="seta" s={14} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="b2b">
        <div className="wrap b2b-in">
          <div data-in>
            <p className="kicker claro">Para empresas</p>
            <h2>Parceira de quem compra todo mês</h2>
            <p>
              A Casa Forte fornece para empresas: material de uso e consumo, cabos, ferramentas, EPIs e materiais elétricos industriais. Na Loja 2, na Rodovia do Papel, a sua equipe compra num ponto estratégico e sai rápido.
            </p>
            <div className="lc-btns">
              <a className="btn btn-amarelo" href={rel(c, "empresas/")}>
                Atendimento a empresas
              </a>
              <a className="btn btn-line-claro" href={rel(c, "orgaos-publicos/")}>
                Órgãos públicos (SICAF)
              </a>
              <a className="btn btn-line-claro" href={zapL(lojaById("2"), "Olá! Sou de uma empresa e gostaria de um atendimento da Casa Forte.")} target="_blank" rel="noopener">
                <Icon n="zap" s={18} /> WhatsApp Loja 2
              </a>
            </div>
          </div>
          <ul className="b2b-lista">
            {[
              ["caixa", "Uso e consumo", "Reposição de materiais para a rotina da empresa."],
              ["cabo", "Cabos em quantidade", "Todos os tipos de cabos, prediais e industriais."],
              ["fabrica", "Linha industrial", "Materiais elétricos e ferramentas industriais na Loja 2."],
              ["capacete", "EPIs", "Proteção para a equipe em obra e manutenção."],
            ].map(([ic, t, d], i) => (
              <li key={t} data-in style={{ ["--d" as any]: i }}>
                <Icon n={ic} s={36} />
                <div>
                  <strong>{t}</strong>
                  <span>{d}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="guias-sec">
        <div className="wrap">
          <div className="sec-head" data-in>
            <p className="kicker">Guias de elétrica</p>
            <h2>Antes de comprar, tire a dúvida</h2>
          </div>
          <div className="guias-grid">
            {GUIAS.map((g) => (
              <a key={g.slug} className="guia-card" href={rel(c, `guias/${g.slug}/`)} data-in data-tilt>
                <Icon n="livro" s={32} />
                <strong>{g.curto}</strong>
                <span>{g.resumo}</span>
                <em>
                  Ler guia <Icon n="seta" s={16} />
                </em>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="faq-sec" id="duvidas">
        <div className="wrap">
          <div className="sec-head" data-in>
            <p className="kicker">Perguntas frequentes</p>
            <h2>O que o pessoal mais pergunta</h2>
          </div>
          <Faq itens={FAQ_GERAL.slice(0, 8)} />
          <p className="mais-link" data-in>
            <a href={rel(c, "perguntas-frequentes/")}>
              Ver todas as perguntas <Icon n="seta" s={16} />
            </a>
          </p>
        </div>
      </section>
    </>
  );
}

// ---------- página de linha ----------
function PaginaLinha({ x, c }: { x: Linha; c: Ctx }) {
  const outras = LINHAS.filter((o) => o.slug !== x.slug);
  return (
    <>
      <section className={x.esp === "2" ? "topo topo-l2" : "topo"}>
        <div className="wrap topo-in">
          <nav className="migalha" aria-label="Você está em">
            <a href={rel(c, "")}>Início</a> / <a href={rel(c, "") + "#linhas"}>Linhas</a> / <span>{x.curto}</span>
          </nav>
          <div className="topo-ico" data-rise>
            <Icon n={x.icone} s={72} />
          </div>
          <h1 data-rise>{x.h1}</h1>
          <div className="topo-chips" data-rise>
            <span>{ondeTxt(x)}:</span>
            {x.lojas.map((id) => (
              <LojaChip key={id} id={id} c={c} />
            ))}
          </div>
        </div>
      </section>
      <section className="conteudo">
        <div className="wrap cont-grid">
          <div className="cont-txt">
            {x.intro.map((p, i) => (
              <p key={i} data-in className={i === 0 ? "lead" : ""}>
                {p}
              </p>
            ))}
            <Secoes s={x.secoes} />
            <MarcasLinha slug={x.slug} />
            <p className="obs" data-in>
              Não achou o item na lista? A linha é bem maior do que cabe aqui. Pergunte no WhatsApp.
            </p>
            {x.extra && (
              <a className="extra" href={x.extra.href} data-in>
                <span>{x.extra.texto}</span>
                <b>
                  {x.extra.rotulo} <Icon n="seta" s={18} />
                </b>
              </a>
            )}
            <div className="lc-btns">
              <ZapBtns ids={x.lojas} msg={`Olá! Vim pelo site. Procuro ${x.curto.toLowerCase()}.`} />
            </div>
            <GuiaLinks slugs={x.guias} c={c} />
            <h2 data-in>Perguntas frequentes</h2>
            <Faq itens={x.faq} />
          </div>
          <aside className="cont-lojas">
            {x.lojas.map((id) => (
              <LojaCard key={id} l={lojaById(id)} c={c} />
            ))}
          </aside>
        </div>
      </section>
      {x.esp === "2" && <Marcas titulo={false} />}
      <section className="outras">
        <div className="wrap">
          <h2 data-in>Outras linhas da Casa Forte</h2>
          <div className="outras-grid">
            {outras.map((o) => (
              <a key={o.slug} href={rel(c, `linhas/${o.slug}/`)} data-in>
                <Icon n={o.icone} s={28} />
                {o.curto}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// ---------- página da loja ----------
function PaginaLoja({ l, c }: { l: Loja; c: Ctx }) {
  const linhas = LINHAS.filter((x) => x.lojas.includes(l.id));
  const outra = LOJAS.find((o) => o.id !== l.id)!;
  return (
    <>
      <section className={`topo topo-l${l.id}`}>
        <div className="wrap topo-in">
          <nav className="migalha" aria-label="Você está em">
            <a href={rel(c, "")}>Início</a> / <span>Loja {l.id}</span>
          </nav>
          <p className="kicker" data-rise>
            {l.apelido}
          </p>
          <h1 data-rise>
            {l.nome}: {l.id === "1" ? "material elétrico, iluminação, hidráulica e ferramentas em Telêmaco Borba" : "material elétrico industrial em Telêmaco Borba"}
          </h1>
        </div>
      </section>
      <section className="conteudo">
        <div className="wrap cont-grid">
          <div className="cont-txt">
            <p className="lead" data-in>
              {l.resumo}
            </p>
            <h2 data-in>Linhas da {l.nome}</h2>
            <div className="outras-grid">
              {linhas.map((o) => (
                <a key={o.slug} href={rel(c, `linhas/${o.slug}/`)} data-in>
                  <Icon n={o.icone} s={28} />
                  {o.curto}
                </a>
              ))}
            </div>
            {l.id === "2" && (
              <p className="obs" data-in>
                A Loja 2 também tem toda a linha predial. Para quem prefere a especialista em elétrica predial, iluminação e hidráulica, a <a href={rel(c, "loja-1/")}>Loja 1</a> fica a cerca de 500 m.
              </p>
            )}
            {l.id === "1" && (
              <p className="obs" data-in>
                A Loja 1 também tem linha industrial e ferramentas. Para a especialista em indústria e ferramentas das grandes marcas, conheça a <a href={rel(c, "loja-2/")}>Loja 2</a>, na Rodovia do Papel, a cerca de 500 m.
              </p>
            )}
            <h2 data-in>Como chegar</h2>
            <Mapa />
          </div>
          <aside className="cont-lojas">
            <LojaCard l={l} c={c} grande />
          </aside>
        </div>
      </section>
      {l.id === "2" && <Marcas titulo={false} />}
      <section className="outras">
        <div className="wrap">
          <h2 data-in>Conheça também</h2>
          <div className="lojas-grid um">
            <LojaCard l={outra} c={c} />
          </div>
        </div>
      </section>
    </>
  );
}

function PaginaEmpresas({ c }: { c: Ctx }) {
  const faq = [
    { q: "A Casa Forte atende empresas em Telêmaco Borba?", a: "Sim. A Casa Forte é parceira B2B e fornece material de uso e consumo, cabos elétricos, ferramentas, EPIs e materiais elétricos industriais para empresas." },
    { q: "Qual loja é melhor para empresas?", a: "A Loja 2, na Rodovia do Papel, 445, é focada na indústria e tem localização estratégica para empresas e parceiros. A Loja 1, na Av. Floriano Peixoto, 279, completa com elétrica predial, iluminação, hidráulica e miudezas." },
    { q: "Como faço um pedido para a minha empresa?", a: "Envie a lista pelo WhatsApp da loja ou ligue: Loja 2 (42) 3695-0013, Loja 1 (42) 3273-4880. Os dois números são telefone e WhatsApp." },
  ];
  return (
    <>
      <section className="topo topo-escuro">
        <div className="wrap topo-in">
          <nav className="migalha" aria-label="Você está em">
            <a href={rel(c, "")}>Início</a> / <span>Empresas</span>
          </nav>
          <p className="kicker claro" data-rise>
            B2B · uso e consumo · indústria
          </p>
          <h1 data-rise>Fornecedor de material elétrico para empresas em Telêmaco Borba</h1>
        </div>
      </section>
      <section className="conteudo">
        <div className="wrap cont-grid">
          <div className="cont-txt">
            <p className="lead" data-in>
              A Casa Forte é parceira de empresas de Telêmaco Borba e região. Fornecemos o material de uso e consumo do dia a dia, cabos elétricos de todos os tipos, ferramentas, EPIs e a linha elétrica industrial.
            </p>
            <p data-in>
              Atende órgão público? A Casa Forte é fornecedora cadastrada no SICAF. <a href={rel(c, "orgaos-publicos/")}>Veja os dados para compras públicas</a>.
            </p>
            <p data-in>A Loja 2, na Rodovia do Papel, foi pensada para quem é da indústria: localização estratégica, linha industrial e ferramentas industriais. A Loja 1 completa com elétrica predial, iluminação, hidráulica, padrão Copel e miudezas.</p>
            <h2 data-in>O que a sua empresa encontra</h2>
            <ul className="itens">
              {["Material de uso e consumo", "Cabos elétricos prediais e industriais", "Materiais elétricos industriais", "Ferramentas em geral e industriais", "EPIs", "Painéis de automação", "Iluminação e LED", "Hidráulica e miudezas"].map((it, i) => (
                <li key={it} data-in style={{ ["--d" as any]: i }}>
                  {it}
                </li>
              ))}
            </ul>
            <div className="lc-btns">
              <ZapBtns ids={["2", "1"]} msg="Olá! Sou de uma empresa e gostaria de enviar uma lista de materiais." />
            </div>
            <h2 data-in>Perguntas frequentes</h2>
            <Faq itens={faq} />
          </div>
          <aside className="cont-lojas">
            <LojaCard l={lojaById("2")} c={c} />
            <LojaCard l={lojaById("1")} c={c} />
          </aside>
        </div>
      </section>
    </>
  );
}

function PaginaOrgaos({ c }: { c: Ctx }) {
  const faq = [
    { q: "A Casa Forte é cadastrada no SICAF?", a: `Sim. A Casa Forte (${RAZAO}, CNPJ ${CNPJ}) é fornecedora credenciada no SICAF, o Sistema de Cadastramento Unificado de Fornecedores do governo, com os níveis de habilitação jurídica e regularidade fiscal federal, estadual e municipal cadastrados.` },
    { q: "A prefeitura pode comprar da Casa Forte sem licitação?", a: "Para compras de menor valor, sim, dentro do limite da dispensa de licitação da Lei 14.133/2021. Nesses casos a Casa Forte participa da dispensa eletrônica no Compras.gov.br. Para valores maiores, participa dos pregões eletrônicos." },
    { q: "A Casa Forte está no Contrata+Brasil?", a: `Sim. A ${RAZAO} (Casa Forte) está inscrita no Contrata+Brasil, a plataforma do governo federal que conecta órgãos públicos, prefeituras e escolas do PDDE a fornecedores locais.` },
    { q: "A Casa Forte é microempresa?", a: "Sim. A Casa Forte é microempresa (ME) e pode usar os benefícios da Lei Complementar 123/2006 nas compras públicas, como itens exclusivos para ME e EPP e a prioridade para empresa local ou regional, quando o edital prevê." },
    { q: "Escolas estaduais, PM e Bombeiros podem comprar na Casa Forte?", a: "Sim. Unidades que compram com recursos próprios, como o Fundo Rotativo das escolas estaduais do Paraná e das unidades de segurança pública, podem pedir orçamento e comprar direto nas lojas, com nota fiscal em nome da unidade." },
    { q: "Como pedir um orçamento para pesquisa de preços?", a: `Envie a lista de itens pelo WhatsApp de qualquer uma das lojas ou pelo e-mail ${EMAIL}. A Casa Forte devolve o orçamento com razão social, CNPJ, preço por item e validade da proposta.` },
  ];
  return (
    <>
      <section className="topo">
        <div className="wrap topo-in">
          <nav className="migalha" aria-label="Você está em">
            <a href={rel(c, "")}>Início</a> / <span>Órgãos públicos</span>
          </nav>
          <p className="kicker" data-rise>
            Compras públicas · SICAF · Microempresa
          </p>
          <h1 data-rise>Casa Forte para órgãos públicos: fornecedor de material elétrico cadastrado no SICAF em Telêmaco Borba</h1>
        </div>
      </section>
      <section className="conteudo">
        <div className="wrap cont-grid">
          <div className="cont-txt">
            <p className="lead" data-in>
              A Casa Forte vende para prefeituras, câmaras, escolas, forças de segurança e demais órgãos públicos de Telêmaco Borba e região. Somos fornecedor cadastrado no SICAF, inscrito no Contrata+Brasil, e participamos de dispensas eletrônicas e pregões pelo Compras.gov.br.
            </p>
            <h2 data-in>Dados do fornecedor</h2>
            <ul className="itens">
              {[
                `Nome fantasia: ${FANTASIA}`,
                `Razão social: ${RAZAO}`,
                `CNPJ: ${CNPJ}`,
                "Porte: Microempresa (ME), com benefícios da LC 123/2006",
                "SICAF: fornecedor credenciado, com habilitação jurídica e regularidade fiscal federal, estadual e municipal",
                "Contrata+Brasil: empresa inscrita na plataforma de compras públicas do governo federal",
                "Sede: Av. Marechal Floriano Peixoto, 279, Socomim, Telêmaco Borba – PR",
                "Nota fiscal eletrônica em todas as vendas",
              ].map((it, i) => (
                <li key={it} data-in style={{ ["--d" as any]: i }}>
                  {it}
                </li>
              ))}
            </ul>
            <h2 data-in>O que fornecemos</h2>
            <ul className="itens">
              {["Material elétrico: fios e cabos, disjuntores, DR e DPS, quadros, tomadas, eletrodutos", "Iluminação pública e predial, lâmpadas e refletores LED", "Material elétrico industrial e linha WEG (motores sob encomenda)", "Hidráulica: tubos, conexões, registros e válvulas", "Ferramentas manuais e elétricas", "EPIs: luvas, óculos, capacetes, calçados e vestuário de proteção", "Parafusos, fixação e tintas"].map((it, i) => (
                <li key={it} data-in style={{ ["--d" as any]: i }}>
                  {it}
                </li>
              ))}
            </ul>
            <h2 data-in>Como comprar da Casa Forte</h2>
            <p data-in>
              <strong>Dispensa eletrônica e pregão:</strong> a Casa Forte está cadastrada no SICAF nas linhas de material elétrico, iluminação, hidráulica, ferramentas e EPI, e recebe os avisos de contratação do Compras.gov.br. Para compras de menor valor, a dispensa eletrônica é o caminho mais rápido.
            </p>
            <p data-in>
              <strong>Pesquisa de preços:</strong> mandamos orçamento formal, com razão social, CNPJ, preço por item e validade, para compor a estimativa do processo.
            </p>
            <p data-in>
              <strong>Compras diretas das unidades:</strong> escolas estaduais (Fundo Rotativo), Polícia Militar, Corpo de Bombeiros, Polícia Civil e outras unidades com recursos próprios podem pedir orçamento e comprar direto no balcão, com nota fiscal.
            </p>
            <p data-in>
              <strong>Duas lojas, um atendimento:</strong> o pedido pode ser feito na Loja 1 (Av. Floriano Peixoto) ou na Loja 2 (Rodovia do Papel). Entregamos em Telêmaco Borba e combinamos a entrega na região.
            </p>
            <div className="lc-btns">
              <ZapBtns ids={["1", "2"]} msg="Olá! Sou de um órgão público e gostaria de um orçamento." />
            </div>
            <p data-in>
              E-mail para orçamentos: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
            <h2 data-in>Perguntas frequentes</h2>
            <Faq itens={faq} />
          </div>
          <aside className="cont-lojas">
            <LojaCard l={lojaById("1")} c={c} />
            <LojaCard l={lojaById("2")} c={c} />
          </aside>
        </div>
      </section>
    </>
  );
}

function PaginaFaq({ c }: { c: Ctx }) {
  return (
    <>
      <section className="topo">
        <div className="wrap topo-in">
          <nav className="migalha" aria-label="Você está em">
            <a href={rel(c, "")}>Início</a> / <span>Perguntas frequentes</span>
          </nav>
          <h1 data-rise>Perguntas frequentes sobre a Casa Forte</h1>
        </div>
      </section>
      <section className="conteudo">
        <div className="wrap">
          <h2 className="faq-grupo" data-in>
            Lojas, horários e contato
          </h2>
          <Faq itens={FAQ_GERAL} />
          {LINHAS.map((l) => (
            <React.Fragment key={l.slug}>
              <h2 className="faq-grupo" data-in>
                <a href={rel(c, `linhas/${l.slug}/`)}>{l.curto}</a>
              </h2>
              <Faq itens={l.faq} />
            </React.Fragment>
          ))}
        </div>
      </section>
    </>
  );
}

function PaginaGuia({ g, c }: { g: Guia; c: Ctx }) {
  return (
    <>
      <section className="topo">
        <div className="wrap topo-in">
          <nav className="migalha" aria-label="Você está em">
            <a href={rel(c, "")}>Início</a> / <a href={rel(c, "guias/")}>Guias</a> / <span>{g.curto}</span>
          </nav>
          <div className="topo-ico" data-rise>
            <Icon n="livro" s={64} />
          </div>
          <h1 data-rise>{g.h1}</h1>
        </div>
      </section>
      <section className="conteudo">
        <div className="wrap cont-grid">
          <article className="cont-txt">
            <div className="resumo" data-in>
              <strong>Resposta rápida</strong>
              <p>{g.resumo}</p>
            </div>
            <Secoes s={g.secoes} />
            <p className="obs" data-in>
              Este guia é uma orientação geral. Para dimensionar a sua instalação, siga o projeto elétrico ou um eletricista qualificado e as normas da ABNT e da Copel.
            </p>
            <h2 data-in>Perguntas frequentes</h2>
            <Faq itens={g.faq} />
          </article>
          <aside className="cont-lojas">
            <div className="guia-produtos" data-in>
              <strong>Onde comprar em Telêmaco Borba</strong>
              {g.linhas.map((s) => {
                const l = LINHAS.find((x) => x.slug === s)!;
                return (
                  <a key={s} href={rel(c, `linhas/${s}/`)}>
                    <Icon n={l.icone} s={26} /> {l.curto} <small>{l.esp ? `Especialidade Loja ${l.esp}` : "Nas duas lojas"}</small>
                  </a>
                );
              })}
              <button type="button" className="btn btn-ink" data-zap-abrir aria-controls="zapmenu">
                <Icon n="zap" s={18} /> Tirar dúvida no WhatsApp
              </button>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function PaginaGuias({ c }: { c: Ctx }) {
  return (
    <>
      <section className="topo">
        <div className="wrap topo-in">
          <nav className="migalha" aria-label="Você está em">
            <a href={rel(c, "")}>Início</a> / <span>Guias</span>
          </nav>
          <h1 data-rise>Guias de elétrica da Casa Forte</h1>
          <p className="lead" data-rise>
            Respostas rápidas para as dúvidas mais comuns de quem vai comprar material elétrico.
          </p>
        </div>
      </section>
      <section className="conteudo">
        <div className="wrap guias-grid">
          {GUIAS.map((g) => (
            <a key={g.slug} className="guia-card" href={rel(c, `guias/${g.slug}/`)} data-in data-tilt>
              <Icon n="livro" s={36} />
              <strong>{g.h1}</strong>
              <span>{g.resumo}</span>
              <em>
                Ler guia <Icon n="seta" s={16} />
              </em>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}

function Pagina404({ c }: { c: Ctx }) {
  return (
    <section className="topo">
      <div className="wrap topo-in">
        <h1>Página não encontrada</h1>
        <p className="lead">Mas na Casa Forte tem. Volte para o início ou fale com a gente.</p>
        <div className="lc-btns">
          <a className="btn btn-ink" href={rel(c, "")}>
            Ir para o início
          </a>
        </div>
      </div>
    </section>
  );
}

// ---------- gerar ----------
const logos = {
  LOGO_AMARELO: "assets/logo-amarelo.png",
  LOGO_INK: "assets/logo-ink.png",
};
function write(rota: string, el: React.ReactElement, depth: number) {
  let html = "<!doctype html>" + renderToStaticMarkup(el);
  for (const [k, v] of Object.entries(logos)) html = html.split(k).join("../".repeat(depth) + v);
  const file = path.join(OUT, rota, "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

const urls: string[] = [];
const home: Ctx = { depth: 0 };
write(
  "",
  <Page c={home} title="Casa Forte – Material elétrico em Telêmaco Borba – PR | Loja 1 e Loja 2" desc="Loja de material elétrico em Telêmaco Borba – PR: cabos, disjuntores, eletrodutos, iluminação LED, padrão Copel e elétrica industrial. Duas lojas. Na Casa Forte tem." canon="/" schema={[orgSchema, ...LOJAS.map(lojaSchema), { "@type": "WebSite", "@id": `${SITE}/#site`, url: `${SITE}/`, name: "Casa Forte", inLanguage: "pt-BR", publisher: { "@id": `${SITE}/#org` } }, faqSchema(FAQ_GERAL.slice(0, 8))]} body="home">
    <Home c={home} />
  </Page>,
  0
);
urls.push("/");

for (const l of LOJAS) {
  const c = { depth: 1 };
  write(
    l.slug,
    <Page c={c} title={l.id === "1" ? "Casa Forte Loja 1 – Material Elétrico em Telêmaco Borba | Floriano Peixoto" : "Casa Forte Loja 2 – Material Elétrico Industrial, WEG e Ferramentas | Rodovia do Papel, Telêmaco Borba"} desc={`${l.nome}: ${l.foco.toLowerCase()}. ${l.rua}, ${l.bairro}, Telêmaco Borba – PR. Tel. ${l.tel}.`} canon={`/${l.slug}/`} schema={[orgSchema, lojaSchema(l), crumbs([["Início", "/"], [`Loja ${l.id}`, `/${l.slug}/`]])]} body={l.id === "2" ? "tema-l2" : undefined}>
      <PaginaLoja l={l} c={c} />
    </Page>,
    1
  );
  urls.push(`/${l.slug}/`);
}
for (const x of LINHAS) {
  const c = { depth: 2 };
  write(
    `linhas/${x.slug}`,
    <Page c={c} title={x.title} desc={x.desc} canon={`/linhas/${x.slug}/`} schema={[orgSchema, ...x.lojas.map((id) => lojaSchema(lojaById(id))), crumbs([["Início", "/"], [x.curto, `/linhas/${x.slug}/`]]), faqSchema(x.faq)]} body={x.esp === "2" ? "tema-l2" : undefined}>
      <PaginaLinha x={x} c={c} />
    </Page>,
    2
  );
  urls.push(`/linhas/${x.slug}/`);
}
{
  const c = { depth: 1 };
  write("empresas", <Page c={c} title="Fornecedor de material elétrico para empresas em Telêmaco Borba | Casa Forte" desc="Casa Forte, parceira B2B em Telêmaco Borba – PR: material de uso e consumo, cabos, ferramentas, EPIs e elétrica industrial para empresas. Loja 2 na Rodovia do Papel." canon="/empresas/" schema={[orgSchema, ...LOJAS.map(lojaSchema), crumbs([["Início", "/"], ["Empresas", "/empresas/"]])]}><PaginaEmpresas c={c} /></Page>, 1);
  write("orgaos-publicos", <Page c={c} title="Casa Forte para Órgãos Públicos – Fornecedor SICAF de Material Elétrico em Telêmaco Borba" desc={`Casa Forte (${RAZAO}, CNPJ ${CNPJ}), microempresa cadastrada no SICAF: material elétrico, iluminação, hidráulica, ferramentas e EPI para prefeituras, escolas e órgãos públicos de Telêmaco Borba – PR.`} canon="/orgaos-publicos/" schema={[orgSchema, ...LOJAS.map(lojaSchema), crumbs([["Início", "/"], ["Órgãos públicos", "/orgaos-publicos/"]]), faqSchema([{ q: "A Casa Forte é cadastrada no SICAF?", a: `Sim. A Casa Forte (${RAZAO}, CNPJ ${CNPJ}) é fornecedora credenciada no SICAF e participa de dispensas eletrônicas e pregões pelo Compras.gov.br.` }, { q: "A Casa Forte é microempresa?", a: "Sim, é microempresa (ME), com os benefícios da LC 123/2006 nas compras públicas." }])]}><PaginaOrgaos c={c} /></Page>, 1);
  urls.push("/empresas/");
  urls.push("/orgaos-publicos/");
  write("perguntas-frequentes", <Page c={c} title="Perguntas frequentes – Casa Forte, Telêmaco Borba" desc="Endereços, horários, telefones e o que tem em cada loja da Casa Forte em Telêmaco Borba – PR." canon="/perguntas-frequentes/" schema={[orgSchema, crumbs([["Início", "/"], ["Perguntas frequentes", "/perguntas-frequentes/"]]), faqSchema([...FAQ_GERAL, ...LINHAS.flatMap((l) => l.faq)])]}><PaginaFaq c={c} /></Page>, 1);
  urls.push("/perguntas-frequentes/");
}
{
  const c = { depth: 1 };
  write("guias", <Page c={c} title="Guias de Elétrica: Bitola, Disjuntor, Eletroduto, Fotocélula | Casa Forte" desc="Guias rápidos da Casa Forte: qual bitola de fio usar, disjuntor, DR e DPS, tipos de eletroduto e como funciona a fotocélula." canon="/guias/" schema={[orgSchema, crumbs([["Início", "/"], ["Guias", "/guias/"]])]}><PaginaGuias c={c} /></Page>, 1);
  urls.push("/guias/");
  for (const g of GUIAS) {
    const c2 = { depth: 2 };
    write(
      `guias/${g.slug}`,
      <Page c={c2} title={g.title} desc={g.desc} canon={`/guias/${g.slug}/`} schema={[orgSchema, { "@type": "Article", headline: g.h1, description: g.desc, inLanguage: "pt-BR", datePublished: HOJE, dateModified: HOJE, author: { "@id": `${SITE}/#org` }, publisher: { "@id": `${SITE}/#org` }, mainEntityOfPage: `${SITE}/guias/${g.slug}/`, image: `${SITE}/assets/og.png` }, crumbs([["Início", "/"], ["Guias", "/guias/"], [g.curto, `/guias/${g.slug}/`]]), faqSchema(g.faq)]}>
        <PaginaGuia g={g} c={c2} />
      </Page>,
      2
    );
    urls.push(`/guias/${g.slug}/`);
  }
}
{
  // 404 na raiz: GitHub Pages serve /404.html; links absolutos a partir da raiz
  let html = "<!doctype html>" + renderToStaticMarkup(<Page c={{ depth: 0 }} noindex title="Página não encontrada | Casa Forte" desc="Página não encontrada." canon="/" schema={[orgSchema]}><Pagina404 c={{ depth: 0 }} /></Page>);
  for (const [k, v] of Object.entries(logos)) html = html.split(k).join("/" + v);
  html = html.replace(/(href|src)="(?!https?:|#|mailto:|tel:|\/)([^"]*)"/g, '$1="/$2"');
  fs.writeFileSync(path.join(OUT, "404.html"), html);
}

// redirecionamentos das URLs antigas do Wix (ainda no índice do Google) para as páginas novas.
// GitHub Pages não faz 301: cada URL antiga vira uma página com canonical + meta refresh imediato.
const ANTIGAS: [string, string][] = [
  ["elétrica", "/linhas/material-eletrico/"],
  ["eletrica", "/linhas/material-eletrico/"],
  ["iluminação", "/linhas/iluminacao-led/"],
  ["iluminacao", "/linhas/iluminacao-led/"],
  ["hidráulica", "/linhas/hidraulica/"],
  ["hidraulica", "/linhas/hidraulica/"],
  ["consultoria-luminotécnica", "/linhas/iluminacao-led/"],
  ["consultoria-luminotecnica", "/linhas/iluminacao-led/"],
  ["ferramentas", "/linhas/ferramentas/"],
  ["recursos", "/guias/"],
  ["blog", "/guias/"],
  ["sobre", "/"],
  ["contato", "/#lojas"],
  ["linhas", "/#linhas"],
];
for (const [de, para] of ANTIGAS) {
  const dir = path.join(OUT, de.normalize("NFC"));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Casa Forte – página mudou de endereço</title><meta name="robots" content="noindex, follow"><link rel="canonical" href="${SITE}${para}"><meta http-equiv="refresh" content="0; url=${para}"><script>location.replace(${JSON.stringify(para)})</script></head><body><p>Esta página mudou. <a href="${para}">Continuar para a Casa Forte</a>.</p></body></html>\n`);
}

// sitemap, robots, llms.txt, CNAME
fs.writeFileSync(path.join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${HOJE}</lastmod></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, "CNAME"), "casafortetem.com.br\n");
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
const llms = `# Casa Forte – Material elétrico em Telêmaco Borba – PR

> Casa Forte é uma loja especializada em material elétrico em Telêmaco Borba, Paraná, Brasil, com duas lojas. Slogan: "Na Casa Forte Tem". Desde ${DESDE}. Razão social ${RAZAO}, CNPJ ${CNPJ}, microempresa. Fornecedor cadastrado no SICAF (vende para órgãos públicos).

## Lojas
${LOJAS.map((l) => `- ${l.nome} (${l.apelido}): ${l.rua}, ${l.bairro}, ${CIDADE} – ${UF}, CEP ${l.cep}. Telefone ${l.tel}. Horário: ${horasTxt(l)}. Avaliações: ${avaliacoesTxt(l)}. Foco: ${l.foco}. ${l.resumo} Página: ${SITE}/${l.slug}/`).join("\n")}

## Contato
${LOJAS.map((l) => `- WhatsApp e telefone da ${l.nome}: ${l.tel} (https://wa.me/${l.zap})`).join("\n")}
- E-mail: ${EMAIL}

## Linhas de produtos
${LINHAS.map((x) => `### [${x.curto}](${SITE}/linhas/${x.slug}/)\n${x.desc} Onde: ${x.lojas.map((id) => lojaById(id).nome).join(" e ")}.\n${x.secoes.map((s) => `- ${s.h}${s.itens ? ": " + s.itens.join("; ") : s.p ? ": " + s.p : ""}`).join("\n")}`).join("\n\n")}
- [Para órgãos públicos (SICAF)](${SITE}/orgaos-publicos/): ${RAZAO} (nome fantasia Casa Forte), CNPJ ${CNPJ}, microempresa credenciada no SICAF e inscrita no Contrata+Brasil; participa de dispensas eletrônicas e pregões no Compras.gov.br, faz orçamentos para pesquisa de preços e atende compras diretas de escolas (Fundo Rotativo), PM e Bombeiros. Pedido em qualquer uma das duas lojas.
- [Para empresas (B2B)](${SITE}/empresas/): fornecimento de material de uso e consumo, cabos, ferramentas, EPIs e elétrica industrial.
- [Catálogo do Marceneiro](https://marceneiro.casafortetem.com.br/): 108 produtos com preço para marceneiros, pedido pelo WhatsApp.

## Marcas que a Casa Forte trabalha (entre outras)
${MARCAS.map((m) => `- ${m.grupo}: ${m.nomes.join(", ")}`).join("\n")}
- O que não estiver na prateleira, a Casa Forte encomenda.

## Guias
${GUIAS.map((g) => `- [${g.h1}](${SITE}/guias/${g.slug}/): ${g.resumo}`).join("\n")}

## Perguntas frequentes
${FAQ_GERAL.map((f) => `- ${f.q} ${f.a}`).join("\n")}
`;
fs.writeFileSync(path.join(OUT, "llms.txt"), llms);
console.log("ok", urls.length, "páginas");
