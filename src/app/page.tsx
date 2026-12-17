import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookMarked,
  Check,
  Clock3,
  ListPlus,
  Sparkles,
  Star,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";

const features = [
  {
    icon: BookMarked,
    tone: "icon-pink",
    title: "Registre cada episódio",
    desc: "Monte seu diário pessoal com o que você está assistindo, já terminou ou quer revisitar. Tudo fica organizado em um só lugar.",
  },
  {
    icon: Star,
    tone: "icon-amber",
    title: "Avalie do seu jeito",
    desc: "Dê notas, marque favoritos e acompanhe sua evolução. Suas opiniões viram um histórico que faz sentido pra você.",
  },
  {
    icon: ListPlus,
    tone: "icon-violet",
    title: "Monte sua lista",
    desc: "Guarde os animes que quer ver depois e nunca mais perca aquela recomendação. Sua próxima maratona começa aqui.",
  },
];

const checklist = [
  {
    title: "Diário que acompanha seu ritmo",
    desc: "Registre rapidamente o que assistiu e veja seu progresso sem complicação.",
  },
  {
    title: "Notas e impressões que ficam",
    desc: "Avalie cada título e construa um histórico pessoal das suas histórias favoritas.",
  },
  {
    title: "Lista pronta para a próxima maratona",
    desc: "Salve o que quer ver depois e encontre fácil quando bater a vontade de assistir.",
  },
];

