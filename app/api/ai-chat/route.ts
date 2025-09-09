import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { question } = await request.json()

    if (!question?.trim()) {
      return NextResponse.json({ error: "질문을 입력해주세요." }, { status: 400 })
    }

    const misoEndpoint = process.env.MISO_ENDPOINT?.trim()
    const misoApiKey = process.env.MISO_API_KEY?.trim()

    console.log("[v0] 환경변수 확인:", {
      hasEndpoint: !!misoEndpoint,
      hasApiKey: !!misoApiKey,
      endpointLength: misoEndpoint?.length || 0,
    })

    if (!misoEndpoint || !misoApiKey) {
      return NextResponse.json(
        {
          error: "환경변수 설정이 필요합니다.",
          details: "MISO_ENDPOINT와 MISO_API_KEY를 설정해주세요.",
        },
        { status: 500 },
      )
    }

    const requestBody = {
      inputs: {
        product_id: "easy-laser-manual",
        user_query: question,
      },
      mode: "blocking",
      user: "gs-menuai-user",
    }

    console.log("[v0] MISO API 호출 시작 (blocking 모드):", {
      endpoint: `${misoEndpoint}/workflows/run`,
      hasAuth: !!misoApiKey,
      mode: "blocking",
    })

    const misoResponse = await fetch(`${misoEndpoint}/workflows/run`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${misoApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    })

    console.log("[v0] MISO API 응답:", {
      status: misoResponse.status,
      statusText: misoResponse.statusText,
      ok: misoResponse.ok,
    })

    if (!misoResponse.ok) {
      const errorText = await misoResponse.text()
      console.log("[v0] MISO API 에러 응답:", errorText)

      let errorMessage = `AI 서비스 오류 (${misoResponse.status})`

      if (misoResponse.status === 401) {
        errorMessage = "API 인증 실패 - API 키를 확인해주세요"
      } else if (misoResponse.status === 404) {
        errorMessage = "워크플로우를 찾을 수 없음 - 엔드포인트를 확인해주세요"
      } else if (misoResponse.status === 400) {
        errorMessage = "잘못된 요청 - 워크플로우 설정을 확인해주세요"
      }

      return NextResponse.json(
        {
          error: errorMessage,
          details: errorText,
        },
        { status: 500 },
      )
    }

    const responseData = await misoResponse.json()
    console.log("[v0] MISO API JSON 응답:", responseData)

    // outputs 추출 (가이드 준수: blocking 모드에서 data.outputs 또는 outputs)
    const outputs = responseData?.data?.outputs ?? responseData?.outputs

    let result = ""

    if (typeof outputs === "string") {
      result = outputs
    } else if (outputs && typeof outputs === "object") {
      // 일반적인 키 우선순위로 추출
      if (typeof outputs.result === "string") {
        result = outputs.result
      } else if (typeof outputs.RESULT === "string") {
        result = outputs.RESULT
      } else if (typeof (outputs as any).text === "string") {
        result = (outputs as any).text
      } else if (typeof (outputs as any).answer === "string") {
        result = (outputs as any).answer
      } else {
        const stringValues = Object.values(outputs).filter((v) => typeof v === "string") as string[]
        if (stringValues.length) {
          result = stringValues.join("\n\n")
        }
      }
    }

    if (!result) {
      console.log("[v0] result 키를 찾지 못함. 전체 응답:", JSON.stringify(responseData, null, 2))
      return NextResponse.json(
        {
          success: false,
          error: "응답에 result가 없습니다.",
          details: "워크플로우의 outputs.result 구성을 확인해주세요.",
        },
        { status: 200 },
      )
    }

    return NextResponse.json({ success: true, result, timestamp: new Date().toISOString() })
  } catch (error) {
    console.log("[v0] API 라우트 전체 오류:", error)
    return NextResponse.json(
      {
        error: "서버 오류가 발생했습니다.",
        details: error instanceof Error ? error.message : "알 수 없는 오류",
      },
      { status: 500 },
    )
  }
}
