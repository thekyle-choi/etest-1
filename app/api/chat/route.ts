import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { query, conversation_id, user } = await request.json()

    // 환경변수 확인
    const misoEndpoint = process.env.MISO_ENDPOINT
    const misoApiKey = process.env.MISO_API_KEY

    if (!misoEndpoint || !misoApiKey) {
      return NextResponse.json({ error: "MISO API 설정이 필요합니다. 환경변수를 확인해주세요." }, { status: 500 })
    }

    // MISO API 요청 데이터
    const requestData = {
      query,
      user,
      conversation_id: conversation_id || "",
      mode: "streaming",
      inputs: {},
      auto_gen_name: true,
    }

    console.log("[v0] MISO API 요청:", {
      endpoint: misoEndpoint,
      user,
      conversation_id: conversation_id || "새 대화",
    })

    // MISO API 호출
    const misoResponse = await fetch(`${misoEndpoint}/chat`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${misoApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestData),
    })

    if (!misoResponse.ok) {
      const errorText = await misoResponse.text()
      console.error("[v0] MISO API 오류:", misoResponse.status, errorText)

      // 404 에러 (대화 없음) 처리 - 새 대화로 재시도
      if (misoResponse.status === 404 && conversation_id) {
        console.log("[v0] 대화 없음 - 새 대화로 재시도")
        const retryData = { ...requestData, conversation_id: "" }

        const retryResponse = await fetch(`${misoEndpoint}/chat`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${misoApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(retryData),
        })

        if (!retryResponse.ok) {
          throw new Error(`MISO API 재시도 실패: ${retryResponse.status}`)
        }

        return new NextResponse(retryResponse.body, {
          headers: {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache",
            Connection: "keep-alive",
          },
        })
      }

      throw new Error(`MISO API 오류: ${misoResponse.status}`)
    }

    // 스트리밍 응답 반환
    return new NextResponse(misoResponse.body, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    })
  } catch (error) {
    console.error("[v0] API 라우트 오류:", error)
    return NextResponse.json({ error: "서버 오류가 발생했습니다." }, { status: 500 })
  }
}
