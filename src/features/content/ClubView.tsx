/**
 * Club: registro, tarjeta digital, nivel por visitas del semestre, puntos y beneficios.
 * La membresía queda ligada al correo con el que se inició sesión.
 */
import { useState, type CSSProperties, type FormEvent } from 'react'
import { Link } from 'react-router'
import { useQueryClient } from '@tanstack/react-query'
import StateView from '@/shared/ui/StateView'
import QrCode from '@/shared/ui/QrCode'
import { keys, useClubMembership, useClubProgram } from '@/app/queries'
import { useConfig, useServices } from '@/app/services'
import { useAppStore } from '@/app/stores/app'
import { toast } from '@/shared/feedback'
import { formatDate, formatDateTime } from '@/shared/lib/datetime'
import { formatPoints } from '@/shared/lib/money'
import { toApiError } from '@/shared/lib/errors'
import { errorMessage } from '@/shared/lib/messages'
import { cx } from '@/shared/lib/cx'
import type { ClubLevel, ClubMembership } from '@/domain/models'
import styles from './ClubView.module.css'

const STEPS = [
  { title: 'Regístrate gratis', text: 'Entra con tu correo y completa tus datos. Tu tarjeta digital se activa al momento.' },
  { title: 'Compra con tu correo', text: 'Cada compra confirmada con el correo de tu cuenta abona puntos, y cada día con función cuenta como una visita.' },
  { title: 'Usa tus puntos', text: 'Un punto vale $1. Cuando tu saldo cubre el total, puedes pagar boletos o dulcería con puntos.' }
]

export default function ClubView() {
  const config = useConfig()
  const email = useAppStore(state => state.session.email)
  const program = useClubProgram()
  const membership = useClubMembership()
  const member = membership.data ?? null
  const levels = program.data?.levels ?? []

  return (
    <div className="container page">
      <section className={styles.hero}>
        <p className="eyebrow">Club Cinépolis</p>
        <h1>{member ? `Hola, ${member.firstName}` : 'Más visitas, más beneficios'}</h1>
        <p>Tu nivel se calcula por tus visitas en el semestre. Mientras más vas al cine, más puntos y beneficios tienes.</p>
        {!email && config.features.accounts && (
          <Link to="/mi-cuenta?destino=club" className="btn btn-primary">Unirme o iniciar sesión</Link>
        )}
        {!email && !config.features.accounts && <p>El registro no está disponible por ahora.</p>}
      </section>

      <StateView loading={program.isPending || (Boolean(email) && membership.isPending)} error={program.error ?? membership.error} skeleton="block"
        onRetry={() => { void program.refetch(); void membership.refetch() }}>
        {member
          ? <MemberPanel member={member} levels={levels} />
          : email && <SignupForm email={email} />}

        <section className={styles.section} aria-labelledby="niveles">
          <h2 id="niveles">Niveles y beneficios</h2>
          <ul className={styles.levels} role="list">
            {levels.map((level, index) => {
              const current = member?.levelCode === level.code
              const next = levels[index + 1]
              return (
                <li key={level.code} className={cx(styles.level, current && styles.current)} style={{ '--n': index } as CSSProperties}>
                  {current && <span className="badge">Tu nivel</span>}
                  <h3>{level.name}</h3>
                  <p>{next ? `De ${level.minVisits} a ${next.minVisits - 1} visitas por semestre` : `${level.minVisits} visitas o más por semestre`}</p>
                  <strong>{level.pointsPercent} % de tus compras en puntos</strong>
                  <ul className={styles.benefits}>
                    {level.benefits.map(benefit => <li key={benefit}>{benefit}</li>)}
                  </ul>
                </li>
              )
            })}
          </ul>
        </section>

        <section className={styles.section} aria-labelledby="como-funciona">
          <h2 id="como-funciona">Cómo funciona</h2>
          <ol className={styles.steps}>
            {STEPS.map(step => <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p></li>)}
          </ol>
        </section>
        <p className={`muted ${styles.note}`}>
          Proyecto universitario inspirado en Club Cinépolis, sin relación con la empresa. Los puntos se abonan en cada compra;
          los precios especiales, descuentos y 2×1 del Club son informativos y todavía no se aplican al cobro.
        </p>
      </StateView>
    </div>
  )
}

