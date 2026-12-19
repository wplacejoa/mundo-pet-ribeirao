import { createFileRoute } from "@tanstack/react-router";

import logoAmarela from "@/assets/logo-amarela.png";
import logoEscura from "@/assets/logo-escura.png";

const TITLE = "Ribeirão Mundo Pet | Ração em Ribeirão Preto";
const DESCRIPTION =
  "Ração e cuidados para cães e gatos em Ribeirão Preto. Entrega no mesmo dia. Peça pelo WhatsApp.";

const LOGO_HEIGHT = 493;

const whatsapp = (text: string) => `https://wa.me/551636201525?text=${text}`;

const WA_PEDIR = whatsapp("Ola%21%20Quero%20pedir%20racao%20para%20o%20meu%20pet.");
const WA_ESTOQUE = whatsapp(
  "Ola%21%20Gostaria%20de%20consultar%20disponibilidade%20e%20entrega%20hoje.",
);
const WA_ENTREGA = whatsapp("Ola%21%20Quero%20pedir%20com%20entrega%20hoje.");

const categorias = [
  {
    tag: "Cães & Gatos",
    tagClass: "bg-highlight/25 text-highlight-foreground",
    titulo: "Rações e Primeira Compra",
    texto: "Opções para cada fase da vida, com orientação para transição e porções.",
    href: whatsapp("Ola%21%20Quero%20orcamento%20de%20racao."),
    link: "Pedir orçamento →",
  },
  {
    tag: "Cuidado Clínico",
    tagClass: "bg-primary/15 text-primary",
    titulo: "Linha Vet Care & Proteção",
    texto: "Dietas coadjuvantes, suporte gastrointestinal/urinário e proteção contra pulgas.",
    href: whatsapp("Ola%21%20Quero%20consultar%20linha%20veterinaria%20e%20antipulgas."),
    link: "Consultar linha →",
  },
  {
    tag: "Rotina",
    tagClass: "bg-highlight/25 text-highlight-foreground",
    titulo: "Areias, Petiscos & Passeio",
    texto: "Areias higiênicas e biodegradáveis, comedouros, peitorais e petiscos.",
    href: whatsapp("Ola%21%20Quero%20ver%20areias%2C%20petiscos%20e%20acessorios."),
    link: "Falar com a equipe →",
  },
];

