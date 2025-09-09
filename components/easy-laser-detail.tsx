"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Download, ZoomIn, ZoomOut, MessageCircle, Send, Loader2 } from "lucide-react"

export function EasyLaserDetail() {
  const [aiQuestion, setAiQuestion] = useState("")
  const [aiResponse, setAiResponse] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [zoomLevel, setZoomLevel] = useState(100)

  const handleAiQuestion = async () => {
    if (!aiQuestion.trim()) return

    setIsLoading(true)
    setAiResponse("")

    try {
      console.log("[v0] AI 질문 시작:", aiQuestion.substring(0, 50) + "...")

      const response = await fetch("/api/ai-chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: aiQuestion,
          equipmentId: "EASY_LASER_001",
        }),
      })

      console.log("[v0] AI API 응답 상태:", response.status, response.statusText)

      if (!response.ok) {
        const errorText = await response.text()
        console.error("[v0] AI API 오류 응답:", errorText)

        let errorMessage = "AI 응답을 받을 수 없습니다."
        try {
          const errorData = JSON.parse(errorText)
          errorMessage = errorData.error || errorMessage
        } catch {
          errorMessage = `서버 오류 (${response.status}): ${response.statusText}`
        }

        throw new Error(errorMessage)
      }

      const reader = response.body?.getReader()
      if (!reader) throw new Error("응답을 읽을 수 없습니다.")

      const decoder = new TextDecoder()
      let fullResponse = ""
      let chunkCount = 0

      console.log("[v0] 스트리밍 응답 수신 시작")

      while (true) {
        const { done, value } = await reader.read()
        if (done) {
          console.log("[v0] 스트리밍 완료, 총 청크:", chunkCount, "총 길이:", fullResponse.length)
          break
        }

        chunkCount++
        const chunk = decoder.decode(value, { stream: true })
        const lines = chunk.split("\n")

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const data = line.slice(6).trim()
            if (data === "[DONE]") continue
            if (!data) continue

            try {
              const parsed = JSON.parse(data)
              if (parsed.content) {
                fullResponse += parsed.content
                setAiResponse(fullResponse)
              } else if (parsed.error) {
                console.error("[v0] 스트리밍 오류:", parsed.error)
                setAiResponse((prev) => prev + "\n\n오류: " + parsed.error)
              }
            } catch (e) {
              console.warn("[v0] JSON 파싱 실패:", data)
            }
          }
        }
      }

      if (!fullResponse) {
        throw new Error("AI로부터 응답을 받지 못했습니다.")
      }

      console.log("[v0] AI 응답 완료")
    } catch (error) {
      console.error("[v0] AI 질문 오류:", error)
      const errorMessage = error instanceof Error ? error.message : String(error)
      setAiResponse(
        `죄송합니다. AI 응답을 받을 수 없습니다.\n\n오류 내용: ${errorMessage}\n\n환경변수 설정을 확인해주세요:\n- MISO_ENDPOINT\n- MISO_API_KEY`,
      )
    } finally {
      setIsLoading(false)
    }
  }

  const downloadManual = () => {
    const link = document.createElement("a")
    link.href = "/manuals/easy-laser-manual.pdf"
    link.download = "Easy_Laser_Manual.pdf"
    link.click()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* 헤더 */}
      <header className="bg-slate-900/95 backdrop-blur-xl border-b border-slate-700/50 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => window.history.back()}
                className="rounded-full w-10 h-10 p-0 hover:bg-slate-700 text-white hover:text-white"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-sm drop-shadow-md">GS</span>
                </div>
                <div>
                  <h1 className="text-xl font-semibold text-white">Easy Laser 매뉴얼</h1>
                  <p className="text-sm text-slate-300">정밀 레이저 측정 장비</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="bg-green-100 text-green-700 border-green-200">
                LASER001
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* 메인 콘텐츠 */}
      <main className="container mx-auto px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="manual" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-white/80 backdrop-blur-sm rounded-2xl p-2 border border-gray-200/50">
              <TabsTrigger value="manual" className="rounded-xl font-medium">
                매뉴얼
              </TabsTrigger>
              <TabsTrigger value="knowhow" className="rounded-xl font-medium">
                노하우
              </TabsTrigger>
              <TabsTrigger value="troubleshoot" className="rounded-xl font-medium">
                고장사례
              </TabsTrigger>
              <TabsTrigger value="ai" className="rounded-xl font-medium">
                AI 질문
              </TabsTrigger>
            </TabsList>

            {/* 매뉴얼 탭 */}
            <TabsContent value="manual" className="space-y-6">
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg rounded-3xl">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-2xl font-bold text-gray-900">Easy Laser 사용 매뉴얼</CardTitle>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setZoomLevel(Math.max(50, zoomLevel - 25))}
                        className="rounded-xl"
                      >
                        <ZoomOut className="h-4 w-4" />
                      </Button>
                      <span className="text-sm text-gray-600 min-w-[60px] text-center">{zoomLevel}%</span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setZoomLevel(Math.min(200, zoomLevel + 25))}
                        className="rounded-xl"
                      >
                        <ZoomIn className="h-4 w-4" />
                      </Button>
                      <Button onClick={downloadManual} className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl">
                        <Download className="h-4 w-4 mr-2" />
                        다운로드
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Easy-Laser 사용 지침서</h2>
                    <div className="text-center mb-6">
                      <p className="text-lg text-gray-700 font-medium">
                        DOC. NO.: WI-QC-W009 | REV. NO.: 0 | DATE: 2025.02.21
                      </p>
                      <p className="text-gray-600">모노파일 Top Block 제작 전반에 걸친 플랜지의 평탄도, 기울기 측정</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-3">📋 목차</h3>
                          <ul className="space-y-2 text-gray-700">
                            <li>• 1.0 적용 범위</li>
                            <li>• 2.0 참고 문서</li>
                            <li>• 3.0 책임 사항</li>
                            <li>• 4.0 약어</li>
                            <li>• 5.0 장비 구성</li>
                            <li>• 6.0 장비 관리</li>
                            <li>• 7.0 장비의 구성 및 기능</li>
                            <li>• 8.0 사용 방법</li>
                          </ul>
                        </div>

                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-3">🔧 Main 부품</h3>
                          <ul className="space-y-2 text-gray-700">
                            <li>• 레이저 트랜스미터</li>
                            <li>• 디텍터</li>
                            <li>• 디스플레이</li>
                            <li>• 블루투스 유닛</li>
                          </ul>
                        </div>

                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-3">🛠️ 보조 장비</h3>
                          <ul className="space-y-2 text-gray-700">
                            <li>• 측정용 지그</li>
                            <li>• 타겟 서포트 지그</li>
                            <li>• 돔너트</li>
                          </ul>
                        </div>
                      </div>

                      <div className="space-y-6">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-3">📏 측정 범위</h3>
                          <p className="text-gray-700 mb-3">모노파일 플랜지의 Flatness 및 Tilting을 측정합니다.</p>
                          <ul className="space-y-2 text-gray-700">
                            <li>• Flatness: 플랜지 평탄도</li>
                            <li>• Tilting: 플랜지 경사도</li>
                            <li>• 측정 정확도: ±0.01mm</li>
                          </ul>
                        </div>

                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-3">⚠️ 주의 사항</h3>
                          <ul className="space-y-2 text-gray-700">
                            <li>• 디텍터의 UP(↑) 표기가 상단을 향하도록 결합</li>
                            <li>• 측정용 JIG 조임쇠 부분 확인</li>
                            <li>• 플랜지 최상단 측정 시 JIG 탈락 방지</li>
                            <li>• 타겟 하단부 돔너트 마모 상태 확인</li>
                          </ul>
                        </div>

                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-3">🔄 측정 절차</h3>
                          <ul className="space-y-2 text-gray-700">
                            <li>• 0°, 90° 두 방향에서 측정</li>
                            <li>• Outside(Flatness) → Inside(Tilting) 순서</li>
                            <li>• 0°~350° 까지 10° 단위로 36points 측정</li>
                            <li>• 영점 교정 후 측정 시작</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">📖 상세 사용 절차</h3>
                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="text-center p-4 bg-blue-50 rounded-xl">
                        <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-lg">
                          1
                        </div>
                        <h4 className="font-semibold text-gray-900 mb-2">영점 교정</h4>
                        <p className="text-sm text-gray-600">
                          디스플레이 전원을 켜고 Flatness 선택 후 초기 설정을 진행합니다.
                        </p>
                      </div>
                      <div className="text-center p-4 bg-green-50 rounded-xl">
                        <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-lg">
                          2
                        </div>
                        <h4 className="font-semibold text-gray-900 mb-2">Flatness 측정</h4>
                        <p className="text-sm text-gray-600">0°부터 10° 단위로 350°까지 총 36points를 측정합니다.</p>
                      </div>
                      <div className="text-center p-4 bg-purple-50 rounded-xl">
                        <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-lg">
                          3
                        </div>
                        <h4 className="font-semibold text-gray-900 mb-2">Tilting 측정</h4>
                        <p className="text-sm text-gray-600">Inside 측정을 위해 JIG에 디텍터를 결합하여 측정합니다.</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">📊 데이터 변환/출력</h3>
                    <div className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">EasyLink3 프로그램 사용</h4>
                          <ul className="text-sm text-gray-700 space-y-1">
                            <li>• PC에 EasyLink3 프로그램 실행</li>
                            <li>• USB 케이블로 디스플레이와 PC 연결</li>
                            <li>• Display unit에서 Database로 데이터 복사</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">파일명 규칙</h4>
                          <ul className="text-sm text-gray-700 space-y-1">
                            <li>• ITEM No – 0 or 90 – In or Out – 측정단계</li>
                            <li>• 예: NW01-0-OUT-FITUP</li>
                            <li>• 예: NW01-90-IN-FINAL</li>
                          </ul>
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-4">
                        <p className="text-sm text-gray-600">
                          <strong>중요:</strong> 측정 데이터의 SRO값을 그래프로 변환했을 때 각각의 그래프가 같은 위상을
                          가져야 유효한 측정입니다.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* 노하우 탭 */}
            <TabsContent value="knowhow" className="space-y-6">
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg rounded-3xl">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-gray-900">실무 노하우</CardTitle>
                  <p className="text-gray-600">현장 전문가들의 실무 경험과 팁을 공유합니다.</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-6">
                    <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-100">
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">📊 그래프 측정 노하우</h3>
                      <p className="text-gray-700 mb-3">
                        측정 시 그래프의 변화를 주의 깊게 관찰하세요. 급격한 변화가 있을 때는 측정 환경을 재점검하고,
                        정상 측정일 경우 그래프가 주기성을 갖는 완만한 모양으로 표시됩니다.
                      </p>
                      <Badge className="bg-blue-100 text-blue-700 border-blue-200">정확도 향상</Badge>
                    </div>

                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">🔧 각도 조정 및 정준 나사</h3>
                      <p className="text-gray-700 mb-3">
                        각 교정 위치에서 정준 나사를 조정하여 디스플레이에 표시되는 레이저 값이 0.05 이내가 될 때까지
                        반복 수행하세요. 미세한 조정이 정확도의 핵심입니다.
                      </p>
                      <Badge className="bg-green-100 text-green-700 border-green-200">조정 기술</Badge>
                    </div>

                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">📱 디텍터 사용 및 방향 설정</h3>
                      <p className="text-gray-700 mb-3">
                        디텍터의 UP(↑) 표기가 상단을 향하도록 타겟에 결합하고, 측정 중 레이저가 디텍터에 접촉되지 않도록
                        특정 각도에서 디텍터를 회전시켜 주어야 합니다.
                      </p>
                      <Badge className="bg-purple-100 text-purple-700 border-purple-200">장비 조작</Badge>
                    </div>

                    <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-6 border border-orange-100">
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">💬 팀 의사소통 및 역할 분담</h3>
                      <p className="text-gray-700 mb-3">
                        측정 전 팀원들과 역할을 명확히 분담하고, 0°와 90° 측정 시 레이저트랜스미터의 추락을 방지하기
                        위해 네오디움 자석 및 와이어를 통해 안전 조치를 취하세요.
                      </p>
                      <Badge className="bg-orange-100 text-orange-700 border-orange-200">안전 관리</Badge>
                    </div>

                    <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-2xl p-6 border border-indigo-100">
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">🎯 0점 설정 및 교정 포인트</h3>
                      <p className="text-gray-700 mb-3">
                        0° 영점 교정 시 디텍터 위치는 120°, 240°에서, 90° 영점 교정 시에는 210°, 330°에서 수행하세요.
                        정확한 교정 포인트 설정이 측정 정확도를 좌우합니다.
                      </p>
                      <Badge className="bg-indigo-100 text-indigo-700 border-indigo-200">교정 기술</Badge>
                    </div>

                    <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl p-6 border border-teal-100">
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">🧹 측정면 클리닝 및 유지보수</h3>
                      <p className="text-gray-700 mb-3">
                        타겟 하단부의 돔너트 마모 상태를 분기별로 확인하여 플랜지 면에 디텍터가 온전히 부착되도록 하고,
                        측정용 지그의 베어링 상태를 점검하여 먼지 제거 및 윤활을 실시하세요.
                      </p>
                      <Badge className="bg-teal-100 text-teal-700 border-teal-200">유지보수</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* 고장사례 탭 */}
            <TabsContent value="troubleshoot" className="space-y-6">
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg rounded-3xl">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-gray-900">고장사례 및 해결방법</CardTitle>
                  <p className="text-gray-600">자주 발생하는 문제들과 해결 방법을 안내합니다.</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-6">
                    <div className="bg-red-50 rounded-2xl p-6 border border-red-100">
                      <div className="flex items-start space-x-4">
                        <div className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                          !
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">배터리 부족으로 인한 측정 중단</h3>
                          <p className="text-gray-700 mb-3">
                            측정 도중 갑자기 전원이 꺼지거나 디스플레이가 불안정하게 동작하는 경우
                          </p>
                          <div className="bg-white rounded-xl p-4">
                            <h4 className="font-semibold text-gray-900 mb-2">해결방법:</h4>
                            <ul className="text-sm text-gray-700 space-y-1">
                              <li>• 측정 시작 전 배터리 잔량을 반드시 확인</li>
                              <li>• 완전 충전 후 사용 권장 (최소 80% 이상)</li>
                              <li>• 예비 배터리 또는 충전기 현장 준비</li>
                              <li>• 장시간 측정 시 중간 충전 계획 수립</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-yellow-50 rounded-2xl p-6 border border-yellow-100">
                      <div className="flex items-start space-x-4">
                        <div className="w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                          ⚠
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">버튼 인식 오류 및 조작 불량</h3>
                          <p className="text-gray-700 mb-3">
                            디스플레이 버튼을 눌러도 반응하지 않거나 잘못된 기능이 실행되는 경우
                          </p>
                          <div className="bg-white rounded-xl p-4">
                            <h4 className="font-semibold text-gray-900 mb-2">해결방법:</h4>
                            <ul className="text-sm text-gray-700 space-y-1">
                              <li>• 버튼 주변의 먼지나 이물질 제거</li>
                              <li>• 장갑 착용 시 터치 감도 조정 또는 장갑 제거</li>
                              <li>• 디스플레이 화면 청소 (부드러운 천 사용)</li>
                              <li>• 펌웨어 업데이트 상태 확인</li>
                              <li>• 전원 재시작 후 재시도</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                      <div className="flex items-start space-x-4">
                        <div className="w-8 h-8 bg-gray-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                          🔧
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">낙하 및 충격으로 인한 파손</h3>
                          <p className="text-gray-700 mb-3">
                            장비 낙하나 강한 충격으로 인한 외관 손상 및 내부 기능 이상
                          </p>
                          <div className="bg-white rounded-xl p-4">
                            <h4 className="font-semibold text-gray-900 mb-2">해결방법:</h4>
                            <ul className="text-sm text-gray-700 space-y-1">
                              <li>• 즉시 사용을 중단하고 안전한 곳에 보관</li>
                              <li>• 외관 손상 정도 및 기능 이상 여부 점검</li>
                              <li>• 전문 기술자 또는 제조사 A/S 센터 문의</li>
                              <li>• 향후 보호 케이스 및 안전 장치 사용 권장</li>
                              <li>• 작업 환경 개선 및 안전 수칙 재교육</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                      <div className="flex items-start space-x-4">
                        <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                          📡
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">블루투스 연결 불량</h3>
                          <p className="text-gray-700 mb-3">
                            디스플레이와 디텍터 간 블루투스 연결이 불안정하거나 끊어지는 경우
                          </p>
                          <div className="bg-white rounded-xl p-4">
                            <h4 className="font-semibold text-gray-900 mb-2">해결방법:</h4>
                            <ul className="text-sm text-gray-700 space-y-1">
                              <li>• 블루투스 유닛의 LED 램프 상태 확인 (파란색: 정상, 주황색: 비정상)</li>
                              <li>• 디텍터와 디스플레이 간 거리 조정 (권장: 10m 이내)</li>
                              <li>• 주변 전자기기 간섭 요소 제거</li>
                              <li>• 블루투스 유닛 재연결 시도</li>
                              <li>• 장비 전원 재시작 후 재연결</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* AI 질문 탭 */}
            <TabsContent value="ai" className="space-y-6">
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg rounded-3xl">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-gray-900 flex items-center">
                    <MessageCircle className="w-6 h-6 mr-2 text-blue-600" />
                    AI 질문하기
                  </CardTitle>
                  <p className="text-gray-600">Easy Laser 장비에 대해 궁금한 점을 AI에게 물어보세요.</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <Textarea
                      placeholder="예: Easy Laser로 정밀 측정을 할 때 주의사항은 무엇인가요?"
                      value={aiQuestion}
                      onChange={(e) => setAiQuestion(e.target.value)}
                      className="min-h-[120px] rounded-2xl border-2 border-gray-200 focus:border-blue-500 resize-none text-lg"
                    />
                    <Button
                      onClick={handleAiQuestion}
                      disabled={!aiQuestion.trim() || isLoading}
                      className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-200"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          AI가 답변 중...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-2" />
                          질문하기
                        </>
                      )}
                    </Button>
                  </div>

                  {aiResponse && (
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
                      <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                        <MessageCircle className="w-5 h-5 mr-2 text-blue-600" />
                        AI 답변
                      </h3>
                      <div className="prose prose-sm max-w-none text-gray-700">
                        <div className="whitespace-pre-wrap leading-relaxed">{aiResponse}</div>
                      </div>
                    </div>
                  )}

                  <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">💡 추천 질문</h3>
                    <div className="grid gap-3">
                      {[
                        "Easy Laser 영점 교정 방법을 자세히 알려주세요",
                        "Flatness와 Tilting 측정의 차이점은 무엇인가요?",
                        "측정 정확도를 높이는 실무 팁을 알려주세요",
                        "블루투스 연결 문제 해결 방법은?",
                        "배터리 관리 및 수명 연장 방법은?",
                        "측정 데이터의 유효성을 확인하는 방법은?",
                      ].map((question, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          onClick={() => setAiQuestion(question)}
                          disabled={isLoading}
                          className="text-left justify-start h-auto p-4 rounded-xl border-2 border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-200"
                        >
                          {question}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}

export default EasyLaserDetail
