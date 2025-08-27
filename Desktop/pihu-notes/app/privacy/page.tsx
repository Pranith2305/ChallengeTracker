import Link from "next/link"
import Image from "next/image"

export default function Privacy() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="flex items-center gap-3">
              <Image src="/pihu-logo.png" alt="Pihu Logo" width={32} height={32} />
              <span className="text-xl font-bold text-gray-900">PihuNotes</span>
            </Link>
            <Link href="/" className="text-gray-600 hover:text-gray-900 transition-colors">
              ← Back to Home
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
          <p className="text-xl text-gray-600">
            Your privacy is important to us. Learn how we collect, use, and protect your data.
          </p>
          <p className="text-sm text-gray-500 mt-4">Last updated: December 15, 2024</p>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Information We Collect</h2>
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Personal Information</h3>
              <p className="text-gray-600 mb-4">
                We collect information you provide directly to us, such as when you create an account, use our services,
                or contact us for support. This may include:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
                <li>Name and contact information (email address, phone number)</li>
                <li>Company information and job title</li>
                <li>Account credentials and preferences</li>
                <li>Payment and billing information</li>
                <li>Communications with our support team</li>
              </ul>

              <h3 className="text-lg font-semibold text-gray-900 mb-3">Interview Data</h3>
              <p className="text-gray-600 mb-4">When you use PihuNotes for interviews, we process:</p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
                <li>Audio recordings and transcriptions</li>
                <li>Interview notes and summaries</li>
                <li>Candidate information (when provided)</li>
                <li>AI-generated insights and recommendations</li>
              </ul>

              <h3 className="text-lg font-semibold text-gray-900 mb-3">Usage Information</h3>
              <p className="text-gray-600 mb-4">
                We automatically collect certain information about your use of our services:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
                <li>Device information and browser type</li>
                <li>IP address and location data</li>
                <li>Usage patterns and feature interactions</li>
                <li>Performance and error logs</li>
              </ul>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. How We Use Your Information</h2>
            <div className="mb-8">
              <p className="text-gray-600 mb-4">We use the information we collect to:</p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
                <li>Provide, maintain, and improve our services</li>
                <li>Process transactions and send related information</li>
                <li>Send technical notices, updates, and support messages</li>
                <li>Respond to your comments, questions, and customer service requests</li>
                <li>Develop new features and enhance user experience</li>
                <li>Monitor and analyze trends, usage, and activities</li>
                <li>Detect, investigate, and prevent fraudulent transactions and other illegal activities</li>
              </ul>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Data Security</h2>
            <div className="mb-8">
              <p className="text-gray-600 mb-4">
                We implement appropriate technical and organizational measures to protect your personal information
                against unauthorized access, alteration, disclosure, or destruction:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
                <li>End-to-end encryption for all data transmission</li>
                <li>AES-256 encryption for data at rest</li>
                <li>Regular security audits and penetration testing</li>
                <li>Access controls and employee training</li>
                <li>SOC 2 Type II compliance</li>
                <li>GDPR and CCPA compliance</li>
              </ul>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Data Sharing and Disclosure</h2>
            <div className="mb-8">
              <p className="text-gray-600 mb-4">
                We do not sell, trade, or otherwise transfer your personal information to third parties, except in the
                following circumstances:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
                <li>With your explicit consent</li>
                <li>To comply with legal obligations or court orders</li>
                <li>To protect our rights, property, or safety</li>
                <li>
                  With trusted service providers who assist in our operations (under strict confidentiality agreements)
                </li>
                <li>In connection with a merger, acquisition, or sale of assets</li>
              </ul>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Data Retention</h2>
            <div className="mb-8">
              <p className="text-gray-600 mb-4">
                We retain your information for as long as necessary to provide our services and fulfill the purposes
                outlined in this policy:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
                <li>Account information: Until account deletion</li>
                <li>Interview data: 7 years or as specified in your data retention settings</li>
                <li>Usage logs: 2 years for security and analytics purposes</li>
                <li>Support communications: 3 years</li>
              </ul>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Your Rights</h2>
            <div className="mb-8">
              <p className="text-gray-600 mb-4">
                Depending on your location, you may have the following rights regarding your personal information:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
                <li>Access: Request a copy of your personal information</li>
                <li>Rectification: Correct inaccurate or incomplete information</li>
                <li>Erasure: Request deletion of your personal information</li>
                <li>Portability: Receive your data in a structured, machine-readable format</li>
                <li>Restriction: Limit how we process your information</li>
                <li>Objection: Object to processing based on legitimate interests</li>
              </ul>
              <p className="text-gray-600">To exercise these rights, please contact us at privacy@pihunotes.com.</p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. International Data Transfers</h2>
            <div className="mb-8">
              <p className="text-gray-600 mb-4">
                Your information may be transferred to and processed in countries other than your own. We ensure
                appropriate safeguards are in place, including:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
                <li>Standard Contractual Clauses approved by the European Commission</li>
                <li>Adequacy decisions for certain countries</li>
                <li>Certification schemes and codes of conduct</li>
              </ul>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Changes to This Policy</h2>
            <div className="mb-8">
              <p className="text-gray-600 mb-4">
                We may update this privacy policy from time to time. We will notify you of any material changes by
                posting the new policy on this page and updating the "Last updated" date. We encourage you to review
                this policy periodically.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Contact Us</h2>
            <div className="mb-8">
              <p className="text-gray-600 mb-4">
                If you have any questions about this privacy policy or our data practices, please contact us:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-600 mb-2">
                  <strong>Email:</strong> privacy@pihunotes.com
                </p>
                <p className="text-gray-600 mb-2">
                  <strong>Address:</strong> 123 Innovation Drive, San Francisco, CA 94105
                </p>
                <p className="text-gray-600">
                  <strong>Data Protection Officer:</strong> dpo@pihunotes.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer with Extension Downloads */}
      <footer className="bg-black text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <img src="/pihu-logo.png" alt="Pihu" className="w-8 h-8" />
                <span className="text-xl font-bold">PihuNotes</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                AI-powered interview assistant that transforms how HR teams conduct and analyze interviews.
              </p>
              <div className="flex gap-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Extension Downloads */}
            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Get Extension</h4>
              <div className="space-y-3">
                <a
                  href="#"
                  className="flex items-center gap-3 p-3 bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors group"
                >
                  <img src="/chrome-icon.png" alt="Chrome" className="w-6 h-6" />
                  <div>
                    <div className="text-sm font-medium group-hover:text-[#8B3DFF] transition-colors">
                      Chrome Extension
                    </div>
                    <div className="text-xs text-gray-400">Available now</div>
                  </div>
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 p-3 bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors group"
                >
                  <img src="/edge-icon.png" alt="Edge" className="w-6 h-6" />
                  <div>
                    <div className="text-sm font-medium group-hover:text-[#8B3DFF] transition-colors">
                      Edge Extension
                    </div>
                    <div className="text-xs text-gray-400">Available now</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Product Links */}
            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/#features" className="hover:text-white transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="/#pricing" className="hover:text-white transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/start-trial" className="hover:text-white transition-colors">
                    Free Trial
                  </Link>
                </li>
              </ul>
            </div>

            {/* Support Links */}
            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/help-center" className="hover:text-white transition-colors">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-white transition-colors">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
                    Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-gray-800 pt-8 mt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-gray-400 text-sm">© 2025 PihuNotes. All rights reserved.</div>
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span>Compatible with:</span>
                <div className="flex items-center gap-2">
                  <img src="/microsoft-teams-logo.png" alt="Microsoft Teams" className="w-6 h-6" />
                  <img src="/google-meet-logo.png" alt="Google Meet" className="w-6 h-6" />
                  <img src="/zoom-logo.png" alt="Zoom" className="w-6 h-6" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
