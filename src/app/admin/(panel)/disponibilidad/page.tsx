import { AdminHeader } from '@/components/admin/AdminShell'
import { AvailabilityEditor } from '@/components/admin/AvailabilityEditor'
import { BlocksManager } from '@/components/admin/BlocksManager'
import { getAvailabilitySettings } from '@/lib/data/settings'
import { listBlocks } from '@/lib/data/blocks'
import { now } from '@/lib/data/bookings'

export default async function DisponibilidadAdmin() {
  const today = now().date
  const [settings, blocks] = await Promise.all([getAvailabilitySettings(), listBlocks(today)])
  return (
    <>
      <AdminHeader title="Disponibilidad" subtitle="Horarios de atención, reglas de reserva y bloqueos." />
      <div className="space-y-6">
        <AvailabilityEditor initial={settings} />
        <BlocksManager blocks={blocks} today={today} />
      </div>
    </>
  )
}
