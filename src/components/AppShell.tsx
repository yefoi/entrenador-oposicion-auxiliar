import { useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import type { AppView, TrainerSession } from '../domain/types'
import { Icon, type IconName } from './Icons'

interface AppShellProps {
  view: AppView
  onNavigate: (view: AppView) => void
  activeSession: TrainerSession | null
  children: ReactNode
}

const navigation: { id: AppView; label: string; icon: IconName }[] = [
  { id: 'dashboard', label: 'Inicio', icon: 'home' },
  { id: 'syllabus', label: 'Temario', icon: 'book' },
  { id: 'practice', label: 'Práctica', icon: 'play' },
  { id: 'minigames', label: 'Minijuegos', icon: 'grid' },
  { id: 'exam', label: 'Simulacro', icon: 'clipboard' },
  { id: 'reviews', label: 'Repasos', icon: 'refresh' },
  { id: 'statistics', label: 'Estadísticas', icon: 'chart' },
  { id: 'plan', label: 'Plan', icon: 'calendar' },
]

function getSessionView(session: TrainerSession): AppView {
  if (session.mode === 'minigame') return 'minigames'
  return session.mode === 'exam' ? 'exam' : 'practice'
}

export function AppShell({
  view,
  onNavigate,
  activeSession,
  children,
}: AppShellProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  useEffect(() => {
    document.scrollingElement?.scrollTo?.(0, 0)
  }, [view, activeSession?.id])

  useEffect(() => {
    if (!menuOpen) return
    document.body.classList.add('menu-open')
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.classList.remove('menu-open')
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const go = useCallback(
    (next: AppView) => {
      setMenuOpen(false)
      onNavigate(next)
    },
    [onNavigate],
  )

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Saltar al contenido
      </a>
      {menuOpen ? (
        <button
          aria-hidden="true"
          className="sidebar-backdrop"
          onClick={closeMenu}
          tabIndex={-1}
          type="button"
        />
      ) : null}
      <aside
        aria-label="Menú principal"
        className="sidebar"
        data-adsbygoogle-exclude="navigation"
        id="app-sidebar"
      >
        <div className="sidebar-head">
          <button
            className="brand"
            onClick={() => go('dashboard')}
            type="button"
          >
            <div className="brand-mark">
              <Icon name="target" size={24} />
            </div>
            <div>
              <strong>Plaza TAI</strong>
              <span className="brand-sub">
                entrenador AGE
                <span aria-hidden="true" className="flag-es" />
              </span>
            </div>
          </button>
          <button
            aria-label="Cerrar menú"
            className="sidebar-close"
            onClick={closeMenu}
            type="button"
          >
            <Icon name="close" />
          </button>
        </div>
        <div className="sidebar-rule" />
        <nav aria-label="Navegación principal" className="main-nav">
          {navigation.map((item) => (
            <button
              aria-current={view === item.id ? 'page' : undefined}
              className={`nav-item ${view === item.id ? 'is-active' : ''}`}
              key={item.id}
              onClick={() => go(item.id)}
              type="button"
            >
              <Icon name={item.icon} size={19} />
              <span>{item.label}</span>
              {item.id === 'reviews' && activeSession ? (
                <i className="nav-dot" />
              ) : null}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          {activeSession ? (
            <button
              className="resume-card"
              onClick={() => go(getSessionView(activeSession))}
              type="button"
            >
              <span className="resume-icon">
                <Icon name="clock" size={17} />
              </span>
              <span>
                <small>Sesión activa</small>
                <strong>
                  {activeSession.mode === 'exam'
                    ? 'Simulacro en curso'
                    : activeSession.mode === 'minigame'
                      ? 'Minijuego en curso'
                      : 'Práctica en curso'}
                </strong>
              </span>
              <Icon name="arrow" size={16} />
            </button>
          ) : (
            <div className="sidebar-tip">
              <span>
                La constancia gana
                <br />
                al improviso.
              </span>
            </div>
          )}
          <button
            aria-current={view === 'settings' ? 'page' : undefined}
            className={`nav-item ${view === 'settings' ? 'is-active' : ''}`}
            onClick={() => go('settings')}
            type="button"
          >
            <Icon name="settings" size={19} />
            <span>Ajustes</span>
          </button>
          <div className="local-badge">
            <span className="online-dot" /> Progreso local
          </div>
        </div>
      </aside>
      <div className="main-column">
        <header className="mobile-header">
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            ref={toggleRef}
            type="button"
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
          <div className="mobile-brand">
            <div className="brand-mark">
              <Icon name="target" size={20} />
            </div>
            <strong>Plaza TAI</strong>
            <span aria-hidden="true" className="flag-es" />
          </div>
          <button
            className="avatar"
            onClick={() => onNavigate('settings')}
            type="button"
            aria-label="Abrir ajustes"
          >
            <Icon name="user" size={18} />
          </button>
        </header>
        <main id="main-content" className="page-content">
          {children}
        </main>
        <footer className="app-footer">
          <nav aria-label="Recursos para preparar TAI" className="footer-resources">
            <a href="./convocatoria-tai-2026.html">Convocatoria TAI 2026</a>
            <a href="./temario-tai.html">Temario por bloques</a>
            <a href="./test-oposiciones-tai.html">Test TAI gratis</a>
            <a href="./simulacro-tai.html">Supuestos y simulacro</a>
            <a href="./calculadora-nota-tai.html">Calculadora de nota</a>
            <a href="./guia-tai.html">Plan de 16 semanas</a>
            <a href="./preguntas-frecuentes-tai.html">Preguntas frecuentes</a>
          </nav>
          <span>
            Banco propio de práctica · No oficial · Convocatoria 2026
          </span>
          <nav aria-label="Enlaces legales" className="footer-legal">
            <a href="./sobre-el-proyecto.html">Sobre el proyecto</a>
            <a href="./aviso-legal.html">Aviso legal</a>
            <a href="./privacidad.html">Privacidad</a>
            <a href="./cookies.html">Cookies</a>
          </nav>
          <div className="footer-badges">
            <a
              href="https://codehype.ai/product/plaza-tai?utm_source=codehype_badge"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://codehype.ai/badges/plaza-tai.svg?variant=find-us&v=20"
                alt="Destacado en CodeHype"
                width={180}
                height={65}
                loading="lazy"
                decoding="async"
              />
            </a>
            <a href="https://twelve.tools/" target="_blank" rel="noopener noreferrer nofollow">
              <img
                src="/twelve-tools.svg"
                alt="Directorio Twelve Tools"
                width={166}
                height={50}
                loading="lazy"
                decoding="async"
              />
            </a>
          </div>
        </footer>
      </div>
    </div>
  )
}
