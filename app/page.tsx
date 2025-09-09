import { QRScanner } from "@/components/qr-scanner"
// import { ChatBot } from "@/components/chat-bot"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="border-b border-slate-700 sticky top-0 z-40 shadow-lg bg-white">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
                style={{
                  background: "linear-gradient(135deg, #2563eb 0%, #4338ca 100%)",
                }}
              >
                <span
                  className="font-bold text-lg drop-shadow-md"
                  style={{
                    color: "#000000 !important",
                    textShadow: "none",
                  }}
                >
                  GS
                </span>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-slate-900 bg-white p-4 rounded-lg border-2 border-slate-200">
                  GS MENUAI
                </h1>
                <p className="text-sm text-slate-700 bg-white p-4 rounded-lg border-2 border-slate-200">
                  해상풍력 장비 지원 시스템
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-slate-900 bg-white p-4 rounded-lg border-2 border-slate-200">
                GS엔텍
              </p>
              <p className="text-xs text-slate-700 bg-white p-4 rounded-lg border-2 border-slate-200">
                Offshore Wind Solutions
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12 relative z-50">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <section className="text-center mb-16 rounded-3xl p-12 shadow-2xl backdrop-blur-sm relative z-50 bg-white border-2 border-slate-200">
            <h2 className="text-5xl font-bold mb-6 text-slate-900">스마트한 장비 관리</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto font-medium text-slate-900 bg-white p-4 rounded-lg border border-slate-200">
              QR코드 스캔만으로 필요한 정보에 바로 접근
            </p>

            {/* Feature Cards */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="bg-white rounded-2xl p-6 border-2 border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">즉시 접근</h3>
                <p className="text-gray-700 text-sm">QR코드 스캔으로 필요한 정보에 바로 접근</p>
              </div>

              <div className="bg-white rounded-2xl p-6 border-2 border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 01-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">AI 지원</h3>
                <p className="text-gray-700 text-sm">스마트한 AI가 맞춤형 답변 제공</p>
              </div>

              <div className="bg-white rounded-2xl p-6 border-2 border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">통합 관리</h3>
                <p className="text-gray-700 text-sm">매뉴얼, 노하우, 고장사례 통합 관리</p>
              </div>
            </div>
          </section>

          {/* QR Scanner Section */}
          <section className="bg-white rounded-3xl p-8 shadow-2xl backdrop-blur-sm border-2 border-slate-200">
            <QRScanner />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-700 mt-16">
        <div className="container mx-auto px-6 py-8">
          <div className="text-center">
            <p className="text-slate-300 text-sm">© 2025 GS엔텍. 해상풍력 하부구조물 전문 기업</p>
            <p className="text-slate-400 text-xs mt-2">Powered by GS MENUAI - Smart Equipment Management System</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
