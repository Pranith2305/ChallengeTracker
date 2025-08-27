import { Badge } from "@/components/ui/badge"

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="bg-purple-50 text-[#8B3DFF] border-purple-200 px-6 py-3 mb-6">
            ⚡ Simple 3-Step Process
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            How <span style={{ color: "#8B3DFF" }}>Pihu Note Taker</span> Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From conversation to decision in minutes. Our AI handles the heavy lifting so you can focus on what matters
            most.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {/* Step 1 */}
          <div className="text-center group animate-slide-up">
            <div className="relative mb-8">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#8B3DFF]/10 to-purple-100 flex items-center justify-center border border-[#8B3DFF]/20 group-hover:border-[#8B3DFF]/40 transition-all duration-300">
                <div className="w-8 h-8 rounded-lg bg-[#8B3DFF] flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-[#8B3DFF] rounded-full flex items-center justify-center text-white font-semibold text-xs">
                1
              </div>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-[#8B3DFF] transition-colors">
              Real-Time Transcription
            </h3>

            {/* Visual Demo */}
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6 mb-6 border border-purple-200 group-hover:shadow-lg transition-shadow">
              <div className="space-y-3">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs font-medium text-gray-600">Live Recording</span>
                </div>
                <div className="bg-white/70 rounded-lg p-3 text-left">
                  <div className="text-xs text-gray-500 mb-1">Interviewer</div>
                  <div className="text-sm text-gray-800">"Tell me about your React experience"</div>
                </div>
                <div className="bg-blue-50 rounded-lg p-3 text-left">
                  <div className="text-xs text-gray-500 mb-1">Candidate</div>
                  <div className="text-sm text-gray-800">"I have 3+ years building..."</div>
                </div>
              </div>
            </div>

            <p className="text-gray-600 leading-relaxed">
              Pihu captures every word with perfect accuracy, automatically identifying speakers and organizing the
              conversation flow.
            </p>
          </div>

          {/* Step 2 */}
          <div className="text-center group animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="relative mb-8">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-blue-500/10 to-indigo-100 flex items-center justify-center border border-blue-500/20 group-hover:border-blue-500/40 transition-all duration-300">
                <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold text-xs">
                2
              </div>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
              AI Skill Detection
            </h3>

            {/* Visual Demo */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 mb-6 border border-blue-200 group-hover:shadow-lg transition-shadow">
              <div className="space-y-3">
                <div className="text-sm text-gray-700 mb-3 text-left">
                  "I'm experienced with <span className="bg-yellow-200 px-1 rounded animate-pulse">React</span> and{" "}
                  <span className="bg-yellow-200 px-1 rounded animate-pulse" style={{ animationDelay: "0.5s" }}>
                    Node.js
                  </span>
                  "
                </div>
                <div className="flex flex-wrap gap-2 justify-center">
                  <Badge className="bg-[#8B3DFF] text-white text-xs animate-bounce-in">React</Badge>
                  <Badge
                    className="bg-green-500 text-white text-xs animate-bounce-in"
                    style={{ animationDelay: "0.3s" }}
                  >
                    Node.js
                  </Badge>
                  <Badge
                    className="bg-blue-500 text-white text-xs animate-bounce-in"
                    style={{ animationDelay: "0.6s" }}
                  >
                    Frontend
                  </Badge>
                  <Badge
                    className="bg-purple-500 text-white text-xs animate-bounce-in"
                    style={{ animationDelay: "0.9s" }}
                  >
                    3+ Years
                  </Badge>
                </div>
              </div>
            </div>

            <p className="text-gray-600 leading-relaxed">
              Our AI instantly identifies and tags technical skills, soft skills, and experience levels as they're
              mentioned in conversation.
            </p>
          </div>

          {/* Step 3 */}
          <div className="text-center group animate-slide-up" style={{ animationDelay: "0.4s" }}>
            <div className="relative mb-8">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-green-500/10 to-emerald-100 flex items-center justify-center border border-green-500/20 group-hover:border-green-500/40 transition-all duration-300">
                <div className="w-8 h-8 rounded-lg bg-green-500 flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 0v12h8V4H6z"
                      clipRule="evenodd"
                    />
                    <path d="M8 6h4v2H8V6zM8 10h4v2H8v-2z" />
                  </svg>
                </div>
              </div>
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white font-semibold text-xs">
                3
              </div>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-green-600 transition-colors">
              Instant Summary
            </h3>

            {/* Visual Demo */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 mb-6 border border-green-200 group-hover:shadow-lg transition-shadow">
              <div className="bg-white/80 rounded-lg p-4">
                <div className="text-sm font-medium text-green-700 mb-3 text-left">📊 Interview Summary</div>
                <div className="space-y-2 text-left">
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Strong technical background</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>Excellent communication skills</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span>Leadership potential identified</span>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-800 text-xs mt-3">✅ Recommended for next round</Badge>
              </div>
            </div>

            <p className="text-gray-600 leading-relaxed">
              Get a comprehensive summary with key insights, skill assessments, and hiring recommendations within
              seconds of ending the interview.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
