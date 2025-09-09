import { EquipmentDetail } from "@/components/equipment-detail"

interface EquipmentPageProps {
  params: {
    id: string
  }
}

export default function EquipmentPage({ params }: EquipmentPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-slate-800">
      <EquipmentDetail equipmentId={params.id} />
    </div>
  )
}
