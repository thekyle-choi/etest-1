"use client"

import { useSearchParams } from "next/navigation"
import { FileViewer } from "@/components/file-viewer"
import { Suspense } from "react"

function ViewerContent() {
  const searchParams = useSearchParams()
  const url = searchParams.get("url")
  const type = searchParams.get("type")
  const title = searchParams.get("title")

  if (!url) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">파일을 찾을 수 없습니다</h1>
          <p className="text-gray-600">올바른 파일 URL이 필요합니다.</p>
        </div>
      </div>
    )
  }

  const generateTitle = (url: string, type: string): string => {
    if (title) return title

    const urlLower = url.toLowerCase()

    if (urlLower.includes("sharepoint") || urlLower.includes("onedrive")) {
      if (urlLower.includes("easy") || urlLower.includes("laser")) {
        return "Easy-Laser 매뉴얼"
      }
      return "CLOUD 파일"
    }

    if (urlLower.includes("easy") && urlLower.includes("laser")) {
      return "Easy-Laser 장비 매뉴얼"
    }

    // URL에서 파일명 추출 시도
    try {
      const urlObj = new URL(url)
      const pathname = urlObj.pathname
      const filename = pathname.split("/").pop()
      if (filename && filename.includes(".")) {
        return filename
      }
    } catch (e) {
      // URL 파싱 실패 시 무시
    }

    // 타입 기반 기본 제목
    switch (type) {
      case "pdf":
        return "PDF 문서"
      case "word":
        return "Word 문서"
      case "video":
        return "동영상 파일"
      case "cloud":
        return "클라우드 파일"
      default:
        return "파일"
    }
  }

  const fileTitle = generateTitle(url, type || "unknown")

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <FileViewer url={url} type={type || "unknown"} title={fileTitle} />
    </div>
  )
}

export default function ViewerPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-gray-600">파일을 불러오는 중...</p>
          </div>
        </div>
      }
    >
      <ViewerContent />
    </Suspense>
  )
}
