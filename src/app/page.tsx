"use client";

import Image from "next/image";
import { useState } from "react";
import { MessageCircle } from "lucide-react";

const navItems = [
  { label: "O nas", href: "#o-nas" },
  { label: "Serwis", href: "#serwis" },
  { label: "Cennik", href: "#cennik" },
  { label: "Galeria", href: "#galeria" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontakt", href: "#kontakt" },
];

const galleryItems = [
  {
    label: "Rozświetlony blond",
    tag: "Przed / Po",
    src: "/gallery-rozswietlony-blond.jpg",
  },
  {
    label: "Miękkie fale",
    tag: "Stylizacja",
    src: "/gallery-miekkie-fale.jpg",
  },
  {
    label: "Ciepły bronde",
    tag: "Przed / Po",
    src: "/gallery-cieply-bronde.jpg",
  },
  {
    label: "Klasyczny bob",
    tag: "Stylizacja",
    src: "/gallery-klasyczny-bob.jpg",
  },
  {
    label: "Gładkie włosy",
    tag: "Przed / Po",
    src: "/gallery-gladkie-wlosy.jpg",
  },
  {
    label: "Upięcie ślubne",
    tag: "Stylizacja",
    src: "/gallery-upiecie-slubne.jpg",
  },
];

const teamMembers = [
  {
    name: "Magda",
    role: "Head stylist & kolorystka",
    text: "Specjalizuje się w balayage, sombre i naturalnych przejściach kolorystycznych.",
    src: "/team-magda.jpg",
  },
  {
    name: "Kasia",
    role: "Stylistka fryzur okolicznościowych",
    text: "Tworzy trwałe upięcia ślubne i wieczorowe z dbałością o każdy detal.",
    src: "/team-kasia.jpg",
  },
  {
    name: "Ola",
    role: "Ekspert pielęgnacji",
    text: "Dobiera indywidualne terapie regenerujące i plan pielęgnacji domowej.",
    src: "/team-ola.jpg",
  },
];

export default function Home() {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top bar & nawigacja */}
      <header className="fixed inset-x-0 top-0 z-30 border-b border-[#f0ded0]/70 bg-[#fff9f5]/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-accent-soft)] text-sm font-semibold text-[var(--color-accent)]">
              SP
            </div>
            <div className="leading-tight">
              <p className="text-xs tracking-[0.32em] text-[var(--color-muted)] uppercase">
                Salon Piękna
              </p>
              <p className="text-sm font-semibold text-[var(--color-foreground)]">
                Hair & Beauty
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-7 text-xs font-medium tracking-[0.22em] text-[var(--color-muted)] uppercase md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative pb-1 transition hover:text-[var(--color-foreground)]"
              >
                <span>{item.label}</span>
                <span className="absolute inset-x-0 bottom-0 h-[2px] origin-center scale-x-0 rounded-full bg-[var(--color-accent)] transition group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <div className="hidden text-right text-xs text-[var(--color-muted)] sm:block">
              <p className="font-medium tracking-[0.2em] uppercase">
                Rezerwacje
              </p>
              <p className="mt-0.5 text-sm font-semibold text-[var(--color-foreground)]">
                +48 555 555 123
              </p>
            </div>
            <a
              href="https://booksy.com/"
              className="hidden rounded-full border border-[#e2cdbf] bg-white/80 px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[var(--color-muted)] shadow-sm transition hover:border-(--color-accent) hover:text-(--color-foreground) md:inline-flex"
            >
              Booksy
            </a>

            {/* Mobile menu button */}
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-full border border-[#e2cdbf] bg-white/70 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)] shadow-sm transition hover:bg-white md:hidden"
              onClick={() => setIsMobileNavOpen((open) => !open)}
            >
              {isMobileNavOpen ? "Zamknij" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile nav */}
      {isMobileNavOpen && (
        <div className="fixed inset-x-0 top-[56px] z-20 border-b border-[#f0ded0]/80 bg-[#fff9f5]/95 backdrop-blur md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-muted)]">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="py-1"
                onClick={() => setIsMobileNavOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#kontakt"
              className="mt-1 inline-flex items-center justify-center rounded-full bg-[var(--color-accent)] px-5 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white shadow-sm"
              onClick={() => setIsMobileNavOpen(false)}
            >
              Umów wizytę
            </a>
          </nav>
        </div>
      )}

      <main className="mx-auto max-w-6xl px-6 pb-24 pt-24 sm:pt-24">
        {/* HERO */}
        <section className="relative grid gap-10 py-10 sm:grid-cols-[1.4fr_1fr] sm:items-center">
          <div className="hero-shape" />
          <div className="space-y-7 pt-6 animate-fade-up-soft">
            <span className="badge-soft">
              Elegancja, która podkreśla Twoją urodę
            </span>
            <h1 className="text-4xl font-semibold tracking-tight text-[var(--color-foreground)] sm:text-[3.1rem] sm:leading-[1.05]">
              <span className="block mt-1">Bo zasługujesz,</span>
              <span className="block">aby lśnić każdego dnia.</span>
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
              Salon Piękna to kobiecy salon fryzjerski, w którym łączymy
              profesjonalną pielęgnację włosów z atmosferą małego rytuału
              piękna. Stawiamy na naturalne efekty, miękkie linie cięć i kolory
              dopasowane do Twojej urody.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="https://booksy.com/"
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                Zarezerwuj przez Booksy
              </a>
              <a href="#cennik" className="btn-outline">
                Poznaj ofertę
              </a>
            </div>

            <div className="flex flex-wrap gap-6 pt-5 text-xs text-[var(--color-muted)]">
              <div>
                <p className="font-semibold text-[var(--color-foreground)]">
                  12+ lat
                </p>
                <p>doświadczenia w pracy z włosami kobiet</p>
              </div>
              <div>
                <p className="font-semibold text-[var(--color-foreground)]">
                  Ponad 1 500
                </p>
                <p>zadowolonych klientek rocznie</p>
              </div>
              <div>
                <p className="font-semibold text-[var(--color-foreground)]">
                  Premium care
                </p>
                <p>produkty profesjonalne i pielęgnacja domowa</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto h-[360px] w-[280px] max-w-full animate-fade-up-soft-delayed sm:h-[430px] sm:w-[320px]">
            <div className="absolute inset-0 rounded-[46%] bg-gradient-to-b from-[#ffe8d7] via-[#fff7f2] to-white shadow-[0_30px_70px_rgba(43,27,18,0.18)]" />
            <div className="absolute inset-[18px] overflow-hidden rounded-[44%] border border-white/70 bg-[#fff9f5]">
              <Image
                src="/hero-salon-piekna.jpg"
                alt="Modelka z delikatnie pofalowanymi włosami w kobiecym salonie fryzjerskim"
                fill
                priority
                className="object-cover object-center"
              />
            </div>
            <div className="absolute inset-[26px] rounded-[40%] border border-[#f1dccf]/80" />

            <div className="card-soft absolute -left-10 top-10 max-w-[180px] text-xs animate-float-soft">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">
                Specjalnie dla Ciebie
              </p>
              <p className="mt-2 text-sm font-semibold text-[var(--color-foreground)]">
                Strzyżenia, koloryzacje i upięcia dopasowane do Twoich rysów
                twarzy.
              </p>
            </div>

            <div className="card-soft absolute -bottom-8 right-0 flex items-center gap-3 px-4 py-3 animate-fade-up-soft-late">
              <div className="h-10 w-10 rounded-full bg-[var(--color-accent-soft)]" />
              <div>
                <p className="text-xs font-semibold text-[var(--color-foreground)]">
                  Konsultacja stylistyczna
                </p>
                <p className="text-[0.68rem] text-[var(--color-muted)]">
                  Omówimy Twoje potrzeby zanim dotkniemy nożyczek.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Przerywnik 1 */}
        <section className="section-divider my-10 rounded-[2.5rem] bg-[#f8ece2] px-7 py-6 sm:my-14 sm:px-10 sm:py-7">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="section-title">Moment tylko dla Ciebie</p>
              <p className="mt-2 text-sm text-[var(--color-muted)] sm:text-base">
                Wierzymy, że wizyta u fryzjera powinna być małym rytuałem – z
                dobrą kawą, rozmową i chwilą oddechu od codzienności.
              </p>
            </div>
            <a href="#opinie" className="btn-outline">
              Zobacz, co mówią klientki
            </a>
          </div>
        </section>

        {/* O nas */}
        <section
          id="o-nas"
          className="section-alt grid gap-10 py-12 px-6 sm:grid-cols-[1.3fr_1fr]"
        >
          <div>
            <p className="section-title">O NAS</p>
            <h2 className="section-heading">
              Studio stworzone z myślą o kobiecych potrzebach.
            </h2>
            <p className="section-subtitle">
              Salon Piękna powstał z potrzeby stworzenia miejsca, w którym każda
              kobieta poczuje się zaopiekowana. Zespół doświadczonych stylistek
              łączy nowoczesne techniki koloryzacji z klasyczną elegancją i
              troską o kondycję włosów.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="card-soft hover-lift-soft">
                <p className="text-sm font-semibold text-[var(--color-foreground)]">
                  Indywidualne podejście
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--color-muted)]">
                  Zanim zaczniemy pracę, przeprowadzamy dokładną konsultację –
                  słuchamy, pytamy, proponujemy rozwiązania dopasowane do Twojej
                  urody i trybu życia.
                </p>
              </div>
              <div className="card-soft hover-lift-soft">
                <p className="text-sm font-semibold text-[var(--color-foreground)]">
                  Włosy w centrum uwagi
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--color-muted)]">
                  Pracujemy wyłącznie na sprawdzonych, profesjonalnych
                  produktach, dbając o kondycję włosów także po zabiegu.
                </p>
              </div>
            </div>
          </div>

          <div className="card-soft flex flex-col justify-between gap-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">
                Godziny otwarcia
              </p>
              <dl className="mt-3 space-y-1 text-sm text-[var(--color-foreground)]">
                <div className="flex justify-between">
                  <dt>Poniedziałek – Piątek</dt>
                  <dd className="text-[var(--color-muted)]">9:00 – 19:00</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Sobota</dt>
                  <dd className="text-[var(--color-muted)]">9:00 – 15:00</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Niedziela</dt>
                  <dd className="text-[var(--color-muted)]">zamknięte</dd>
                </div>
              </dl>
            </div>
            <div className="rounded-2xl bg-[#f8ece2]/80 px-5 py-4 text-xs text-[var(--color-muted)]">
              <p className="font-semibold text-[var(--color-foreground)]">
                Pierwsza wizyta?
              </p>
              <p className="mt-1">
                Zarezerwuj konsultację ze stylistką, a wspólnie zaplanujemy
                metamorfozę Twoich włosów krok po kroku.
              </p>
            </div>
          </div>
        </section>

        {/* Serwis / Usługi */}
        <section
          id="serwis"
          className="section-band my-10 px-6 py-12 animate-fade-up-soft"
        >
          <p className="section-title">Serwis</p>
          <h2 className="section-heading">
            Usługi, które pokochają Twoje włosy.
          </h2>
          <p className="section-subtitle">
            Od delikatnych strzyżeń po spektakularne kolory – oferujemy pełną
            opiekę nad włosami, zawsze z naciskiem na zdrowie i naturalne
            wykończenie.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="card-soft flex flex-col gap-3 hover-lift-soft">
              <p className="text-sm font-semibold text-[var(--color-foreground)]">
                Strzyżenie & stylizacja
              </p>
              <p className="text-xs text-[var(--color-muted)]">
                Precyzyjne cięcia, modelowanie, wygładzanie i stylizacje dzienne
                dopasowane do kształtu twarzy i struktury włosów.
              </p>
              <ul className="mt-1 space-y-1 text-xs text-[var(--color-muted)]">
                <li>• strzyżenie damskie z modelowaniem</li>
                <li>• stylizacja po koloryzacji</li>
                <li>• modelowanie okolicznościowe</li>
              </ul>
            </div>
            <div className="card-soft flex flex-col gap-3 hover-lift-soft">
              <p className="text-sm font-semibold text-[var(--color-foreground)]">
                Koloryzacja & rozświetlenia
              </p>
              <p className="text-xs text-[var(--color-muted)]">
                Balayage, sombre, refleksy, kolory jednolite – dobierane na
                podstawie typu urody, odcienia skóry i stylu życia.
              </p>
              <ul className="mt-1 space-y-1 text-xs text-[var(--color-muted)]">
                <li>• koloryzacja jednolita</li>
                <li>• balayage / sombre</li>
                <li>• odświeżenie koloru + tonowanie</li>
              </ul>
            </div>
            <div className="card-soft flex flex-col gap-3 hover-lift-soft">
              <p className="text-sm font-semibold text-[var(--color-foreground)]">
                Pielęgnacja & rytuały
              </p>
              <p className="text-xs text-[var(--color-muted)]">
                Zabiegi regenerujące, nawilżające i wygładzające, które
                przywracają blask i elastyczność włosom po zabiegach
                chemicznych.
              </p>
              <ul className="mt-1 space-y-1 text-xs text-[var(--color-muted)]">
                <li>• rytuały spa dla włosów</li>
                <li>• regeneracja po koloryzacji</li>
                <li>• pielęgnacja skóry głowy</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Przerywnik 2 */}
        <section className="section-divider my-12 rounded-[2.3rem] bg-[#1f1b19] px-7 py-7 text-[#f7eee8] sm:my-16 sm:px-10 sm:py-9">
          <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#f0d2b5]">
                Wieczorne stylizacje
              </p>
              <p className="mt-2 text-lg font-semibold tracking-tight sm:text-xl">
                Przygotowujesz się do ważnego wyjścia? Stworzymy fryzurę, która
                przetrwa całą noc – bez kompromisów.
              </p>
            </div>
            <a
              href="#kontakt"
              className="btn-primary bg-[#f0d2b5] text-[#1f1b19] hover:bg-[#e7c49e]"
            >
              Zarezerwuj termin na stylizację okolicznościową
            </a>
          </div>
        </section>

        {/* Oferty specjalne / pakiety */}
        <section
          id="oferty"
          className="section-band my-10 px-6 py-10 animate-fade-up-soft"
        >
          <p className="section-title">Oferty specjalne</p>
          <h2 className="section-heading">
            Pakiety stworzone z myślą o wyjątkowych momentach.
          </h2>
          <p className="section-subtitle">
            Wybierz gotowy pakiet lub potraktuj je jako inspirację – podczas
            konsultacji dopasujemy szczegóły do Twoich włosów i okazji.
          </p>
          <div className="mt-7 grid gap-5 lg:grid-cols-3">
            <div className="card-soft hover-lift-soft flex flex-col gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">
                Pakiet ślubny
              </p>
              <p className="text-sm font-semibold text-[var(--color-foreground)]">
                Fryzura próbna + pielęgnacja + fryzura w dniu ślubu
              </p>
              <p className="text-xs text-[var(--color-muted)]">
                Dla Panien Młodych, które chcą mieć pewność, że fryzura będzie
                spójna z całą stylizacją i przetrwa do samego końca.
              </p>
              <p className="text-xs font-semibold text-[var(--color-foreground)]">
                od 690 zł
              </p>
            </div>
            <div className="card-soft hover-lift-soft flex flex-col gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">
                Metamorfoza kolorystyczna
              </p>
              <p className="text-sm font-semibold text-[var(--color-foreground)]">
                Konsultacja + koloryzacja + pielęgnacja + strzyżenie
              </p>
              <p className="text-xs text-[var(--color-muted)]">
                Idealna, gdy chcesz odświeżyć swój wizerunek lub przejść z
                ciemnych włosów do jaśniejszych odcieni bez kompromisów dla
                kondycji włosów.
              </p>
              <p className="text-xs font-semibold text-[var(--color-foreground)]">
                od 560 zł
              </p>
            </div>
            <div className="card-soft hover-lift-soft flex flex-col gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">
                Wieczór dla włosów
              </p>
              <p className="text-sm font-semibold text-[var(--color-foreground)]">
                Rytuał spa + modelowanie + plan pielęgnacji domowej
              </p>
              <p className="text-xs text-[var(--color-muted)]">
                Dla kobiet, które potrzebują chwili oddechu – idealny prezent
                dla siebie lub bliskiej osoby.
              </p>
              <p className="text-xs font-semibold text-[var(--color-foreground)]">
                od 290 zł
              </p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--color-muted)]">
            <p>
              Podane ceny są orientacyjne – dokładną wycenę pakietu potwierdzimy
              podczas konsultacji przed wizytą.
            </p>
            <a
              href="https://booksy.com/"
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              Zarezerwuj pakiet w Booksy
            </a>
          </div>
        </section>

        {/* Cennik */}
        <section
          id="cennik"
          className="section-alt my-10 px-6 py-10 animate-fade-up-soft"
        >
          <p className="section-title">Cennik</p>
          <h2 className="section-heading">
            Przejrzyste ceny, bez niespodzianek.
          </h2>
          <p className="section-subtitle">
            Ceny mogą różnić się w zależności od długości i gęstości włosów –
            zawsze potwierdzamy koszt usługi przed rozpoczęciem wizyty.
          </p>
          <div className="mt-7 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="card-soft">
              <h3 className="text-sm font-semibold text-[var(--color-foreground)]">
                Kluczowe usługi
              </h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-baseline justify-between border-b border-[#f0ded0] pb-2">
                  <dt>Strzyżenie damskie + modelowanie</dt>
                  <dd className="font-semibold text-[var(--color-foreground)]">
                    od 160 zł
                  </dd>
                </div>
                <div className="flex items-baseline justify-between border-b border-[#f0ded0] pb-2">
                  <dt>Koloryzacja jednolita</dt>
                  <dd className="font-semibold text-[var(--color-foreground)]">
                    od 260 zł
                  </dd>
                </div>
                <div className="flex items-baseline justify-between border-b border-[#f0ded0] pb-2">
                  <dt>Balayage / sombre</dt>
                  <dd className="font-semibold text-[var(--color-foreground)]">
                    od 420 zł
                  </dd>
                </div>
                <div className="flex items-baseline justify-between border-b border-[#f0ded0] pb-2">
                  <dt>Regeneracja + pielęgnacja spa</dt>
                  <dd className="font-semibold text-[var(--color-foreground)]">
                    od 190 zł
                  </dd>
                </div>
                <div className="flex items-baseline justify-between">
                  <dt>Upięcie / fryzura okolicznościowa</dt>
                  <dd className="font-semibold text-[var(--color-foreground)]">
                    od 280 zł
                  </dd>
                </div>
              </dl>
            </div>

            <div className="space-y-4">
              <div className="card-soft hover-lift-soft">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">
                  Pakiety ślubne
                </p>
                <p className="mt-2 text-sm text-[var(--color-foreground)]">
                  Dla Panien Młodych oraz osób towarzyszących przygotowujemy
                  indywidualne pakiety obejmujące próbną fryzurę, pielęgnację
                  włosów oraz fryzurę w dniu ślubu.
                </p>
              </div>
              <div className="rounded-2xl border border-dashed border-[#e2cdbf] bg-[#fff7f2] px-5 py-4 text-xs text-[var(--color-muted)] hover-lift-soft">
                <p className="font-semibold text-[var(--color-foreground)]">
                  Uczennice i studentki –10%
                </p>
                <p className="mt-1">
                  Zniżka obowiązuje od poniedziałku do czwartku na strzyżenie i
                  koloryzację przy okazaniu ważnej legitymacji.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Galeria */}
        <section id="galeria" className="section-band my-12 px-6 py-12">
          <p className="section-title">Galeria</p>
          <h2 className="section-heading">Metamorfozy naszych klientek.</h2>
          <p className="section-subtitle">
            Delikatne rozjaśnienia, miękkie fale, klasyczne boby i długie,
            lśniące włosy – zobacz kilka efektów naszej pracy.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {galleryItems.map((item) => (
              <div
                key={item.label}
                className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-[#f8e2d0] shadow-[0_18px_40px_rgba(50,30,20,0.16)] hover-lift-soft"
              >
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  className="object-cover object-center transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/15 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-between p-4">
                  <span className="self-end rounded-full bg-white/90 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-[var(--color-muted)]">
                    {item.tag}
                  </span>
                  <div className="rounded-2xl bg-black/45 px-3 py-2 text-xs text-[#fef7f2] backdrop-blur-sm">
                    <p className="font-semibold">{item.label}</p>
                    <p className="text-[0.7rem] opacity-90">
                      Indywidualnie dobrana koloryzacja i pielęgnacja.
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Nasz zespół */}
        <section id="zespol" className="py-10 animate-fade-up-soft">
          <p className="section-title">Nasz zespół</p>
          <h2 className="section-heading">
            Stylistki, które słuchają i doradzają.
          </h2>
          <p className="section-subtitle">
            Zespół Salon Piękna tworzą doświadczone stylistki, które łączy
            miłość do pięknych włosów, szczegółów i kobiecej energii.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {teamMembers.map((person) => (
              <div
                key={person.name}
                className="card-soft hover-lift-soft flex flex-col gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="relative h-11 w-11 overflow-hidden rounded-full bg-[var(--color-accent-soft)]">
                    <Image
                      src={person.src}
                      alt={person.name}
                      fill
                      className="object-cover object-center"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-foreground)]">
                      {person.name}
                    </p>
                    <p className="text-[0.7rem] uppercase tracking-[0.18em] text-[var(--color-muted)]">
                      {person.role}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-[var(--color-muted)]">
                  {person.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Opinie */}
        <section id="opinie" className="py-12">
          <p className="section-title">Opinie</p>
          <h2 className="section-heading">Co mówią nasze klientki.</h2>
          <p className="section-subtitle">
            Najważniejsze jest dla nas to, abyś wyszła z salonu z uśmiechem – i
            fryzurą, w której czujesz się sobą.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              {
                name: "Anna",
                text: "Pierwszy raz ktoś tak dokładnie wytłumaczył mi, co będzie robił z moimi włosami. Efekt – naturalny blond, o jaki prosiłam od lat.",
              },
              {
                name: "Ewelina",
                text: "Na ślubie fryzura przetrwała od przygotowań do samego końca wesela. Zero spinek w trakcie i masa komplementów.",
              },
              {
                name: "Patrycja",
                text: "Cudowne miejsce, piękny wystrój i atmosfera. Zawsze wychodzę zrelaksowana, z wypielęgnowanymi włosami i dobrą kawą w ręku.",
              },
            ].map((opinion) => (
              <div key={opinion.name} className="card-soft flex flex-col gap-3">
                <p className="text-xs leading-relaxed text-[var(--color-muted)]">
                  “{opinion.text}”
                </p>
                <p className="text-sm font-semibold text-[var(--color-foreground)]">
                  {opinion.name}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section-alt my-12 px-6 py-10">
          <p className="section-title">FAQ</p>
          <h2 className="section-heading">Najczęściej zadawane pytania.</h2>
          <p className="section-subtitle">
            Masz wątpliwości przed wizytą? Sprawdź odpowiedzi na pytania, które
            słyszymy najczęściej.
          </p>
          <div className="mt-7 space-y-4">
            {[
              {
                q: "Ile wcześniej muszę zarezerwować wizytę?",
                a: "W tygodniu zazwyczaj znajdziemy termin w ciągu 3–5 dni. W soboty i okresach świątecznych warto zapisać się z wyprzedzeniem 2–3 tygodni.",
              },
              {
                q: "Czy koloryzacja zniszczy moje włosy?",
                a: "Pracujemy na profesjonalnych produktach i zawsze dobieramy zabiegi pielęgnacyjne do kondycji włosów. Jeśli są mocno zniszczone, możemy rozłożyć metamorfozę na kilka etapów.",
              },
              {
                q: "Czy mogę przyjść z dzieckiem lub osobą towarzyszącą?",
                a: "Tak, nasz salon jest przyjazny dla mam – mamy wygodną poczekalnię i napoje. Prosimy jedynie o informację przy rezerwacji.",
              },
            ].map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border border-[#f0ded0] bg-white/80 px-4 py-3 text-sm shadow-[0_10px_26px_rgba(40,25,16,0.05)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                  <span className="font-semibold text-[var(--color-foreground)]">
                    {item.q}
                  </span>
                  <span className="ml-3 flex h-6 w-6 items-center justify-center rounded-full border border-[#e2cdbf] text-xs text-[var(--color-muted)]">
                    +
                  </span>
                </summary>
                <p className="mt-2 text-xs leading-relaxed text-[var(--color-muted)]">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Przerywnik 3 */}
        <section className="section-divider my-12 rounded-[2.4rem] bg-[#f8ece2] px-7 py-7 sm:px-10 sm:py-9">
          <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="section-title">Kawa, muzyka, cisza</p>
              <p className="mt-2 text-sm text-[var(--color-muted)] sm:text-base">
                W trakcie wizyty możesz wybrać: rozmowę, relaks przy muzyce albo
                pełen spokój. To jest Twój czas – dopasujemy się do Ciebie.
              </p>
            </div>
            <div className="text-xs text-[var(--color-muted)]">
              <p className="font-semibold text-[var(--color-foreground)]">
                Zapytamy Cię o to już przy recepcji.
              </p>
              <p>Mały detal, który zmienia całą wizytę.</p>
            </div>
          </div>
        </section>

        {/* Kontakt */}
        <section
          id="kontakt"
          className="grid gap-10 py-10 md:grid-cols-[1.1fr_0.9fr]"
        >
          <div>
            <p className="section-title">Kontakt</p>
            <h2 className="section-heading">Umów swoją wizytę.</h2>
            <p className="section-subtitle">
              Zadzwoń, napisz lub skorzystaj z formularza – wrócimy do Ciebie z
              propozycją terminu w ciągu jednego dnia roboczego.
            </p>
            <div className="mt-6 space-y-4 text-sm text-[var(--color-foreground)]">
              <div>
                <p className="font-semibold">Telefon</p>
                <p className="text-[var(--color-muted)]">+48 555 555 123</p>
              </div>
              <div>
                <p className="font-semibold">E-mail</p>
                <p className="text-[var(--color-muted)]">
                  rezerwacje@salonpiekna.pl
                </p>
              </div>
              <div>
                <p className="font-semibold">Adres</p>
                <p className="text-[var(--color-muted)]">
                  ul. Kobieca 12/4, 00-000 Warszawa
                </p>
              </div>
            </div>
          </div>

          <div className="card-soft">
            <form className="space-y-4 text-sm">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[var(--color-muted)]">
                    Imię
                  </label>
                  <input
                    type="text"
                    placeholder="Twoje imię"
                    className="mt-1 w-full rounded-full border border-[#e6d2c4] bg-white/80 px-4 py-2 text-sm outline-none transition focus:border-[var(--color-accent)]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--color-muted)]">
                    Telefon
                  </label>
                  <input
                    type="tel"
                    placeholder="+48 ..."
                    className="mt-1 w-full rounded-full border border-[#e6d2c4] bg-white/80 px-4 py-2 text-sm outline-none transition focus:border-[var(--color-accent)]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--color-muted)]">
                  Typ usługi
                </label>
                <select className="mt-1 w-full rounded-full border border-[#e6d2c4] bg-white/80 px-4 py-2 text-sm outline-none transition focus:border-[var(--color-accent)]">
                  <option>Strzyżenie i modelowanie</option>
                  <option>Koloryzacja / rozświetlenia</option>
                  <option>Pielęgnacja i regeneracja</option>
                  <option>Upięcie / stylizacja okolicznościowa</option>
                  <option>Inne (opis w wiadomości)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--color-muted)]">
                  Wiadomość
                </label>
                <textarea
                  rows={3}
                  placeholder="Napisz nam, czego potrzebują Twoje włosy lub jakie terminy Ci odpowiadają."
                  className="mt-1 w-full rounded-2xl border border-[#e6d2c4] bg-white/80 px-4 py-2 text-sm outline-none transition focus:border-[var(--color-accent)]"
                />
              </div>
              <button type="submit" className="btn-primary w-full">
                Wyślij wiadomość
              </button>
              <p className="text-[0.68rem] leading-relaxed text-[var(--color-muted)]">
                Wysyłając formularz wyrażasz zgodę na kontakt w celu umówienia
                wizyty. Nie dodajemy Cię do żadnych newsletterów.
              </p>
            </form>
          </div>
        </section>
      </main>

      {/* Stopka */}
      <footer className="border-t border-[#f0ded0] bg-[#fff9f5] py-6 text-xs text-[var(--color-muted)]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Salon Piękna. Wszystkie prawa
            zastrzeżone.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#top"
              className="rounded-full border border-[#e2cdbf] px-3 py-1 text-[0.7rem] uppercase tracking-[0.18em] text-[var(--color-muted)]"
            >
              Do góry
            </a>
          </div>
        </div>
      </footer>

      {/* Floating Facebook / Messenger chat – delikatna ikonka z lucide */}
      <a
        href="https://m.me/twoj.salon.piekna"
        target="_blank"
        rel="noreferrer"
        aria-label="Napisz do Salon Piękna na Messengerze"
        className="fixed bottom-5 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-xs text-(--color-foreground) shadow-[0_10px_22px_rgba(0,0,0,0.14)] backdrop-blur-md ring-1 ring-[#e2cdbf]/80 transition hover:bg-white hover:shadow-[0_14px_30px_rgba(0,0,0,0.18)]"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-(--color-accent-soft) text-(--color-accent)">
          <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
        </span>
      </a>
    </div>
  );
}