function MemberPanel({ member, levels }: { member: ClubMembership; levels: ClubLevel[] }) {
  const index = Math.max(0, levels.findIndex(level => level.code === member.levelCode))
  const level = levels[index]
  const next = levels[index + 1]
  const missing = next ? Math.max(0, next.minVisits - member.visits) : 0

  return (
    <div className={styles.member}>
      <section className={styles.card} aria-label="Tarjeta digital">
        <div>
          <p className={styles.cardBrand}>Club Cinépolis</p>
          <p className={styles.cardLevel}>{level?.name}</p>
          <p>{member.firstName} {member.lastName}</p>
          <p className={styles.cardNumber}>{member.memberNumber.replace(/(.{4})(?=.)/g, '$1 ')}</p>
        </div>
        <div className={styles.qr}><QrCode value={`CPC1:${member.memberNumber}`} label="Código QR de tu tarjeta" /></div>
      </section>

      <section className={`card ${styles.stats}`} aria-label="Tu avance">
        <div>
          <p className="muted">Puntos disponibles</p>
          <p className={styles.big}>{formatPoints(member.pointsBalanceCents)}</p>
        </div>
        <div>
          <p className="muted">Visitas del semestre (termina el {formatDate(member.periodEnd, 'short')})</p>
          <p className={styles.big}>{member.visits}</p>
        </div>
        {next
          ? (
            <div className={styles.progress}>
              <progress max={next.minVisits} value={Math.min(member.visits, next.minVisits)} aria-label={`Avance hacia ${next.name}`} />
              <p>{missing ? `Te ${missing === 1 ? 'falta 1 visita' : `faltan ${missing} visitas`} para ser ${next.name}.` : `Ya cumples las visitas de ${next.name}.`}</p>
            </div>
          )
          : <p className={styles.progress}>Estás en el nivel más alto.</p>}
      </section>

      <section className={`card ${styles.movements}`} aria-labelledby="movimientos">
        <h2 id="movimientos">Movimientos de puntos</h2>
        {member.movements.length
          ? (
            <ul role="list">
              {member.movements.map(item => (
                <li key={`${item.purchaseId}-${item.pointsCents}`}>
                  <Link to={`/compras/${item.purchaseId}`}>{item.description}<small>{formatDateTime(item.at)}</small></Link>
                  <strong className={item.pointsCents < 0 ? styles.spent : styles.earned}>
                    {item.pointsCents > 0 ? '+' : ''}{formatPoints(item.pointsCents)}
                  </strong>
                </li>
              ))}
            </ul>
          )
          : <p className="muted">Aún no tienes movimientos. <Link to="/cartelera">Compra tus boletos</Link> con este correo para sumar puntos.</p>}
      </section>
    </div>
  )
}

function SignupForm({ email }: { email: string }) {
  const { club } = useServices()
  const queryClient = useQueryClient()
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [birthDate, setBirthDate] = useState('')
  const [accepted, setAccepted] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function join(event: FormEvent) {
    event.preventDefault()
    if (firstName.trim().length < 2 || lastName.trim().length < 2 || !birthDate) { setError('Completa tu nombre, apellido y fecha de nacimiento.'); return }
    if (!accepted) { setError('Acepta los términos para continuar.'); return }
    setBusy(true)
    setError('')
    try {
      queryClient.setQueryData(keys.club(email), await club.join({ firstName: firstName.trim(), lastName: lastName.trim(), birthDate }))
      toast('¡Ya eres parte del Club!')
    } catch (failure) {
      const apiError = toApiError(failure)
      setError(Object.values(apiError.fields)[0]?.[0] ?? errorMessage(apiError))
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className={`card ${styles.signup}`} aria-labelledby="registro">
      <h2 id="registro">Únete al Club</h2>
      <p className="muted">Tu membresía quedará ligada a <strong>{email}</strong>. El registro es gratuito.</p>
      <form noValidate onSubmit={event => void join(event)}>
        <label className="field"><span>Nombre</span>
          <input className="input" value={firstName} onChange={event => setFirstName(event.target.value)} autoComplete="given-name" required />
        </label>
        <label className="field"><span>Apellido</span>
          <input className="input" value={lastName} onChange={event => setLastName(event.target.value)} autoComplete="family-name" required />
        </label>
        <label className="field"><span>Fecha de nacimiento</span>
          <input className="input" type="date" value={birthDate} onChange={event => setBirthDate(event.target.value)} autoComplete="bday" required />
        </label>
        <label className={styles.terms}>
          <input type="checkbox" checked={accepted} onChange={event => setAccepted(event.target.checked)} required />
          <span>Acepto los <Link to="/legal/terminos" target="_blank">términos de uso</Link> y el <Link to="/legal/privacidad" target="_blank">aviso de privacidad</Link>.</span>
        </label>
        {error && <p className="field-error" role="alert">{error}</p>}
        <button type="submit" className="btn btn-primary" disabled={busy}>{busy ? 'Registrando…' : 'Crear mi tarjeta'}</button>
      </form>
    </section>
  )
}
