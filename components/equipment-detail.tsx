"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  ArrowLeft,
  FileText,
  Play,
  Lightbulb,
  AlertTriangle,
  MessageCircle,
  Send,
  ExternalLink,
  Wrench,
  BookOpen,
  ZoomIn,
  ZoomOut,
  Download,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

interface Equipment {
  id: string
  qr_code: string
  name: string
  model: string
  manual_url: string
  video_url: string
  description: string
}

interface Knowhow {
  id: string
  title: string
  content: string
  category: string
}

interface FailureCase {
  id: string
  title: string
  description: string
  solution: string
  severity: "low" | "medium" | "high"
}

interface FAQ {
  id: string
  question: string
  answer: string
}

interface EquipmentDetailProps {
  equipmentId: string
}

export function EquipmentDetail({ equipmentId }: EquipmentDetailProps) {
  const [equipment, setEquipment] = useState<Equipment | null>(null)
  const [knowhow, setKnowhow] = useState<Knowhow[]>([])
  const [failureCases, setFailureCases] = useState<FailureCase[]>([])
  const [faq, setFaq] = useState<FAQ[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [aiQuestion, setAiQuestion] = useState("")
  const [aiResponse, setAiResponse] = useState("")
  const [aiLoading, setAiLoading] = useState(false)
  const [aiError, setAiError] = useState<string | null>(null)
  const [manualContent, setManualContent] = useState<string>("")
  const [manualZoom, setManualZoom] = useState(100)

  useEffect(() => {
    const loadEquipmentData = async () => {
      try {
        setLoading(true)

        // 데모 데이터
        const demoEquipment: Equipment = {
          id: equipmentId,
          qr_code: "EASY_LASER_001",
          name: "Easy Laser 정렬 시스템",
          model: "E710",
          manual_url: "https://example.com/easy-laser-manual.pdf",
          video_url: "https://example.com/easy-laser-video.mp4",
          description: "Easy Laser 정밀 정렬 측정 장비",
        }

        const demoKnowhow: Knowhow[] = [
          {
            id: "1",
            title: "그래프 측정 노하우",
            content: "결과 그래프가 뾰족하게 나올경우 그 부분 양쪽 2개정도 다 찍어서 완만한 그래프가 나오게 한다.",
            category: "측정",
          },
          {
            id: "2",
            title: "각도 조정 팁",
            content:
              "만약 각도가 너무 기울어져 기기 셋팅시 수평을 잡기가 어려울때는 값을 고정하여 나중에 계산할 수 있다.",
            category: "설정",
          },
          {
            id: "3",
            title: "디텍터 사용법",
            content:
              "디텍터는 장대에 끼워서 돌리게되는데 그때 사람이 돌리게 되어서 찍고자하는 방향으로 힘을주어 밀어야 한다.",
            category: "조작",
          },
          {
            id: "4",
            title: "작업 의사소통",
            content:
              "Shop내 작업 소음으로 인하여, 장대를 돌리는 사람과 디스플레이를 만지는 사람과의 의사 소통이 아주 중요하다고 생각함. 서로 번호를 외치는 경우도 하나의 좋은 방법이지만, 디스플레이를 볼 경우 장대가 정확하게 자리를 잡는지 확인을 하고 버튼을 누른다",
            category: "협업",
          },
          {
            id: "5",
            title: "0점 설정 주의사항",
            content:
              "0점 잡을때, 디텍터를 좌우로 이동하며 양쪽 다이얼을 돌려야 하니 처음부터 무조건 0점으로 맞추는 것은 지양한다.",
            category: "설정",
          },
          {
            id: "6",
            title: "측정면 관리",
            content: "측정면(플랜지 표면) 에 이물질로 인해 측정값이 불규칙할 경우가 있을수 있어, 측정 전 클리닝 실시",
            category: "유지보수",
          },
        ]

        const demoFailureCases: FailureCase[] = [
          {
            id: "1",
            title: "배터리 부족",
            description: "장비 전원이 켜지지 않거나 측정 중 꺼짐",
            solution: "배터리 충전 또는 교체 필요. 작업 전 배터리 상태 확인 권장",
            severity: "low",
          },
          {
            id: "2",
            title: "버튼 인식 오류",
            description: "버튼을 눌러도 반응하지 않음",
            solution: "버튼 주변 청소 후 재시도. 지속될 경우 A/S 문의",
            severity: "medium",
          },
          {
            id: "3",
            title: "파손으로 인한 고장",
            description: "물리적 충격으로 인한 장비 손상",
            solution: "즉시 사용 중단 후 전문 수리업체 문의. 예방을 위해 보호케이스 사용 권장",
            severity: "high",
          },
        ]

        const demoFaq: FAQ[] = [
          {
            id: "1",
            question: "Easy Laser 장비의 정확도는 어느 정도인가요?",
            answer: "Easy Laser E710 모델의 경우 ±0.01mm의 높은 정확도를 제공합니다.",
          },
          {
            id: "2",
            question: "측정 전 준비사항은 무엇인가요?",
            answer: "배터리 충전 상태 확인, 측정면 청소, 장비 수평 조정이 필요합니다.",
          },
          {
            id: "3",
            question: "디텍터가 인식되지 않을 때는 어떻게 해야 하나요?",
            answer: "디텍터와 레이저 헤드 사이의 거리를 확인하고, 장애물이 없는지 점검해주세요.",
          },
        ]

        setEquipment(demoEquipment)
        setKnowhow(demoKnowhow)
        setFailureCases(demoFailureCases)
        setFaq(demoFaq)

        const manualResponse = await fetch("/manuals/easy-laser-manual-content.txt")
        const manualText = await manualResponse.text()
        setManualContent(manualText)
      } catch (err) {
        console.error("[v0] 장비 데이터 로딩 오류:", err)
        setError("장비 정보를 불러올 수 없습니다.")
      } finally {
        setLoading(false)
      }
    }

    loadEquipmentData()
  }, [equipmentId])

  const handleAiQuestion = async () => {
    if (!aiQuestion.trim()) return

    setAiLoading(true)
    setAiError(null)

    try {
      console.log("[v0] AI 질문 전송:", aiQuestion)

      const response = await fetch("/api/ai-chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: aiQuestion,
          equipmentInfo: equipment,
          knowhow: knowhow,
          failureCases: failureCases,
          faq: faq,
          manualContent: manualContent,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        console.error("[v0] AI API 오류:", data)

        if (data.missingVars) {
          const missingVarsList = Object.entries(data.missingVars)
            .filter(([_, missing]) => missing)
            .map(([varName]) => varName)

          setAiError(
            `환경변수가 설정되지 않았습니다: ${missingVarsList.join(", ")}. v0 프로젝트 설정에서 환경변수를 추가해주세요.`,
          )
        } else {
          setAiError(data.error || "AI 서비스 오류가 발생했습니다.")
        }
        return
      }

      console.log("[v0] AI 응답 수신:", data)
      setAiResponse(data.answer)
    } catch (err) {
      console.error("[v0] AI 질문 처리 오류:", err)
      setAiError("네트워크 오류가 발생했습니다. 잠시 후 다시 시도해주세요.")
    } finally {
      setAiLoading(false)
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

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">장비 정보를 불러오는 중...</p>
        </div>
      </div>
    )
  }

  if (error || !equipment) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>{error || "장비를 찾을 수 없습니다."}</AlertDescription>
        </Alert>
        <div className="mt-4">
          <Link href="/">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              홈으로 돌아가기
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-6 max-w-4xl">
      {/* 헤더 */}
      <div className="mb-6">
        <Link href="/">
          <Button variant="ghost" className="mb-4 -ml-2">
            <ArrowLeft className="mr-2 h-4 w-4" />
            QR 스캔으로 돌아가기
          </Button>
        </Link>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{equipment.name}</h1>
              <p className="text-gray-600 dark:text-gray-300 mb-3">{equipment.description}</p>
              <div className="flex items-center gap-4">
                <Badge variant="outline" className="text-sm">
                  모델: {equipment.model}
                </Badge>
                <Badge variant="outline" className="text-sm">
                  ID: {equipment.qr_code}
                </Badge>
              </div>
            </div>
            <div className="flex gap-2">
              {equipment.manual_url && (
                <Button variant="outline" size="sm" asChild>
                  <a href={equipment.manual_url} target="_blank" rel="noopener noreferrer">
                    <FileText className="mr-2 h-4 w-4" />
                    매뉴얼
                    <ExternalLink className="ml-2 h-3 w-3" />
                  </a>
                </Button>
              )}
              {equipment.video_url && (
                <Button variant="outline" size="sm" asChild>
                  <a href={equipment.video_url} target="_blank" rel="noopener noreferrer">
                    <Play className="mr-2 h-4 w-4" />
                    영상
                    <ExternalLink className="ml-2 h-3 w-3" />
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 탭 컨텐츠 */}
      <Tabs defaultValue="manual" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5 bg-white dark:bg-gray-800 border shadow-sm">
          <TabsTrigger value="manual" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            매뉴얼
          </TabsTrigger>
          <TabsTrigger value="knowhow" className="flex items-center gap-2">
            <Lightbulb className="h-4 w-4" />
            노하우
          </TabsTrigger>
          <TabsTrigger value="failures" className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4" />
            고장사례
          </TabsTrigger>
          <TabsTrigger value="faq" className="flex items-center gap-2">
            <MessageCircle className="h-4 w-4" />
            FAQ
          </TabsTrigger>
          <TabsTrigger value="ai" className="flex items-center gap-2">
            <Wrench className="h-4 w-4" />
            AI 질문
          </TabsTrigger>
        </TabsList>

        <TabsContent value="manual" className="space-y-4">
          <Card className="bg-white dark:bg-gray-800 border shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-blue-600" />
                  Easy Laser 사용 매뉴얼
                </CardTitle>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setManualZoom(Math.max(50, manualZoom - 25))}
                    disabled={manualZoom <= 50}
                  >
                    <ZoomOut className="h-4 w-4" />
                  </Button>
                  <span className="text-sm text-gray-600 dark:text-gray-400 min-w-[60px] text-center">
                    {manualZoom}%
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setManualZoom(Math.min(200, manualZoom + 25))}
                    disabled={manualZoom >= 200}
                  >
                    <ZoomIn className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <a href="/manuals/easy-laser-manual-content.txt" download>
                      <Download className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* QR 코드 이미지 */}
              <div className="text-center">
                <div className="inline-block border rounded-lg p-4 bg-gray-50 dark:bg-gray-700">
                  <Image
                    src="/manuals/easy-laser-qr.jpeg"
                    alt="Easy Laser QR Code"
                    width={200}
                    height={200}
                    className="mx-auto"
                    style={{ transform: `scale(${manualZoom / 100})` }}
                  />
                </div>
              </div>

              {/* 매뉴얼 텍스트 내용 */}
              <div className="border rounded-lg p-6 bg-gray-50 dark:bg-gray-700 max-h-96 overflow-y-auto">
                <pre
                  className="whitespace-pre-wrap text-sm text-gray-800 dark:text-gray-200 font-mono leading-relaxed"
                  style={{ fontSize: `${manualZoom / 100}rem` }}
                >
                  {manualContent}
                </pre>
              </div>

              {/* 매뉴얼 이미지 */}
              <div className="text-center">
                <div className="inline-block border rounded-lg p-4 bg-gray-50 dark:bg-gray-700">
                  <Image
                    src="/manuals/easy-laser-manual.png"
                    alt="Easy Laser Manual"
                    width={400}
                    height={300}
                    className="mx-auto"
                    style={{ transform: `scale(${manualZoom / 100})` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 노하우 탭 */}
        <TabsContent value="knowhow" className="space-y-4">
          <div className="grid gap-4">
            {knowhow.map((item) => (
              <Card key={item.id} className="bg-white dark:bg-gray-800 border shadow-sm">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                    <Badge variant="secondary">{item.category}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{item.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* 고장사례 탭 */}
        <TabsContent value="failures" className="space-y-4">
          <div className="grid gap-4">
            {failureCases.map((item) => (
              <Card key={item.id} className="bg-white dark:bg-gray-800 border shadow-sm">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                    <Badge variant={getSeverityColor(item.severity)}>심각도: {getSeverityText(item.severity)}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-1">증상</h4>
                    <p className="text-gray-700 dark:text-gray-300">{item.description}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-1">해결방법</h4>
                    <p className="text-gray-700 dark:text-gray-300">{item.solution}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* FAQ 탭 */}
        <TabsContent value="faq" className="space-y-4">
          <div className="grid gap-4">
            {faq.map((item) => (
              <Card key={item.id} className="bg-white dark:bg-gray-800 border shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-start gap-2">
                    <MessageCircle className="h-5 w-5 mt-0.5 text-blue-600 flex-shrink-0" />
                    {item.question}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{item.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* AI 질문 탭 */}
        <TabsContent value="ai" className="space-y-4">
          <Card className="bg-white dark:bg-gray-800 border shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wrench className="h-5 w-5 text-blue-600" />
                AI에게 질문하기
              </CardTitle>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                장비 사용법, 문제 해결, 노하우에 대해 AI에게 질문해보세요
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Textarea
                  placeholder="예: 측정 정확도를 높이려면 어떻게 해야 하나요?"
                  value={aiQuestion}
                  onChange={(e) => setAiQuestion(e.target.value)}
                  className="min-h-[100px]"
                />
                <Button onClick={handleAiQuestion} disabled={!aiQuestion.trim() || aiLoading} className="w-full">
                  {aiLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      AI가 답변 중...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      질문하기
                    </>
                  )}
                </Button>
              </div>

              {aiError && (
                <Alert variant="destructive">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>{aiError}</AlertDescription>
                </Alert>
              )}

              {aiResponse && (
                <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2 text-blue-700 dark:text-blue-300">
                      <BookOpen className="h-4 w-4" />
                      AI 답변
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-blue-800 dark:text-blue-200 leading-relaxed whitespace-pre-wrap">{aiResponse}</p>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
