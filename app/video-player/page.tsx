"use client"
import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ExternalLink } from "lucide-react"
import { useRouter } from "next/navigation"

export default function VideoPlayerPage() {
  const router = useRouter()

  const sharePointUrl =
    "https://dkte-my.sharepoint.com/:v:/g/personal/kkddd7448_gsentec_com/EQfHUsUugH1Ao4bBOOWjBToBQp_anyqG3rDl30mxSR2ekg?e=j5jLzD&nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJTdHJlYW1XZWJBcHAiLCJyZWZlcnJhbFZpZXciOiJTaGFyZURpYWxvZy1MaW5rIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXcifSwicGxheWJhY2tPcHRpb25zIjp7fX0%3D"

  useEffect(() => {
    window.open(sharePointUrl, "_blank")
  }, [])

  const openSharePointVideo = () => {
    window.open(sharePointUrl, "_blank")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더 */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={() => router.back()} className="rounded-full">
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div className="flex items-center space-x-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
                  style={{
                    background: "linear-gradient(135deg, #2563eb 0%, #4338ca 100%)",
                  }}
                >
                  <span className="font-bold text-lg text-white">GS</span>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">EASY-LASER 동영상</h1>
                  <p className="text-sm text-gray-600">장비 사용법 안내</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center min-h-[calc(100vh-64px)] p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="mb-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ExternalLink className="h-8 w-8 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">동영상 보기</h2>
            <p className="text-gray-600">
              EASY-LASER 장비 사용법 동영상이 새 창에서 열렸습니다.
              <br />
              열리지 않았다면 아래 버튼을 클릭하세요.
            </p>
          </div>

          <Button
            onClick={openSharePointVideo}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white mb-4"
            size="lg"
          >
            <ExternalLink className="h-5 w-5 mr-2" />
            동영상 보기
          </Button>

          <Button variant="outline" onClick={() => router.back()} className="w-full">
            돌아가기
          </Button>
        </div>
      </div>
    </div>
  )
}
