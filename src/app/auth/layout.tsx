import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BookMarked, ListChecks, Star } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="auth-shell">
      <aside className="auth-side" aria-label="Apresentação do Anime Plays">
        <div className="auth-side-inner">
          <div className="auth-side-top">
            <Link href="/" className="brand" aria-label="Anime Plays, página inicial">
              <Image src="/logo.png" alt="" width={38} height={38} className="brand-mark" priority />
              <span className="brand-name">Anime<span>Plays</span></span>
            </Link>
            <Link href="/" className="auth-back">
              <ArrowLeft size={16} aria-hidden="true" />
              Voltar ao início
            </Link>
          </div>

          <div className="auth-side-center">
            <p className="auth-side-kicker">
              <span className="eyebrow-line" aria-hidden="true" />
              Seu diário pessoal
            </p>
            <h2 className="auth-side-title">
              Cada episódio conta na{" "}
              <span className="hl">sua história.</span>
            </h2>
            <p className="auth-side-desc">
              Organize o que você assiste, avalie seus favoritos e nunca perca de vista o próximo anime da sua lista.
            </p>

            <ul className="auth-perks" aria-label="Benefícios">
              <li className="auth-perk">
                <span className="auth-perk-icon" aria-hidden="true"><BookMarked size={18} /></span>
                <span>Registre o que você já assistiu</span>
              </li>
              <li className="auth-perk">
                <span className="auth-perk-icon" aria-hidden="true"><Star size={18} /></span>
                <span>Dê notas e acompanhe seus favoritos</span>
              </li>
              <li className="auth-perk">
                <span className="auth-perk-icon" aria-hidden="true"><ListChecks size={18} /></span>
                <span>Monte sua lista para ver depois</span>
              </li>
            </ul>
          </div>

          <div className="auth-side-footer" aria-hidden="true">
            <div className="auth-mini-card">
              <p className="auth-mini-label">Seu diário</p>
              <p className="auth-mini-value">124 animes</p>
            </div>
            <div className="auth-mini-card">
              <p className="auth-mini-label">Nota média</p>
              <p className="auth-mini-value">
                8.7
                <span className="stars">
                  <Star size={12} />
                  <Star size={12} />
                  <Star size={12} />
                  <Star size={12} />
                  <Star size={12} style={{ opacity: 0.35 }} />
                </span>
              </p>
            </div>
            <div className="auth-mini-card">
              <p className="auth-mini-label">Próximo da fila</p>
              <p className="auth-mini-value">Spy x Family</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="auth-main">
        {children}
      </main>
    </div>
  );
}
