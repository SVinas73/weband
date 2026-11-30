#!/usr/bin/env node
// Uso: npm run admin:hash -- "tu-contraseña-segura"
import { randomBytes, scryptSync } from 'node:crypto'

const pw = process.argv[2]
if (!pw || pw.length < 10) {
  console.error('Usá una contraseña de al menos 10 caracteres:\n  npm run admin:hash -- "mi-contraseña-segura"')
  process.exit(1)
}
const N = 2 ** 15
const r = 8
const p = 1
const salt = randomBytes(16)
const hash = scryptSync(pw.normalize('NFKC'), salt, 64, { N, r, p, maxmem: 128 * N * r * 2 })
const out = ['scrypt', N, r, p, salt.toString('base64url'), hash.toString('base64url')].join('$')
console.log('\nAgregá esta línea a tu .env.local (entre comillas simples):\n')
console.log(`ADMIN_PASSWORD_HASH='${out}'\n`)
