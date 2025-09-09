export async function decodeQR(imageData: ImageData): Promise<string | null> {
  try {
    // QR-Scanner 라이브러리 동적 import
    const QrScanner = (await import("qr-scanner")).default

    // ImageData를 Canvas로 변환
    const canvas = document.createElement("canvas")
    canvas.width = imageData.width
    canvas.height = imageData.height
    const ctx = canvas.getContext("2d")
    if (!ctx) return null

    ctx.putImageData(imageData, 0, 0)

    // QR코드 스캔 시도
    const result = await QrScanner.scanImage(canvas, { returnDetailedScanResult: true })
    console.log("[v0] QR 디코딩 성공:", result.data)

    return result.data
  } catch (error) {
    console.log("[v0] QR 디코딩 실패:", error)
    return null
  }
}
