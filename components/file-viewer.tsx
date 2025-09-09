"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, ExternalLink, FileText, Video, ImageIcon, MessageSquare, Send, Loader2, Link } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

interface FileViewerProps {
  url: string
  type: string
  title: string
}

export function FileViewer({ url, type, title }: FileViewerProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const autoAI = searchParams.get("autoAI") === "true"

  const [showAI, setShowAI] = useState(autoAI)
  const [question, setQuestion] = useState("")
  const [aiResponse, setAiResponse] = useState("")
  const [isAiLoading, setIsAiLoading] = useState(false)
  const [aiError, setAiError] = useState<string | null>(null)

  const easyLaserSteps = [
    {
      title: "1. 장비 개요",
      content:
        "Easy-Laser는 모노파일 플랜지의 평탄도(Flatness)와 기울기(Tilting) 측정을 위한 정밀 레이저 측정 장비입니다.",
    },
    {
      title: "2. 주요 구성품",
      content: "레이저 트랜스미터, 디텍터, 디스플레이, 블루투스 유닛, 측정용 지그, 타겟, 서포트 지그, 돔너트",
    },
    {
      title: "3. 영점 교정",
      content: "디스플레이 전원 → Flatness 선택 → 원의 수(1), 지점/원(36), ΦA 값 설정 → 0°, 90° 위치에서 교정",
    },
    {
      title: "4. Flatness 측정",
      content: "JIG에 디텍터 결합 → 0°~350° 10° 단위로 36points 측정 → 디텍터 각도 조정 필요",
    },
    {
      title: "5. Tilting 측정",
      content: "JIG에 디텍터 결합 → 0°~350° 10° 단위로 36points 측정 → 각도별 디텍터 회전",
    },
    {
      title: "6. 데이터 변환/출력",
      content: "EasyLink3 프로그램 → USB 연결 → 데이터 변환 → Excel 파일 생성 (SRO, Tilting 탭 사용)",
    },
  ]

  const handleAskQuestion = async () => {
    if (!question.trim()) return

    setIsAiLoading(true)
    setAiError(null)
    setAiResponse("")

    console.log("[v0] AI 질문 시작 (blocking 모드):", question)

    try {
      const response = await fetch("/api/ai-chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: question.trim(),
        }),
      })

      console.log("[v0] AI 질문 응답 상태:", response.status)

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      console.log("[v0] AI 응답 데이터:", data)

      if (data.success && data.result) {
        setAiResponse(data.result)
        console.log("[v0] AI 질문 완료:", data.result.length, "글자")
      } else if (data.error) {
        throw new Error(data.error)
      } else {
        throw new Error("응답 형식이 올바르지 않습니다.")
      }

      setQuestion("")
    } catch (error) {
      console.log("[v0] AI 질문 오류:", error)
      const errorMessage = error instanceof Error ? error.message : "AI 응답을 받을 수 없습니다."
      setAiError(errorMessage)
      setAiResponse("")
    } finally {
      setIsAiLoading(false)
    }
  }

  const suggestedQuestions = [
    "영점 교정 방법을 알려주세요",
    "Flatness 측정 절차는 어떻게 되나요?",
    "Tilting 측정 시 주의사항은 무엇인가요?",
    "디텍터 각도 조정은 언제 해야 하나요?",
    "데이터 변환 과정을 설명해주세요",
    "측정 데이터 유효성은 어떻게 확인하나요?",
  ]

  const getFileIcon = () => {
    switch (type) {
      case "pdf":
        return <FileText className="w-6 h-6 text-red-600" />
      case "word":
        return <FileText className="w-6 h-6 text-blue-600" />
      case "video":
        return <Video className="w-6 h-6 text-purple-600" />
      case "image":
        return <ImageIcon className="w-6 h-6 text-green-600" />
      default:
        return <FileText className="w-6 h-6 text-gray-600" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* 헤더 */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.back()}
                className="text-white hover:bg-slate-800 rounded-xl"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                뒤로가기
              </Button>

              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  {getFileIcon()}
                </div>
                <div>
                  <h1 className="text-white font-semibold text-lg">{title}</h1>
                  <p className="text-slate-300 text-sm">{type.toUpperCase()} 파일</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => window.open(url, "_blank")}
                className="text-white hover:bg-slate-800"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                외부에서 열기
              </Button>

              <Button
                variant={showAI ? "default" : "ghost"}
                size="sm"
                onClick={() => setShowAI(!showAI)}
                className={showAI ? "bg-blue-600 hover:bg-blue-700 text-white" : "text-white hover:bg-slate-800"}
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                AI 지원
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* 메인 콘텐츠 */}
      <main className="flex-1 p-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-[calc(100vh-8rem)]">
            {/* 파일 뷰어 */}
            <div
              className={`${showAI ? "lg:col-span-2" : "lg:col-span-3"} bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden`}
            >
              <div className="p-6">
                <div className="text-center mb-6">
                  <FileText className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">Easy-Laser 사용 지침서</h2>
                  <p className="text-gray-600">정밀 레이저 측정 장비 매뉴얼</p>
                </div>

                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {easyLaserSteps.map((step, index) => (
                    <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                      <p className="text-sm text-gray-700">{step.content}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex justify-center space-x-3">
                  <Button onClick={() => window.open(url, "_blank")} variant="outline">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    전체 매뉴얼 보기
                  </Button>
                  <Button onClick={() => navigator.clipboard.writeText(url)} variant="outline">
                    <Link className="w-4 h-4 mr-2" />
                    링크 복사
                  </Button>
                </div>
              </div>
            </div>

            {/* AI 지원 패널 */}
            {showAI && (
              <div className="bg-white rounded-2xl shadow-xl border border-gray-200 flex flex-col">
                <div className="p-4 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                    <MessageSquare className="w-5 h-5 mr-2 text-blue-600" />
                    AI 지원
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">장비에 대해 궁금한 점을 물어보세요</p>
                </div>

                <div className="flex-1 p-4 overflow-y-auto">
                  {/* 추천 질문 */}
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">추천 질문</p>
                    <div className="space-y-2">
                      {suggestedQuestions.map((q, index) => (
                        <button
                          key={index}
                          onClick={() => setQuestion(q)}
                          className="w-full text-left text-sm p-2 bg-blue-50 hover:bg-blue-100 rounded-lg text-blue-700 transition-colors"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* AI 답변 */}
                  {(aiResponse || isAiLoading) && (
                    <div className="mb-4">
                      <p className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                        <MessageSquare className="w-4 h-4 mr-1 text-blue-600" />
                        AI 답변
                      </p>
                      <div className="p-4 bg-blue-50 rounded-lg border border-blue-200 min-h-[100px] overflow-x-auto">
                        {isAiLoading ? (
                          <div className="flex items-center text-sm text-blue-600">
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            AI가 답변을 생성하고 있습니다...
                          </div>
                        ) : (
                          <div className="prose prose-sm max-w-none text-blue-800 break-words prose-pre:overflow-x-auto prose-table:block prose-table:overflow-x-auto prose-img:max-w-full">
                            <ReactMarkdown remarkPlugins={[remarkGfm]}>{aiResponse}</ReactMarkdown>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* 에러 메시지 */}
                  {aiError && (
                    <div className="mb-4 p-4 bg-red-50 rounded-lg border border-red-200">
                      <p className="text-sm text-red-800 font-medium">죄송합니다. AI 응답을 받을 수 없습니다.</p>
                      <p className="text-xs text-red-600 mt-1">오류 내용: {aiError}</p>
                      <div className="mt-3 text-xs text-red-600">
                        <p className="font-medium">환경변수 설정을 확인해주세요:</p>
                        <p>- MISO_ENDPOINT</p>
                        <p>- MISO_API_KEY</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* 질문 입력 */}
                <div className="p-4 border-t border-gray-200">
                  <div className="space-y-3">
                    <Textarea
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      placeholder="Easy-Laser 장비에 대해 궁금한 점을 입력하세요..."
                      className="resize-none"
                      rows={3}
                    />
                    <Button
                      onClick={handleAskQuestion}
                      disabled={!question.trim() || isAiLoading}
                      className="w-full bg-blue-600 hover:bg-blue-700"
                    >
                      {isAiLoading ? (
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <Send className="w-4 h-4 mr-2" />
                      )}
                      {isAiLoading ? "답변 생성 중..." : "질문하기"}
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default FileViewer