const previewItems = [
  {
    art: "🌸",
    tone: "thumb-a",
    title: "Frieren e a Jornada para o Além",
    meta: "Fantasia · 28 episódios",
    tags: ["Emocionante", "Aventura"],
    score: "9.8",
    status: "Assistindo",
    statusClass: "status-watching",
  },
  {
    art: "⚡",
    tone: "thumb-b",
    title: "Fullmetal Alchemist: Brotherhood",
    meta: "Ação · 64 episódios",
    tags: ["Épico", "Shounen"],
    score: "10",
    status: "Concluído",
    statusClass: "status-done",
  },
  {
    art: "🌙",
    tone: "thumb-c",
    title: "Spy x Family",
    meta: "Comédia · 37 episódios",
    tags: ["Leve", "Família"],
    score: "8.9",
    status: "Na lista",
    statusClass: "status-ptw",
  },
];

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <SiteHeader />

      <main id="conteudo">
        {/* Hero */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="eyebrow-line" aria-hidden="true" />
                Seu diário de animes
              </p>
              <h1 id="hero-title" className="hero-title">
                Cada anime merece um{" "}
                <span className="hl">lugar na sua história.</span>
              </h1>
              <p className="hero-lead">
                O Anime Plays é o seu espaço para registrar o que assistiu, dar notas, guardar impressões
                e montar a lista perfeita do que ver a seguir. Sem bagunça, no seu ritmo.
              </p>
              <div className="hero-actions">
                <Link href="/auth/sign-up" className="btn btn-primary">
                  Começar meu diário
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <a href="#como-funciona" className="btn btn-secondary">
                  Ver como funciona
                </a>
              </div>
              <div className="hero-proof">
                <div className="proof-item">
                  <span className="proof-icon" aria-hidden="true"><BookMarked size={16} /></span>
                  <span>Diário pessoal<br />organizado</span>
                </div>
                <div className="proof-item">
                  <span className="proof-icon" aria-hidden="true"><Star size={16} /></span>
                  <span>Notas e avaliações<br />do seu jeito</span>
                </div>
                <div className="proof-item">
                  <span className="proof-icon" aria-hidden="true"><Sparkles size={16} /></span>
                  <span>Lista para ver<br />quando quiser</span>
                </div>
              </div>
            </div>

            <div className="hero-visual" aria-hidden="true">
              <div className="hero-visual-glow" />
              <div className="mock-window">
                <div className="mock-topbar">
                  <span className="mock-dot" />
                  <span className="mock-dot" />
                  <span className="mock-dot" />
                  <span className="mock-topbar-title">meu-diário.animeplays</span>
                </div>
                <div className="mock-body">
                  <div className="mock-header">
                    <div>
                      <p className="mock-greeting">Bem-vindo de volta</p>
                      <h2 className="mock-title">Seu diário de animes</h2>
                    </div>
                    <span className="mock-pill">
                      <Sparkles size={12} />
                      Temporada ativa
                    </span>
                  </div>

                  <div className="mock-stats">
                    <div className="mock-stat">
                      <p className="mock-stat-label">Assistindo</p>
                      <p className="mock-stat-value pink">8</p>
                      <p className="mock-stat-note">em andamento</p>
                    </div>
                    <div className="mock-stat">
                      <p className="mock-stat-label">Concluídos</p>
                      <p className="mock-stat-value violet">124</p>
                      <p className="mock-stat-note">no seu diário</p>
                    </div>
                    <div className="mock-stat">
                      <p className="mock-stat-label">Nota média</p>
                      <p className="mock-stat-value amber">8.7</p>
                      <p className="mock-stat-note">suas avaliações</p>
                    </div>
                  </div>

                  <div className="mock-section-label">
                    <h3>Assistindo agora</h3>
                    <span>Ver todos</span>
                  </div>

                  <div className="anime-list">
                    <div className="anime-card">
                      <div className="anime-thumb thumb-a">
                        <span className="anime-thumb-art">🌸</span>
                      </div>
                      <div className="anime-info">
                        <p className="anime-title">Frieren e a Jornada para o Além</p>
                        <p className="anime-meta">
                          <span>Ep. 18 de 28</span>
                          <span className="dot" />
                          <span className="status-badge status-watching">Assistindo</span>
                        </p>
                      </div>
                      <div className="anime-rating">
                        <Star size={14} />
                        <span>9.8</span>
                      </div>
                    </div>

                    <div className="anime-card">
                      <div className="anime-thumb thumb-b">
                        <span className="anime-thumb-art">⚡</span>
                      </div>
                      <div className="anime-info">
                        <p className="anime-title">Fullmetal Alchemist: Brotherhood</p>
                        <p className="anime-meta">
                          <span>Completo</span>
                          <span className="dot" />
                          <span className="status-badge status-done">Concluído</span>
                        </p>
                      </div>
                      <div className="anime-rating">
                        <Star size={14} />
                        <span>10</span>
                      </div>
                    </div>

                    <div className="anime-card">
                      <div className="anime-thumb thumb-c">
                        <span className="anime-thumb-art">🌙</span>
                      </div>
                      <div className="anime-info">
                        <p className="anime-title">Spy x Family</p>
                        <p className="anime-meta">
                          <span>Temporada 2</span>
                          <span className="dot" />
                          <span className="status-badge status-ptw">Na lista</span>
                        </p>
                      </div>
                      <div className="anime-rating">
                        <Star size={14} />
                        <span>8.9</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="float-card float-card-rating">
                <div>
                  <p className="score-label">Sua avaliação</p>
                  <p className="big-score">9.8</p>
                </div>
                <div className="stars" aria-label="5 de 5 estrelas">
                  {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={14} />)}
                </div>
              </div>

              <div className="float-card float-card-list">
                <p className="float-list-title">Minha lista</p>
                <div className="float-list-item">
                  <span className="mini-check done"><Check size={11} /></span>
                  <span>Maratonar no fim de semana</span>
                </div>
                <div className="float-list-item">
                  <span className="mini-check pending">+</span>
                  <span>Descobrir algo novo</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="recursos" className="section features" aria-labelledby="features-title">
          <div className="container">
            <div className="section-head">
              <p className="section-kicker">
                <span className="eyebrow-line" aria-hidden="true" />
                Feito para fãs
              </p>
              <h2 id="features-title" className="section-title">Tudo o que seu diário precisa.</h2>
              <p className="section-lead">
                Simples de usar, gostoso de acompanhar. O Anime Plays reúne o essencial para você cuidar da sua jornada pelos animes.
              </p>
            </div>

            <div className="feature-grid">
              {features.map((f) => {
                const Icon = f.icon;
                return (
                  <article key={f.title} className="feature-card">
                    <div className={`feature-icon ${f.tone}`} aria-hidden="true">
                      <Icon size={24} />
                    </div>
                    <h3>{f.title}</h3>
                    <p>{f.desc}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Showcase */}
        <section id="como-funciona" className="section showcase" aria-labelledby="showcase-title">
          <div className="container showcase-grid">
            <div className="showcase-visual">
              <div className="showcase-panel">
                <div className="showcase-panel-header">
                  <div>
                    <p className="showcase-panel-title">Minha coleção</p>
                    <p className="showcase-panel-sub">Seus animes, do seu jeito</p>
                  </div>
                  <div className="showcase-tabs" aria-hidden="true">
                    <span className="showcase-tab active">Todos</span>
                    <span className="showcase-tab">Assistindo</span>
                    <span className="showcase-tab">Quero ver</span>
                  </div>
                </div>

                <div className="preview-list">
                  {previewItems.map((item) => (
                    <div key={item.title} className="preview-item">
                      <div className={`preview-thumb ${item.tone}`}>
                        <span className="anime-thumb-art">{item.art}</span>
                      </div>
                      <div className="preview-info">
                        <h4>{item.title}</h4>
                        <p>{item.meta}</p>
                        <div className="preview-tags">
                          <span className={`status-badge ${item.statusClass}`}>{item.status}</span>
                          {item.tags.map((t) => <span key={t} className="mini-tag">{t}</span>)}
                        </div>
                      </div>
                      <div className="preview-score">
                        <span className="num">{item.score}</span>
                        <span className="lbl">nota</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="showcase-copy">
              <p className="section-kicker">
                <span className="eyebrow-line" aria-hidden="true" />
                Simples e pessoal
              </p>
              <h2 id="showcase-title" className="section-title">Seu cantinho para organizar cada anime.</h2>
              <p className="section-lead">
                Chega de perder o fio da história. Com o Anime Plays você sabe exatamente onde parou, o que achou e o que vem a seguir.
              </p>

              <div className="check-list">
                {checklist.map((item) => (
                  <div key={item.title} className="check-item">
                    <span className="check-icon" aria-hidden="true"><Check size={15} /></span>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link href="/auth/sign-up" className="btn btn-primary">
                Criar minha conta
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-band" aria-labelledby="cta-title">
          <div className="container">
            <div className="cta-box">
              <div className="cta-copy">
                <p className="section-kicker" style={{ marginBottom: 16 }}>
                  <span className="eyebrow-line" aria-hidden="true" />
                  Comece hoje
                </p>
                <h2 id="cta-title">Pronto para montar seu diário de animes?</h2>
                <p>
                  Crie sua conta grátis e comece a registrar suas maratonas, notas e descobertas. Seu próximo anime favorito já está esperando.
                </p>
              </div>
              <div className="cta-actions">
                <Link href="/auth/sign-up" className="btn btn-primary">
                  Criar conta grátis
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link href="/auth/sign-in" className="btn btn-secondary">
                  Já tenho conta
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <Link href="/" className="brand" aria-label="Anime Plays">
              <Image src="/logo.png" alt="" width={38} height={38} className="brand-mark" />
              <span className="brand-name">Anime<span>Plays</span></span>
            </Link>
            <p className="footer-tagline">
              Seu diário pessoal de animes. Registre, avalie e descubra o que assistir a seguir.
            </p>
          </div>
          <nav className="footer-nav" aria-label="Rodapé">
            <a href="#recursos">Recursos</a>
            <a href="#como-funciona">Como funciona</a>
            <Link href="/auth/sign-in">Entrar</Link>
            <Link href="/auth/sign-up">Criar conta</Link>
          </nav>
          <div className="footer-meta">
            <span>© {new Date().getFullYear()} Anime Plays. Feito para fãs de anime.</span>
            <span className="inline-flex items-center gap-2">
              <Clock3 size={14} aria-hidden="true" />
              Organize sua próxima maratona.
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
