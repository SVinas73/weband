import 'server-only'
import { randomBytes, scrypt as _scrypt, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'

type ScryptOpts = { N: number; r: number; p: number; maxmem: number }
const scrypt = promisify(_scrypt) as (pw: string, salt: Buffer, keylen: number, opts: ScryptOpts) => Promise<Buffer>

const SEP = '$'

/** Formato: scrypt$N$r$p$salt(b64url)$hash(b64url) — compatible con scripts/hash-password.mjs */
export async function hashPassword(password: string) {
  const N = 2 ** 15
  const r = 8
  const p = 1
  const salt = randomBytes(16)
  const hash = await scrypt(password.normalize('NFKC'), salt, 64, { N, r, p, maxmem: 128 * N * r * 2 })
  return ['scrypt', N, r, p, salt.toString('base64url'), hash.toString('base64url')].join(SEP)
}

// Hash ficticio: se verifica igual cuando no hay usuario, para no filtrar información por tiempos.
const DUMMY = ['scrypt', 32768, 8, 1, 'A'.repeat(22), 'A'.repeat(86)].join(SEP)

export async function verifyPassword(password: string, stored: string | null | undefined): Promise<boolean> {
  const parts = (stored || DUMMY).split(SEP)
  if (parts.length !== 6 || parts[0] !== 'scrypt') return false
  const [, Ns, rs, ps, saltB64, hashB64] = parts
  const N = Number(Ns)
  const r = Number(rs)
  const p = Number(ps)
  if (!Number.isInteger(N) || N < 2 ** 14 || N > 2 ** 20 || r < 1 || r > 32 || p < 1 || p > 16) return false
  const expected = Buffer.from(hashB64, 'base64url')
  const actual = await scrypt(password.normalize('NFKC'), Buffer.from(saltB64, 'base64url'), expected.length || 64, {
    N,
    r,
    p,
    maxmem: 128 * N * r * 2,
  })
  return !!stored && expected.length === actual.length && timingSafeEqual(expected, actual)
}
