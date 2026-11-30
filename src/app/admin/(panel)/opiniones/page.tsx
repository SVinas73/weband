import { AdminHeader } from '@/components/admin/AdminShell'
import { ReviewsList } from '@/components/admin/ReviewsList'
import { StatusTabs } from '@/components/admin/StatusTabs'
import { listReviews } from '@/lib/data/reviews'

export default async function OpinionesAdmin({ searchParams }: PageProps<'/admin/opiniones'>) {
  const sp = await searchParams
  const s = typeof sp.status === 'string' && ['pending', 'approved', 'rejected', 'all'].includes(sp.status) ? sp.status : 'pending'
  const reviews = await listReviews(s)
  return (
    <>
      <AdminHeader title="Opiniones" subtitle="Moderá las opiniones antes de publicarlas en el sitio." />
      <StatusTabs
        base="/admin/opiniones"
        current={s}
        tabs={[
          { value: 'pending', label: 'Pendientes' },
          { value: 'approved', label: 'Publicadas' },
          { value: 'rejected', label: 'Rechazadas' },
          { value: 'all', label: 'Todas' },
        ]}
      />
      <ReviewsList reviews={reviews} />
    </>
  )
}
