import { AdminHeader } from '@/components/admin/AdminShell'
import { MessagesList } from '@/components/admin/MessagesList'
import { StatusTabs } from '@/components/admin/StatusTabs'
import { listMessages } from '@/lib/data/messages'

export default async function MensajesAdmin({ searchParams }: PageProps<'/admin/mensajes'>) {
  const sp = await searchParams
  const s = typeof sp.status === 'string' && ['inbox', 'new', 'archived', 'all'].includes(sp.status) ? sp.status : 'inbox'
  const messages = await listMessages(s === 'inbox' ? undefined : s)
  return (
    <>
      <AdminHeader title="Mensajes" subtitle="Consultas recibidas desde el formulario de contacto." />
      <StatusTabs
        base="/admin/mensajes"
        current={s}
        tabs={[
          { value: 'inbox', label: 'Bandeja' },
          { value: 'new', label: 'No leídos' },
          { value: 'archived', label: 'Archivados' },
          { value: 'all', label: 'Todos' },
        ]}
      />
      <MessagesList messages={messages} />
    </>
  )
}
