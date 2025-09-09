"use client"
import { useState, useRef, useCallback, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Camera, Scan, X, Play, FileText } from "lucide-react"

export function QRScanner() {
  const router = useRouter()
  const [scanMode, setScanMode] = useState<"camera" | null>(null)
  const [isScanning, setIsScanning] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [cameraReady, setCameraReady] = useState(false)
  const [scannedData, setScannedData] = useState<string | null>(null)
  const [showOptions, setShowOptions] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const scanIntervalRef = useRef<NodeJS.Timeout | null>(null)

  const detectFileType = useCallback((url: string): string => {
    const urlLower = url.toLowerCase()
    if (urlLower.includes("sharepoint") || urlLower.includes("onedrive")) {
      return "cloud"
    } else if (urlLower.includes(".pdf")) {
      return "pdf"
    } else if (urlLower.includes(".docx") || urlLower.includes(".doc")) {
      return "word"
    }
    return "web"
  }, [])

  const decodeQRFromCanvas = useCallback(
    async (canvas: HTMLCanvasElement): Promise<string | null> => {
      try {
        const QrScanner = (await import("qr-scanner")).default
        const result = await QrScanner.scanImage(canvas, {
          returnDetailedScanResult: true,
        })

        if (streamRef.current) {
          streamRef.current.getTracks().forEach((track) => track.stop())
          streamRef.current = null
        }
        if (scanIntervalRef.current) {
          clearInterval(scanIntervalRef.current)
          scanIntervalRef.current = null
        }

        setScannedData(result.data)
        setShowOptions(true)
        setScanMode(null)
        setIsScanning(false)
        setCameraReady(false)

        return result.data
      } catch (error) {
        return null
      }
    },
    [detectFileType],
  )

  const startContinuousScanning = useCallback(() => {
    if (scanIntervalRef.current) {
      clearInterval(scanIntervalRef.current)
    }

    scanIntervalRef.current = setInterval(async () => {
      if (!videoRef.current || !canvasRef.current || !cameraReady) return

      const video = videoRef.current
      const canvas = canvasRef.current
      const ctx = canvas.getContext("2d")

      if (!ctx || video.videoWidth === 0 || video.videoHeight === 0) return

      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      ctx.drawImage(video, 0, 0)

      await decodeQRFromCanvas(canvas)
    }, 2000)
  }, [cameraReady, decodeQRFromCanvas])

  const startCamera = useCallback(async () => {
    try {
      setError(null)
      setIsScanning(true)
      setCameraReady(false)

      const constraints = {
        video: {
          facingMode: { ideal: "environment" },
          width: { ideal: 1920, min: 640 },
          height: { ideal: 1080, min: 480 },
        },
        audio: false,
      }

      const stream = await navigator.mediaDevices.getUserMedia(constraints)
      streamRef.current = stream

      if (videoRef.current) {
        videoRef.current.srcObject = stream
        videoRef.current.onloadedmetadata = () => {
          setCameraReady(true)
        }
        await videoRef.current.play()
      }
    } catch (err) {
      setError("카메라에 접근할 수 없습니다. 권한을 확인해주세요.")
      setIsScanning(false)
      setCameraReady(false)
    }
  }, [])

  useEffect(() => {
    if (cameraReady && scanMode === "camera") {
      startContinuousScanning()
    }
    return () => {
      if (scanIntervalRef.current) {
        clearInterval(scanIntervalRef.current)
      }
    }
  }, [cameraReady, scanMode, startContinuousScanning])

  const handleViewManual = useCallback(() => {
    if (scannedData) {
      const fileType = detectFileType(scannedData)
      const encodedUrl = encodeURIComponent(scannedData)
      router.push(`/viewer?url=${encodedUrl}&type=${fileType}&autoAI=true`)
    }
  }, [scannedData, detectFileType, router])

  const handleViewVideo = useCallback(() => {
    router.push("/video-player")
  }, [router])

  const stopCamera = useCallback(() => {
    if (scanIntervalRef.current) {
      clearInterval(scanIntervalRef.current)
      scanIntervalRef.current = null
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
    setIsScanning(false)
    setCameraReady(false)
    setScanMode(null)
  }, [])

  const handleRescan = useCallback(() => {
    setShowOptions(false)
    setScannedData(null)
  }, [])

  return (
    <div className="text-center space-y-8">
      <div className="space-y-4">
        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
          <Scan className="w-8 h-8 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">QR코드 스캔</h3>
          <p className="text-gray-600">장비의 QR코드를 스캔하여 매뉴얼과 AI 지원을 받아보세요</p>
        </div>
      </div>

      {showOptions && (
        <div className="space-y-6">
          <div className="bg-green-50 rounded-2xl p-4 border border-green-200">
            <p className="text-green-800 font-medium mb-4">QR코드가 성공적으로 인식되었습니다!</p>
            <p className="text-sm text-green-700">원하는 옵션을 선택해주세요.</p>
          </div>

          <div className="space-y-4">
            <Button
              onClick={handleViewVideo}
              className="w-full h-16 text-lg bg-red-600 hover:bg-red-700 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
              size="lg"
            >
              <Play className="mr-3 h-6 w-6" />
              동영상 보기
            </Button>

            <Button
              onClick={handleViewManual}
              className="w-full h-16 text-lg bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
              size="lg"
            >
              <FileText className="mr-3 h-6 w-6" />
              매뉴얼 보기
            </Button>

            <Button
              onClick={handleRescan}
              variant="outline"
              className="w-full h-12 text-base rounded-2xl font-medium bg-transparent"
              size="lg"
            >
              다시 스캔하기
            </Button>
          </div>
        </div>
      )}

      {!scanMode && !showOptions && (
        <div className="space-y-4">
          <Button
            onClick={() => {
              setScanMode("camera")
              startCamera()
            }}
            className="w-full h-16 text-lg bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
            size="lg"
          >
            <Camera className="mr-3 h-6 w-6" />
            QR코드 스캔하기
          </Button>
        </div>
      )}

      {/* 카메라 스캔 모드 */}
      {scanMode === "camera" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-semibold text-gray-900">카메라 스캔</h4>
            <Button
              variant="ghost"
              size="sm"
              onClick={stopCamera}
              className="rounded-full w-8 h-8 p-0 hover:bg-gray-100"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="relative bg-black rounded-3xl overflow-hidden shadow-2xl">
            <video ref={videoRef} className="w-full aspect-video object-cover" autoPlay playsInline muted />
            {isScanning && (
              <div className="absolute inset-4 border-2 border-white/80 rounded-2xl pointer-events-none">
                <div className="absolute top-0 left-0 w-8 h-8 border-l-4 border-t-4 border-white rounded-tl-lg"></div>
                <div className="absolute top-0 right-0 w-8 h-8 border-r-4 border-t-4 border-white rounded-tr-lg"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 border-l-4 border-b-4 border-white rounded-bl-lg"></div>
                <div className="absolute bottom-0 right-0 w-8 h-8 border-r-4 border-b-4 border-white rounded-br-lg"></div>
              </div>
            )}
            {!cameraReady && isScanning && (
              <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="animate-spin w-8 h-8 border-2 border-white border-t-transparent rounded-full mx-auto mb-3"></div>
                  <p className="text-sm font-medium">카메라 준비 중...</p>
                </div>
              </div>
            )}
          </div>

          <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
            <p className="text-sm text-blue-700 font-medium">
              {cameraReady
                ? "QR코드를 카메라에 비춰주세요. 자동으로 인식하여 AI 지원 페이지로 이동합니다."
                : "카메라 준비 중입니다..."}
            </p>
          </div>
        </div>
      )}

      {/* 오류 메시지 */}
      {error && (
        <Alert className="rounded-2xl border-red-200 bg-red-50 text-left">
          <AlertDescription className="text-red-800 font-medium">{error}</AlertDescription>
        </Alert>
      )}

      {/* 숨겨진 캔버스 (QR 처리용) */}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  )
}
