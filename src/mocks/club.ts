/**
 * Reglas simuladas del Club. El saldo, las visitas y el nivel no se guardan: se calculan a partir
 * de las compras, así que una cancelación revierte sus puntos y devuelve los que se hayan usado.
 *
 * Niveles y porcentajes inspirados en el programa de Cinépolis (proyecto universitario, sin relación comercial).
 * Los beneficios distintos de los puntos son informativos: no cambian precios en este borrador.
 */
import type { ClubMembershipJson, ClubProgramJson } from '@/adapters/http/schemas'
import { dateInZone } from '@/shared/lib/datetime'
import { TIME_ZONE } from './fixtures'
import type { ClubMemberRecord, MockState, PurchaseRecord } from './store'

export const CLUB_LEVELS: ClubProgramJson['levels'] = [
  {
    code: 'fan', name: 'Fan', minVisits: 0, pointsPercent: 5,
    benefits: ['Tarjeta digital gratuita', 'Acumulas 5 % de tus compras en puntos', 'Pagas boletos y dulcería con tus puntos']
  },
  {
    code: 'fanatico', name: 'Fanático', minVisits: 12, pointsPercent: 10,
    benefits: [
      'Acumulas 10 % de tus compras en puntos', 'Precio especial en 3D, Macro XE, 4DX y Sala Junior',
      'Descuentos en dulcería', '2×1 durante el mes de tu cumpleaños'
    ]
  },
  {
    code: 'super-fanatico', name: 'Súper Fanático', minVisits: 24, pointsPercent: 10,
    benefits: ['Todos los beneficios de Fanático', 'Precio especial en salas VIP', 'Descuentos en combos VIP']
  }
]

/** Semestre como número consecutivo: enero-junio y julio-diciembre. */
function semesterOf(date: string) {
  return Number(date.slice(0, 4)) * 2 + (Number(date.slice(5, 7)) > 6 ? 1 : 0)
}

/** El nivel sale de las visitas del semestre en curso o del anterior, lo que sea mayor. */
function levelFor(visits: Map<number, Set<string>>, semester: number) {
  const count = Math.max(visits.get(semester)?.size ?? 0, visits.get(semester - 1)?.size ?? 0)
  return CLUB_LEVELS.findLast(level => count >= level.minVisits)!
}

function describe({ json }: PurchaseRecord) {
  return `${json.screening ? json.screening.movieTitle : 'Dulcería'} · ${json.complex.name}`
}

export function membershipOf(state: MockState, email: string, now: number): ClubMembershipJson | null {
  const member: ClubMemberRecord | undefined = state.clubMembers?.[email]
  if (!member) return null

  const records = Object.values(state.purchases)
    .filter(record => (record.email === email || record.clubEmail === email) && Date.parse(record.json.createdAt) >= member.joinedAt)
    .sort((a, b) => a.json.createdAt.localeCompare(b.json.createdAt))

  /** Una visita es un día con función comprada; varias compras del mismo día cuentan una vez. */
  const visits = new Map<number, Set<string>>()
  const movements: ClubMembershipJson['movements'] = []
  let balance = 0
  const move = (record: PurchaseRecord, points: number, description: string) => {
    balance += points
    movements.push({ purchaseId: record.json.id, at: record.json.createdAt, description, points: { amount: points, currency: 'MXN' } })
  }

  for (const record of records) {
    const { json } = record
    if (json.paidWithPoints) {
      // Los puntos se descuentan desde que el pago está en proceso, para no usarlos dos veces.
      if (record.clubEmail === email && (json.status === 'confirmed' || json.status === 'payment-pending')) {
        move(record, -json.totals.total.amount, `Canje: ${describe(record)}`)
      }
    }
    if (json.status !== 'confirmed') continue
    // El porcentaje es el del nivel que se tenía antes de esta compra. Lo pagado con puntos no acumula.
    if (!json.paidWithPoints && record.email === email) {
      const level = levelFor(visits, semesterOf(dateInZone(new Date(json.createdAt), TIME_ZONE)))
      const earned = Math.floor(json.totals.total.amount * level.pointsPercent / 100)
      if (earned > 0) move(record, earned, describe(record))
    }
    if (json.screening) {
      const day = dateInZone(new Date(json.screening.startsAt), TIME_ZONE)
      const semester = semesterOf(day)
      visits.set(semester, (visits.get(semester) ?? new Set()).add(day))
    }
  }

  const today = dateInZone(new Date(now), TIME_ZONE)
  const current = semesterOf(today)
  return {
    memberNumber: member.memberNumber, firstName: member.firstName, lastName: member.lastName,
    joinedAt: new Date(member.joinedAt).toISOString(),
    levelCode: levelFor(visits, current).code,
    visits: visits.get(current)?.size ?? 0,
    periodEnd: `${today.slice(0, 4)}-${current % 2 ? '12-31' : '06-30'}`,
    pointsBalance: { amount: Math.max(0, balance), currency: 'MXN' },
    movements: movements.reverse()
  }
}