const destaques = [
  { cor: "bg-highlight", texto: "Rações secas, filhotes, sênior e linhas especiais" },
  { cor: "bg-primary", texto: "Linhas veterinárias (ex.: Fórmula Natural Vet Care)" },
  { cor: "bg-highlight", texto: "Antipulgas, petiscos, areias e acessórios de passeio" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="bg-background text-foreground">
      {/* Topo */}
      <header className="sticky top-0 z-50 border-b border-primary/15 bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#" className="shrink-0">
            <img
              src={logoAmarela}
              alt="Ribeirão Mundo Pet"
              width={900}
              height={LOGO_HEIGHT}
              className="h-12 w-auto sm:h-14"
            />
          </a>
          <nav className="hidden gap-8 text-sm font-semibold text-primary-foreground/90 md:flex">
            <a href="#categorias" className="transition hover:text-highlight">
              Categorias
            </a>
            <a href="#entrega" className="transition hover:text-highlight">
              Entrega
            </a>
            <a href="#localizacao" className="transition hover:text-highlight">
              Localização
            </a>
          </nav>
          <a
            href={WA_PEDIR}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-highlight px-5 py-2.5 text-sm font-extrabold text-highlight-foreground transition hover:bg-highlight-hover"
          >
            Pedir no WhatsApp
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
          {/* Marca d'água da logo */}
          <img
            src={logoAmarela}
            alt=""
            aria-hidden="true"
            width={900}
            height={LOGO_HEIGHT}
            className="pointer-events-none absolute -right-24 -top-6 -z-10 h-auto w-[34rem] max-w-none -rotate-6 opacity-[0.07] sm:w-[44rem] lg:-right-32 lg:top-auto lg:-bottom-20 lg:w-[58rem]"
          />
          <div className="mx-auto grid max-w-6xl gap-20 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:items-center lg:py-24">
            <div className="lg:col-span-7">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-highlight/20 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-highlight">
                <span>Entrega no mesmo dia</span>
                <span>•</span>
                <span>Ribeirão Preto</span>
              </div>
              <h1 className="text-4xl font-extrabold leading-tight sm:text-6xl">
                Ração e cuidado que chegam <span className="text-highlight">hoje</span> na sua
                porta.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
                Linha completa para cães e gatos, rações medicamentosas e itens do dia a dia. Faça
                seu pedido direto pelo WhatsApp sem complicação.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={WA_PEDIR}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl bg-highlight px-7 py-4 text-base font-extrabold text-highlight-foreground transition hover:bg-highlight-hover"
                >
                  Peça pelo WhatsApp e receba hoje
                </a>
                <a
                  href="#localizacao"
                  className="inline-flex items-center justify-center rounded-xl border border-primary-foreground/25 bg-primary-foreground/10 px-7 py-4 text-base font-semibold text-primary-foreground transition hover:bg-primary-foreground/15"
                >
                  Ver endereço
                </a>
              </div>
            </div>

            <div className="relative lg:col-span-5">
              {/* Selo da marca */}
              <div className="absolute -top-12 right-3 z-10 flex size-28 rotate-6 items-center justify-center rounded-full bg-highlight p-3.5 shadow-xl ring-4 ring-primary sm:-top-14 sm:right-6 sm:size-32 lg:-right-4 lg:-top-16 lg:size-36">
                <img
                  src={logoEscura}
                  alt="Selo Ribeirão Mundo Pet"
                  width={900}
                  height={LOGO_HEIGHT}
                  className="h-auto w-full"
                />
              </div>
              <div className="rounded-[1.5rem] border-4 border-highlight bg-background p-7 text-foreground shadow-xl">
                <p className="text-xs font-extrabold uppercase tracking-widest text-primary">
                  Atendimento rápido
                </p>
                <h2 className="mt-2 text-2xl font-extrabold">Reposição sem correria</h2>
                <ul className="mt-5 space-y-3 text-sm font-medium text-foreground/85">
                  {destaques.map((item) => (
                    <li key={item.texto} className="flex items-start gap-2.5">
                      <span className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${item.cor}`} />
                      <span>{item.texto}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={WA_ESTOQUE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 block w-full rounded-xl bg-primary py-3.5 text-center text-sm font-bold text-primary-foreground transition hover:bg-primary-hover"
                >
                  Consultar estoque agora
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Categorias */}
        <section id="categorias" className="py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-widest text-primary">
                  Catálogo direto
                </p>
                <h2 className="mt-1 text-3xl font-extrabold sm:text-4xl">
                  O que você encontra aqui
                </h2>
              </div>
              <a
                href="https://www.instagram.com/ribeirao.mundopet/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold text-primary underline underline-offset-4"
              >
                Ver novidades no Instagram
              </a>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {categorias.map((cat) => (
                <div key={cat.titulo} className="rounded-2xl border border-primary/15 bg-card p-6">
                  <span
                    className={`inline-block rounded-lg px-3 py-1 text-xs font-extrabold ${cat.tagClass}`}
                  >
                    {cat.tag}
                  </span>
                  <h3 className="mt-4 text-xl font-extrabold text-primary">{cat.titulo}</h3>
                  <p className="mt-2 text-sm text-foreground/75">{cat.texto}</p>
                  <a
                    href={cat.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-sm font-bold text-primary hover:underline"
                  >
                    {cat.link}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Entrega e Localização */}
        <section id="entrega" className="border-t border-primary/15 bg-card py-20">
          <div
            id="localizacao"
            className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center"
          >
            <div>
              <p className="text-xs font-extrabold uppercase tracking-widest text-primary">
                Loja & Delivery
              </p>
              <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
                Avenida Independência, 3855
              </h2>
              <p className="mt-2 text-sm font-medium text-foreground/70">
                Jardim California • Ribeirão Preto - SP, 14026-150
              </p>

              <div className="mt-6 rounded-2xl bg-background p-6">
                <p className="text-sm font-bold text-primary">Como pedir em 1 minuto:</p>
                <ol className="mt-3 space-y-2 text-sm text-foreground/85">
                  <li>
                    1. Clique em <strong>Pedir no WhatsApp</strong> com a marca ou peso da ração.
                  </li>
                  <li>2. Confirme o valor e a janela de entrega no mesmo dia.</li>
                  <li>3. Receba em casa ou retire na loja.</li>
                </ol>
                <a
                  href={WA_ENTREGA}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex rounded-xl bg-highlight px-6 py-3 text-sm font-extrabold text-highlight-foreground hover:bg-highlight-hover"
                >
                  Iniciar pedido no WhatsApp
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-[1.5rem] border border-primary/20 shadow-xs">
              <iframe
                title="Mapa Ribeirão Mundo Pet"
                src="https://www.google.com/maps?q=Avenida+Independencia,+3855,+Ribeirao+Preto+-+SP&output=embed"
                width="100%"
                height={320}
                className="block border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>

      {/* Rodapé */}
      <footer className="bg-foreground px-4 py-10 text-center text-sm text-primary-foreground/70">
        <img
          src={logoAmarela}
          alt="Ribeirão Mundo Pet"
          width={900}
          height={LOGO_HEIGHT}
          loading="lazy"
          className="mx-auto mb-5 h-20 w-auto sm:h-24"
        />
        <p>© 2026 Ribeirão Mundo Pet • Ração em Ribeirão Preto - SP</p>
      </footer>
    </div>
  );
}
