/**
 * Footer.tsx — Pie de página Caudal
 * Iconos Lucide. Sin emojis. Mención Inkbrand como crédito de demo.
 */

import { Globe, Share2, MapPin, Phone, Mail } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      role="contentinfo"
      style={{
        background: 'var(--color-dark)',
        borderTop: '1px solid var(--color-border)',
        paddingBlock: 'var(--s-xl)',
      }}
    >
      <div className="wrap">
        {/* Grid 3 columnas desktop / 1 mobile */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 'var(--s-lg)',
            marginBottom: 'var(--s-lg)',
          }}
        >
          {/* Columna 1: Marca */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-sm)' }}>
            <div
              style={{
                fontFamily: 'var(--font)',
                fontWeight: 700,
                fontSize: 'var(--t-xl)',
                letterSpacing: '-0.03em',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              Caudal
              <span
                aria-hidden="true"
                style={{
                  display: 'inline-block',
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  background: 'var(--color-result)',
                  marginBottom: '2px',
                }}
              />
            </div>
            <p
              className="status-line"
              style={{ maxWidth: '220px', lineHeight: 1.6 }}
            >
              operador: caudal · sector: valle grande · estado: activo
            </p>
            <p
              style={{
                fontFamily: 'var(--font-sec)',
                fontSize: 'var(--t-sm)',
                color: 'var(--color-muted)',
                maxWidth: '240px',
                marginTop: 'var(--s-xs)',
              }}
            >
              Expediciones en el Cañón del Atuel. San Rafael, Mendoza.
            </p>
          </div>

          {/* Columna 2: Contacto */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-sm)' }}>
            <h3
              style={{
                fontFamily: 'var(--font)',
                fontWeight: 600,
                fontSize: 'var(--t-sm)',
                color: 'var(--color-muted)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginBottom: 'var(--s-xs)',
              }}
            >
              Contacto
            </h3>
            <a
              href="tel:+542604000000"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                minHeight: '44px',
                color: 'var(--color-muted)',
                fontSize: 'var(--t-sm)',
                fontFamily: 'var(--font-sec)',
                transition: 'color var(--dur-fast)',
                textDecoration: 'underline',
                textDecorationColor: 'transparent',
                textUnderlineOffset: '3px',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLAnchorElement
                el.style.color = 'var(--color-text)'
                el.style.textDecorationColor = 'var(--color-process)'
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLAnchorElement
                el.style.color = 'var(--color-muted)'
                el.style.textDecorationColor = 'transparent'
              }}
            >
              <Phone size={15} aria-hidden="true" />
              +54 260 400-0000
            </a>
            <a
              href="mailto:reservas@caudal.com.ar"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                minHeight: '44px',
                color: 'var(--color-muted)',
                fontSize: 'var(--t-sm)',
                fontFamily: 'var(--font-sec)',
                transition: 'color var(--dur-fast)',
                textDecoration: 'underline',
                textDecorationColor: 'transparent',
                textUnderlineOffset: '3px',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLAnchorElement
                el.style.color = 'var(--color-text)'
                el.style.textDecorationColor = 'var(--color-process)'
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLAnchorElement
                el.style.color = 'var(--color-muted)'
                el.style.textDecorationColor = 'transparent'
              }}
            >
              <Mail size={15} aria-hidden="true" />
              reservas@caudal.com.ar
            </a>
            <p
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px',
                color: 'var(--color-muted)',
                fontSize: 'var(--t-sm)',
                fontFamily: 'var(--font-sec)',
              }}
            >
              <MapPin size={15} aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
              Ruta Provincial 173, acceso Cañón del Atuel, San Rafael, Mendoza
            </p>
          </div>

          {/* Columna 3: Redes */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-sm)' }}>
            <h3
              style={{
                fontFamily: 'var(--font)',
                fontWeight: 600,
                fontSize: 'var(--t-sm)',
                color: 'var(--color-muted)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginBottom: 'var(--s-xs)',
              }}
            >
              Seguinos
            </h3>
            <div style={{ display: 'flex', gap: 'var(--s-sm)' }}>
              {[
                { Icon: Globe, label: 'Instagram de Caudal', href: 'https://instagram.com/caudal.expediciones' },
                { Icon: Share2, label: 'Facebook de Caudal', href: 'https://facebook.com/caudal.expediciones' },
              ].map(({ Icon, label, href }) => (
                <a
                  key={href}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="touch-target"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '44px',
                    height: '44px',
                    color: 'var(--color-muted)',
                    border: '1px solid var(--color-border)',
                    transition: 'color var(--dur-fast), border-color var(--dur-fast)',
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement
                    el.style.color = 'var(--color-result)'
                    el.style.borderColor = 'var(--color-result)'
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement
                    el.style.color = 'var(--color-muted)'
                    el.style.borderColor = 'var(--color-border)'
                  }}
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              ))}
            </div>

            <p
              style={{
                fontFamily: 'var(--font-sec)',
                fontSize: 'var(--t-xs)',
                color: 'var(--color-muted)',
                marginTop: 'var(--s-sm)',
                lineHeight: 1.5,
              }}
            >
              Guías certificados FETRAM y FASA.
              <br />
              Habilitación Turismo Mendoza.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: '1px solid var(--color-border)',
            paddingTop: 'var(--s-md)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 'var(--s-sm)',
          }}
        >
          <p className="status-line">
            &copy; {year} Caudal Expediciones — datos ficticios, demo de outreach
          </p>
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--t-xs)',
              color: 'rgba(228, 228, 242, 0.35)',
            }}
          >
            Sitio demo por{' '}
            <a
              href="https://inkbrand.com.ar"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: 'var(--color-result)',
                textDecoration: 'underline',
                textUnderlineOffset: '2px',
              }}
            >
              Inkbrand
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
