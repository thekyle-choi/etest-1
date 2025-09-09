"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Plus,
  Edit,
  Trash2,
  QrCode,
  Wrench,
  Lightbulb,
  AlertTriangle,
  MessageCircle,
  Home,
  Lock,
  Eye,
  EyeOff,
  Download,
  Save,
} from "lucide-react"
import Link from "next/link"

interface Equipment {
  id: string
  qr_code: string
  name: string
  model: string
  manual_url: string
  video_url: string
  description: string
  created_at?: string
  updated_at?: string
}

interface Knowhow {
  id: string
  title: string
  content: string
  category: string
  created_at?: string
  updated_at?: string
}

interface FailureCase {
  id: string
  title: string
  description: string
  solution: string
  severity: "low" | "medium" | "high"
  created_at?: string
  updated_at?: string
}

interface FAQ {
  id: string
  question: string
  answer: string
  created_at?: string
  updated_at?: string
}

export function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [authError, setAuthError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [saveStatus, setSaveStatus] = useState<string | null>(null)

  // 데이터 상태
  const [equipment, setEquipment] = useState<Equipment[]>([])
  const [knowhow, setKnowhow] = useState<Knowhow[]>([])
  const [failureCases, setFailureCases] = useState<FailureCase[]>([])
  const [faq, setFaq] = useState<FAQ[]>([])

  // 폼 상태
  const [editingEquipment, setEditingEquipment] = useState<Equipment | null>(null)
  const [editingKnowhow, setEditingKnowhow] = useState<Knowhow | null>(null)
  const [editingFailureCase, setEditingFailureCase] = useState<FailureCase | null>(null)
  const [editingFaq, setEditingFaq] = useState<FAQ | null>(null)

  // 다이얼로그 상태
  const [equipmentDialogOpen, setEquipmentDialogOpen] = useState(false)
  const [knowhowDialogOpen, setKnowhowDialogOpen] = useState(false)
  const [failureCaseDialogOpen, setFailureCaseDialogOpen] = useState(false)
  const [faqDialogOpen, setFaqDialogOpen] = useState(false)

  useEffect(() => {
    const savedAuth = localStorage.getItem("gs-menuai-admin-auth")
    if (savedAuth === "true") {
      setIsAuthenticated(true)
      loadData()
    }
  }, [])

  // 인증 처리
  const handleLogin = () => {
    // 간단한 패스워드 인증 (실제 환경에서는 더 안전한 방법 사용)
    if (password === "gs2024admin") {
      setIsAuthenticated(true)
      setAuthError("")
      localStorage.setItem("gs-menuai-admin-auth", "true")
      loadData()
    } else {
      setAuthError("잘못된 비밀번호입니다.")
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    localStorage.removeItem("gs-menuai-admin-auth")
    // 데이터도 초기화
    setEquipment([])
    setKnowhow([])
    setFailureCases([])
    setFaq([])
  }

  const loadData = () => {
    try {
      // 로컬 스토리지에서 데이터 로드
      const savedEquipment = localStorage.getItem("gs-menuai-equipment")
      const savedKnowhow = localStorage.getItem("gs-menuai-knowhow")
      const savedFailureCases = localStorage.getItem("gs-menuai-failure-cases")
      const savedFaq = localStorage.getItem("gs-menuai-faq")

      if (savedEquipment) {
        setEquipment(JSON.parse(savedEquipment))
      } else {
        // 초기 데모 데이터
        const demoEquipment: Equipment[] = [
          {
            id: "1",
            qr_code: "EASY_LASER_001",
            name: "Easy Laser 정렬 시스템",
            model: "E710",
            manual_url: "https://example.com/easy-laser-manual.pdf",
            video_url: "https://example.com/easy-laser-video.mp4",
            description: "Easy Laser 정밀 정렬 측정 장비",
            created_at: new Date().toISOString(),
          },
        ]
        setEquipment(demoEquipment)
        localStorage.setItem("gs-menuai-equipment", JSON.stringify(demoEquipment))
      }

      if (savedKnowhow) {
        setKnowhow(JSON.parse(savedKnowhow))
      } else {
        const demoKnowhow: Knowhow[] = [
          {
            id: "1",
            title: "그래프 측정 노하우",
            content: "결과 그래프가 뾰족하게 나올경우 그 부분 양쪽 2개정도 다 찍어서 완만한 그래프가 나오게 한다.",
            category: "측정",
            created_at: new Date().toISOString(),
          },
          {
            id: "2",
            title: "각도 조정 팁",
            content:
              "만약 각도가 너무 기울어져 기기 셋팅시 수평을 잡기가 어려울때는 값을 고정하여 나중에 계산할 수 있다.",
            category: "설정",
            created_at: new Date().toISOString(),
          },
        ]
        setKnowhow(demoKnowhow)
        localStorage.setItem("gs-menuai-knowhow", JSON.stringify(demoKnowhow))
      }

      if (savedFailureCases) {
        setFailureCases(JSON.parse(savedFailureCases))
      } else {
        const demoFailureCases: FailureCase[] = [
          {
            id: "1",
            title: "배터리 부족",
            description: "장비 전원이 켜지지 않거나 측정 중 꺼짐",
            solution: "배터리 충전 또는 교체 필요. 작업 전 배터리 상태 확인 권장",
            severity: "low",
            created_at: new Date().toISOString(),
          },
          {
            id: "2",
            title: "버튼 인식 오류",
            description: "버튼을 눌러도 반응하지 않음",
            solution: "버튼 주변 청소 후 재시도. 지속될 경우 A/S 문의",
            severity: "medium",
            created_at: new Date().toISOString(),
          },
        ]
        setFailureCases(demoFailureCases)
        localStorage.setItem("gs-menuai-failure-cases", JSON.stringify(demoFailureCases))
      }

      if (savedFaq) {
        setFaq(JSON.parse(savedFaq))
      } else {
        const demoFaq: FAQ[] = [
          {
            id: "1",
            question: "Easy Laser 장비의 정확도는 어느 정도인가요?",
            answer: "Easy Laser E710 모델의 경우 ±0.01mm의 높은 정확도를 제공합니다.",
            created_at: new Date().toISOString(),
          },
          {
            id: "2",
            question: "측정 전 준비사항은 무엇인가요?",
            answer: "배터리 충전 상태 확인, 측정면 청소, 장비 수평 조정이 필요합니다.",
            created_at: new Date().toISOString(),
          },
        ]
        setFaq(demoFaq)
        localStorage.setItem("gs-menuai-faq", JSON.stringify(demoFaq))
      }

      console.log("[v0] 관리자 데이터 로드 완료")
    } catch (error) {
      console.error("[v0] 데이터 로드 오류:", error)
    }
  }

  const showSaveStatus = (message: string, isError = false) => {
    setSaveStatus(message)
    setTimeout(() => setSaveStatus(null), 3000)
  }

  const saveEquipment = () => {
    if (!editingEquipment) return

    setIsLoading(true)
    try {
      let updatedEquipment: Equipment[]

      if (editingEquipment.id === "new") {
        const newEquipment = {
          ...editingEquipment,
          id: Date.now().toString(),
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }
        updatedEquipment = [...equipment, newEquipment]
      } else {
        updatedEquipment = equipment.map((item) =>
          item.id === editingEquipment.id ? { ...editingEquipment, updated_at: new Date().toISOString() } : item,
        )
      }

      setEquipment(updatedEquipment)
      localStorage.setItem("gs-menuai-equipment", JSON.stringify(updatedEquipment))

      setEditingEquipment(null)
      setEquipmentDialogOpen(false)
      showSaveStatus("장비 정보가 저장되었습니다.")
      console.log("[v0] 장비 저장 완료:", editingEquipment.name)
    } catch (error) {
      console.error("[v0] 장비 저장 오류:", error)
      showSaveStatus("저장 중 오류가 발생했습니다.", true)
    } finally {
      setIsLoading(false)
    }
  }

  const saveKnowhow = () => {
    if (!editingKnowhow) return

    setIsLoading(true)
    try {
      let updatedKnowhow: Knowhow[]

      if (editingKnowhow.id === "new") {
        const newKnowhow = {
          ...editingKnowhow,
          id: Date.now().toString(),
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }
        updatedKnowhow = [...knowhow, newKnowhow]
      } else {
        updatedKnowhow = knowhow.map((item) =>
          item.id === editingKnowhow.id ? { ...editingKnowhow, updated_at: new Date().toISOString() } : item,
        )
      }

      setKnowhow(updatedKnowhow)
      localStorage.setItem("gs-menuai-knowhow", JSON.stringify(updatedKnowhow))

      setEditingKnowhow(null)
      setKnowhowDialogOpen(false)
      showSaveStatus("노하우가 저장되었습니다.")
      console.log("[v0] 노하우 저장 완료:", editingKnowhow.title)
    } catch (error) {
      console.error("[v0] 노하우 저장 오류:", error)
      showSaveStatus("저장 중 오류가 발생했습니다.", true)
    } finally {
      setIsLoading(false)
    }
  }

  const saveFailureCase = () => {
    if (!editingFailureCase) return

    setIsLoading(true)
    try {
      let updatedFailureCases: FailureCase[]

      if (editingFailureCase.id === "new") {
        const newFailureCase = {
          ...editingFailureCase,
          id: Date.now().toString(),
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }
        updatedFailureCases = [...failureCases, newFailureCase]
      } else {
        updatedFailureCases = failureCases.map((item) =>
          item.id === editingFailureCase.id ? { ...editingFailureCase, updated_at: new Date().toISOString() } : item,
        )
      }

      setFailureCases(updatedFailureCases)
      localStorage.setItem("gs-menuai-failure-cases", JSON.stringify(updatedFailureCases))

      setEditingFailureCase(null)
      setFailureCaseDialogOpen(false)
      showSaveStatus("고장사례가 저장되었습니다.")
      console.log("[v0] 고장사례 저장 완료:", editingFailureCase.title)
    } catch (error) {
      console.error("[v0] 고장사례 저장 오류:", error)
      showSaveStatus("저장 중 오류가 발생했습니다.", true)
    } finally {
      setIsLoading(false)
    }
  }

  const saveFaq = () => {
    if (!editingFaq) return

    setIsLoading(true)
    try {
      let updatedFaq: FAQ[]

      if (editingFaq.id === "new") {
        const newFaq = {
          ...editingFaq,
          id: Date.now().toString(),
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }
        updatedFaq = [...faq, newFaq]
      } else {
        updatedFaq = faq.map((item) =>
          item.id === editingFaq.id ? { ...editingFaq, updated_at: new Date().toISOString() } : item,
        )
      }

      setFaq(updatedFaq)
      localStorage.setItem("gs-menuai-faq", JSON.stringify(updatedFaq))

      setEditingFaq(null)
      setFaqDialogOpen(false)
      showSaveStatus("FAQ가 저장되었습니다.")
      console.log("[v0] FAQ 저장 완료:", editingFaq.question.substring(0, 30) + "...")
    } catch (error) {
      console.error("[v0] FAQ 저장 오류:", error)
      showSaveStatus("저장 중 오류가 발생했습니다.", true)
    } finally {
      setIsLoading(false)
    }
  }

  const deleteEquipment = (id: string) => {
    const updatedEquipment = equipment.filter((item) => item.id !== id)
    setEquipment(updatedEquipment)
    localStorage.setItem("gs-menuai-equipment", JSON.stringify(updatedEquipment))
    showSaveStatus("장비가 삭제되었습니다.")
    console.log("[v0] 장비 삭제 완료:", id)
  }

  const deleteKnowhow = (id: string) => {
    const updatedKnowhow = knowhow.filter((item) => item.id !== id)
    setKnowhow(updatedKnowhow)
    localStorage.setItem("gs-menuai-knowhow", JSON.stringify(updatedKnowhow))
    showSaveStatus("노하우가 삭제되었습니다.")
    console.log("[v0] 노하우 삭제 완료:", id)
  }

  const deleteFailureCase = (id: string) => {
    const updatedFailureCases = failureCases.filter((item) => item.id !== id)
    setFailureCases(updatedFailureCases)
    localStorage.setItem("gs-menuai-failure-cases", JSON.stringify(updatedFailureCases))
    showSaveStatus("고장사례가 삭제되었습니다.")
    console.log("[v0] 고장사례 삭제 완료:", id)
  }

  const deleteFaq = (id: string) => {
    const updatedFaq = faq.filter((item) => item.id !== id)
    setFaq(updatedFaq)
    localStorage.setItem("gs-menuai-faq", JSON.stringify(updatedFaq))
    showSaveStatus("FAQ가 삭제되었습니다.")
    console.log("[v0] FAQ 삭제 완료:", id)
  }

  const generateQRCode = (qrCode: string) => {
    try {
      // QR코드 생성 URL (실제 QR코드 생성 서비스 사용)
      const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(qrCode)}`

      // 새 창에서 QR코드 이미지 열기
      const newWindow = window.open("", "_blank")
      if (newWindow) {
        newWindow.document.write(`
          <html>
            <head><title>QR Code: ${qrCode}</title></head>
            <body style="display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; margin: 0; font-family: Arial, sans-serif;">
              <h2>QR Code: ${qrCode}</h2>
              <img src="${qrUrl}" alt="QR Code" style="border: 1px solid #ccc; padding: 20px; background: white;" />
              <p style="margin-top: 20px;">
                <a href="${qrUrl}" download="qr-${qrCode}.png" style="background: #007bff; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">다운로드</a>
              </p>
            </body>
          </html>
        `)
      }

      console.log("[v0] QR코드 생성:", qrCode)
      showSaveStatus("QR코드가 생성되었습니다.")
    } catch (error) {
      console.error("[v0] QR코드 생성 오류:", error)
      showSaveStatus("QR코드 생성 중 오류가 발생했습니다.", true)
    }
  }

  const exportData = () => {
    try {
      const exportData = {
        equipment,
        knowhow,
        failureCases,
        faq,
        exportedAt: new Date().toISOString(),
      }

      const dataStr = JSON.stringify(exportData, null, 2)
      const dataBlob = new Blob([dataStr], { type: "application/json" })

      const link = document.createElement("a")
      link.href = URL.createObjectURL(dataBlob)
      link.download = `gs-menuai-backup-${new Date().toISOString().split("T")[0]}.json`
      link.click()

      showSaveStatus("데이터가 내보내기되었습니다.")
      console.log("[v0] 데이터 내보내기 완료")
    } catch (error) {
      console.error("[v0] 데이터 내보내기 오류:", error)
      showSaveStatus("데이터 내보내기 중 오류가 발생했습니다.", true)
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "destructive"
      case "medium":
        return "default"
      case "low":
        return "secondary"
      default:
        return "default"
    }
  }

  const getSeverityText = (severity: string) => {
    switch (severity) {
      case "high":
        return "높음"
      case "medium":
        return "보통"
      case "low":
        return "낮음"
      default:
        return "보통"
    }
  }

  // 로그인 화면
  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-md">
        <Card className="bg-white dark:bg-gray-800 shadow-lg">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-4">
              <Lock className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <CardTitle className="text-2xl">GS MENUAI 관리자</CardTitle>
            <p className="text-gray-600 dark:text-gray-400">관리자 권한이 필요합니다</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password">비밀번호</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleLogin()}
                  placeholder="관리자 비밀번호를 입력하세요"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            {authError && (
              <Alert variant="destructive">
                <AlertDescription>{authError}</AlertDescription>
              </Alert>
            )}

            <Button onClick={handleLogin} className="w-full" size="lg">
              로그인
            </Button>

            <div className="text-center">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <Home className="mr-2 h-4 w-4" />
                  홈으로 돌아가기
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-6 max-w-6xl">
      {/* 헤더 */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">GS MENUAI 관리자</h1>
            <p className="text-gray-600 dark:text-gray-400">장비 매뉴얼 및 지식 관리 시스템</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={exportData}>
              <Download className="mr-2 h-4 w-4" />
              데이터 내보내기
            </Button>
            <Link href="/">
              <Button variant="outline">
                <Home className="mr-2 h-4 w-4" />
                홈으로
              </Button>
            </Link>
            <Button variant="outline" onClick={handleLogout}>
              로그아웃
            </Button>
          </div>
        </div>

        {saveStatus && (
          <Alert className="mb-4">
            <Save className="h-4 w-4" />
            <AlertDescription>{saveStatus}</AlertDescription>
          </Alert>
        )}

        {/* 통계 카드 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="bg-white dark:bg-gray-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">장비</p>
                  <p className="text-2xl font-bold">{equipment.length}</p>
                </div>
                <Wrench className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">노하우</p>
                  <p className="text-2xl font-bold">{knowhow.length}</p>
                </div>
                <Lightbulb className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">고장사례</p>
                  <p className="text-2xl font-bold">{failureCases.length}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">FAQ</p>
                  <p className="text-2xl font-bold">{faq.length}</p>
                </div>
                <MessageCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* 탭 컨텐츠 */}
      <Tabs defaultValue="equipment" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-white dark:bg-gray-800 border shadow-sm">
          <TabsTrigger value="equipment" className="flex items-center gap-2">
            <Wrench className="h-4 w-4" />
            장비 관리
          </TabsTrigger>
          <TabsTrigger value="knowhow" className="flex items-center gap-2">
            <Lightbulb className="h-4 w-4" />
            노하우 관리
          </TabsTrigger>
          <TabsTrigger value="failures" className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4" />
            고장사례 관리
          </TabsTrigger>
          <TabsTrigger value="faq" className="flex items-center gap-2">
            <MessageCircle className="h-4 w-4" />
            FAQ 관리
          </TabsTrigger>
        </TabsList>

        {/* 장비 관리 탭 */}
        <TabsContent value="equipment" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">장비 관리</h2>
            <Dialog open={equipmentDialogOpen} onOpenChange={setEquipmentDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  onClick={() => {
                    setEditingEquipment({
                      id: "new",
                      qr_code: "",
                      name: "",
                      model: "",
                      manual_url: "",
                      video_url: "",
                      description: "",
                    })
                  }}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  장비 추가
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>{editingEquipment?.id === "new" ? "새 장비 추가" : "장비 수정"}</DialogTitle>
                  <DialogDescription>장비 정보를 입력하세요.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="qr_code">QR 코드</Label>
                      <Input
                        id="qr_code"
                        value={editingEquipment?.qr_code || ""}
                        onChange={(e) =>
                          setEditingEquipment(
                            editingEquipment ? { ...editingEquipment, qr_code: e.target.value } : null,
                          )
                        }
                        placeholder="EASY_LASER_001"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="model">모델</Label>
                      <Input
                        id="model"
                        value={editingEquipment?.model || ""}
                        onChange={(e) =>
                          setEditingEquipment(editingEquipment ? { ...editingEquipment, model: e.target.value } : null)
                        }
                        placeholder="E710"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="name">장비명</Label>
                    <Input
                      id="name"
                      value={editingEquipment?.name || ""}
                      onChange={(e) =>
                        setEditingEquipment(editingEquipment ? { ...editingEquipment, name: e.target.value } : null)
                      }
                      placeholder="Easy Laser 정렬 시스템"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">설명</Label>
                    <Textarea
                      id="description"
                      value={editingEquipment?.description || ""}
                      onChange={(e) =>
                        setEditingEquipment(
                          editingEquipment ? { ...editingEquipment, description: e.target.value } : null,
                        )
                      }
                      placeholder="장비에 대한 설명을 입력하세요"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="manual_url">매뉴얼 URL</Label>
                      <Input
                        id="manual_url"
                        value={editingEquipment?.manual_url || ""}
                        onChange={(e) =>
                          setEditingEquipment(
                            editingEquipment ? { ...editingEquipment, manual_url: e.target.value } : null,
                          )
                        }
                        placeholder="https://example.com/manual.pdf"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="video_url">영상 URL</Label>
                      <Input
                        id="video_url"
                        value={editingEquipment?.video_url || ""}
                        onChange={(e) =>
                          setEditingEquipment(
                            editingEquipment ? { ...editingEquipment, video_url: e.target.value } : null,
                          )
                        }
                        placeholder="https://example.com/video.mp4"
                      />
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setEquipmentDialogOpen(false)} disabled={isLoading}>
                    취소
                  </Button>
                  <Button onClick={saveEquipment} disabled={isLoading}>
                    {isLoading ? "저장 중..." : "저장"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-4">
            {equipment.map((item) => (
              <Card key={item.id} className="bg-white dark:bg-gray-800">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{item.name}</CardTitle>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{item.description}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">QR: {item.qr_code}</Badge>
                      <Badge variant="outline">모델: {item.model}</Badge>
                      <Button variant="ghost" size="sm" onClick={() => generateQRCode(item.qr_code)}>
                        <QrCode className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setEditingEquipment(item)
                          setEquipmentDialogOpen(true)
                        }}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => deleteEquipment(item.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* 노하우 관리 탭 */}
        <TabsContent value="knowhow" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">노하우 관리</h2>
            <Dialog open={knowhowDialogOpen} onOpenChange={setKnowhowDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  onClick={() => {
                    setEditingKnowhow({
                      id: "new",
                      title: "",
                      content: "",
                      category: "",
                    })
                  }}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  노하우 추가
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>{editingKnowhow?.id === "new" ? "새 노하우 추가" : "노하우 수정"}</DialogTitle>
                  <DialogDescription>노하우 정보를 입력하세요.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="knowhow_title">제목</Label>
                      <Input
                        id="knowhow_title"
                        value={editingKnowhow?.title || ""}
                        onChange={(e) =>
                          setEditingKnowhow(editingKnowhow ? { ...editingKnowhow, title: e.target.value } : null)
                        }
                        placeholder="노하우 제목"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="knowhow_category">카테고리</Label>
                      <Select
                        value={editingKnowhow?.category || ""}
                        onValueChange={(value) =>
                          setEditingKnowhow(editingKnowhow ? { ...editingKnowhow, category: value } : null)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="카테고리 선택" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="측정">측정</SelectItem>
                          <SelectItem value="설정">설정</SelectItem>
                          <SelectItem value="조작">조작</SelectItem>
                          <SelectItem value="협업">협업</SelectItem>
                          <SelectItem value="유지보수">유지보수</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="knowhow_content">내용</Label>
                    <Textarea
                      id="knowhow_content"
                      value={editingKnowhow?.content || ""}
                      onChange={(e) =>
                        setEditingKnowhow(editingKnowhow ? { ...editingKnowhow, content: e.target.value } : null)
                      }
                      placeholder="노하우 내용을 입력하세요"
                      className="min-h-[120px]"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setKnowhowDialogOpen(false)} disabled={isLoading}>
                    취소
                  </Button>
                  <Button onClick={saveKnowhow} disabled={isLoading}>
                    {isLoading ? "저장 중..." : "저장"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-4">
            {knowhow.map((item) => (
              <Card key={item.id} className="bg-white dark:bg-gray-800">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <CardTitle className="text-lg">{item.title}</CardTitle>
                        <Badge variant="secondary">{item.category}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{item.content}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setEditingKnowhow(item)
                          setKnowhowDialogOpen(true)
                        }}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => deleteKnowhow(item.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* 고장사례 관리 탭 */}
        <TabsContent value="failures" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">고장사례 관리</h2>
            <Dialog open={failureCaseDialogOpen} onOpenChange={setFailureCaseDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  onClick={() => {
                    setEditingFailureCase({
                      id: "new",
                      title: "",
                      description: "",
                      solution: "",
                      severity: "medium",
                    })
                  }}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  고장사례 추가
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>{editingFailureCase?.id === "new" ? "새 고장사례 추가" : "고장사례 수정"}</DialogTitle>
                  <DialogDescription>고장사례 정보를 입력하세요.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="failure_title">제목</Label>
                      <Input
                        id="failure_title"
                        value={editingFailureCase?.title || ""}
                        onChange={(e) =>
                          setEditingFailureCase(
                            editingFailureCase ? { ...editingFailureCase, title: e.target.value } : null,
                          )
                        }
                        placeholder="고장사례 제목"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="failure_severity">심각도</Label>
                      <Select
                        value={editingFailureCase?.severity || "medium"}
                        onValueChange={(value: "low" | "medium" | "high") =>
                          setEditingFailureCase(editingFailureCase ? { ...editingFailureCase, severity: value } : null)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="심각도 선택" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">낮음</SelectItem>
                          <SelectItem value="medium">보통</SelectItem>
                          <SelectItem value="high">높음</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="failure_description">증상</Label>
                    <Textarea
                      id="failure_description"
                      value={editingFailureCase?.description || ""}
                      onChange={(e) =>
                        setEditingFailureCase(
                          editingFailureCase ? { ...editingFailureCase, description: e.target.value } : null,
                        )
                      }
                      placeholder="고장 증상을 입력하세요"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="failure_solution">해결방법</Label>
                    <Textarea
                      id="failure_solution"
                      value={editingFailureCase?.solution || ""}
                      onChange={(e) =>
                        setEditingFailureCase(
                          editingFailureCase ? { ...editingFailureCase, solution: e.target.value } : null,
                        )
                      }
                      placeholder="해결방법을 입력하세요"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setFailureCaseDialogOpen(false)} disabled={isLoading}>
                    취소
                  </Button>
                  <Button onClick={saveFailureCase} disabled={isLoading}>
                    {isLoading ? "저장 중..." : "저장"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-4">
            {failureCases.map((item) => (
              <Card key={item.id} className="bg-white dark:bg-gray-800">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <CardTitle className="text-lg">{item.title}</CardTitle>
                        <Badge variant={getSeverityColor(item.severity)}>
                          심각도: {getSeverityText(item.severity)}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">증상:</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{item.description}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">해결방법:</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{item.solution}</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setEditingFailureCase(item)
                          setFailureCaseDialogOpen(true)
                        }}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => deleteFailureCase(item.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* FAQ 관리 탭 */}
        <TabsContent value="faq" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">FAQ 관리</h2>
            <Dialog open={faqDialogOpen} onOpenChange={setFaqDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  onClick={() => {
                    setEditingFaq({
                      id: "new",
                      question: "",
                      answer: "",
                    })
                  }}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  FAQ 추가
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>{editingFaq?.id === "new" ? "새 FAQ 추가" : "FAQ 수정"}</DialogTitle>
                  <DialogDescription>FAQ 정보를 입력하세요.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="faq_question">질문</Label>
                    <Textarea
                      id="faq_question"
                      value={editingFaq?.question || ""}
                      onChange={(e) => setEditingFaq(editingFaq ? { ...editingFaq, question: e.target.value } : null)}
                      placeholder="자주 묻는 질문을 입력하세요"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="faq_answer">답변</Label>
                    <Textarea
                      id="faq_answer"
                      value={editingFaq?.answer || ""}
                      onChange={(e) => setEditingFaq(editingFaq ? { ...editingFaq, answer: e.target.value } : null)}
                      placeholder="답변을 입력하세요"
                      className="min-h-[120px]"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setFaqDialogOpen(false)} disabled={isLoading}>
                    취소
                  </Button>
                  <Button onClick={saveFaq} disabled={isLoading}>
                    {isLoading ? "저장 중..." : "저장"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-4">
            {faq.map((item) => (
              <Card key={item.id} className="bg-white dark:bg-gray-800">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2 flex items-start gap-2">
                        <MessageCircle className="h-5 w-5 mt-0.5 text-blue-600 flex-shrink-0" />
                        {item.question}
                      </CardTitle>
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{item.answer}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setEditingFaq(item)
                          setFaqDialogOpen(true)
                        }}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => deleteFaq(item.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
