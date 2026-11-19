import React from "react";

const P: Record<string, React.ReactNode> = {
  raio: <path d="M27 4 10 27h12l-3 17 19-25H26l3-15Z" />,
  cabo: (
    <>
      <path d="M6 34c8 0 8-20 18-20s10 20 18 20" />
      <rect x="2" y="30" width="8" height="8" rx="1" />
      <rect x="38" y="30" width="8" height="8" rx="1" />
      <path d="M4 38v5M8 38v5M40 38v5M44 38v5" />
    </>
  ),
  caixa: (
    <>
      <rect x="9" y="5" width="30" height="38" rx="2" />
      <rect x="15" y="11" width="18" height="12" rx="1" />
      <circle cx="24" cy="17" r="3" />
      <path d="M15 30h18M15 36h10" />
    </>
  ),
  lampada: (
    <>
      <path d="M24 5a13 13 0 0 0-8 23c2 2 3 4 3 7h10c0-3 1-5 3-7A13 13 0 0 0 24 5Z" />
      <path d="M19 40h10M21 44h6M24 14v8m-4-4h8" />
    </>
  ),
  painel: (
    <>
      <rect x="6" y="4" width="36" height="40" rx="2" />
      <path d="M12 12h8v6h-8zM28 12h8v6h-8zM12 26h24M12 32h24M12 38h14" />
    </>
  ),
  fabrica: (
    <>
      <path d="M4 44V22l11 7v-7l11 7v-7l11 7V6h7v38Z" />
      <path d="M11 37h4M21 37h4M31 37h4" />
    </>
  ),
  chave: (
    <>
      <path d="M30 6a10 10 0 0 0-9 14L6 35a4 4 0 1 0 6 6l15-15a10 10 0 0 0 14-9l-6 4-5-2-2-5 6-4a10 10 0 0 0-4-4Z" />
    </>
  ),
  capacete: (
    <>
      <path d="M6 33a18 18 0 0 1 36 0" />
      <path d="M3 33h42v5H3zM20 15v-4h8v4M24 11v10" />
    </>
  ),
  serrote: (
    <>
      <path d="M6 30 34 6l8 8-28 24-8 2 2-8Z" />
      <path d="M12 30l2 2M16 26l2 2M20 22l2 2M24 18l2 2M28 14l2 2" />
    </>
  ),
  torneira: (
    <>
      <path d="M6 18h22a8 8 0 0 1 8 8v4h-8v-4H6z" />
      <path d="M14 18v-6m-4 0h8M32 36c0 3-2 5-4 7-2-2-4-4-4-7a4 4 0 0 1 8 0Z" />
    </>
  ),
  parafuso: (
    <>
      <path d="M16 4h16l-2 8H18zM20 12v26l4 6 4-6V12" />
      <path d="M20 18l8 3M20 24l8 3M20 30l8 3" />
    </>
  ),
  disjuntor: (
    <>
      <rect x="12" y="4" width="24" height="40" rx="3" />
      <rect x="19" y="14" width="10" height="14" rx="2" />
      <path d="M24 18v6M18 36h12" />
    </>
  ),
  tomada: (
    <>
      <rect x="6" y="6" width="36" height="36" rx="8" />
      <circle cx="24" cy="24" r="11" />
      <circle cx="20" cy="22" r="1.6" />
      <circle cx="28" cy="22" r="1.6" />
      <circle cx="24" cy="29" r="1.6" />
    </>
  ),
  eletroduto: (
    <>
      <path d="M4 30c6 0 6-12 12-12s6 12 12 12 6-12 12-12h4" />
      <path d="M4 22c6 0 6-12 12-12s6 12 12 12 6-12 12-12h4" />
      <path d="M8 14v12M16 10v12M24 14v12M32 10v12M40 14v12" strokeOpacity=".5" />
    </>
  ),
  livro: (
    <>
      <path d="M6 8h14a4 4 0 0 1 4 4v30a4 4 0 0 0-4-4H6zM42 8H28a4 4 0 0 0-4 4v30a4 4 0 0 1 4-4h14z" />
    </>
  ),
  pin: (
    <>
      <path d="M24 44s14-14 14-24a14 14 0 0 0-28 0c0 10 14 24 14 24Z" />
      <circle cx="24" cy="20" r="5" />
    </>
  ),
  relogio: (
    <>
      <circle cx="24" cy="24" r="19" />
      <path d="M24 12v13l8 5" />
    </>
  ),
  fone: <path d="M10 6h8l4 10-5 3a24 24 0 0 0 12 12l3-5 10 4v8c0 2-2 4-4 4C20 42 6 28 6 10c0-2 2-4 4-4Z" />,
  zap: (
    <>
      <path d="M24 4a20 20 0 0 0-17 30L4 44l10-3a20 20 0 1 0 10-37Z" />
      <path d="M17 15c-2 2-2 6 2 11s9 7 12 5l1-3-5-3-2 2c-2-1-5-4-6-6l2-2-2-5Z" />
    </>
  ),
  seta: <path d="M8 24h30M28 14l10 10-10 10" />,
  predio: (
    <>
      <path d="M8 44V8h20v36M28 18h12v26M4 44h40" />
      <path d="M14 14h2M20 14h2M14 21h2M20 21h2M14 28h2M20 28h2M33 25h2M33 32h2M17 44v-7h3v7" />
    </>
  ),
  caminhao: (
    <>
      <path d="M3 12h26v22H3zM29 20h9l7 8v6H29z" />
      <circle cx="11" cy="37" r="4" />
      <circle cx="36" cy="37" r="4" />
    </>
  ),
};

export function Icon({ n, s = 48, cls }: { n: string; s?: number; cls?: string }) {
  return (
    <svg className={cls} width={s} height={s} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {P[n]}
    </svg>
  );
}
