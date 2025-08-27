"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import {
  CreditCard,
  Download,
  Calendar,
  DollarSign,
  TrendingUp,
  Users,
  Zap,
  X,
  Check,
  Star,
  Shield,
  Clock,
  FileText,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import DashboardSidebar from "@/components/dashboard/DashboardSidebar"
import DashboardTopBar from "@/components/dashboard/DashboardTopBar"

export default function BillingPage() {
  const [activeTab, setActiveTab] = useState("my-notes")
  const [showSettings, setShowSettings] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [selectedPaymentGateway, setSelectedPaymentGateway] = useState("")
  const [paymentProcessing, setPaymentProcessing] = useState(false)
  const [showBillingModal, setShowBillingModal] = useState(false)
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState("")
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [confirmationAction, setConfirmationAction] = useState("")
  const [showInvoiceModal, setShowInvoiceModal] = useState(false)
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null)

  const [paymentForm, setPaymentForm] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardholderName: "",
    billingAddress: "",
    city: "",
    zipCode: "",
    country: "",
  })

  const [billingForm, setBillingForm] = useState({
    billingEmail: "billing@company.com",
    companyName: "TechCorp Inc.",
    taxId: "",
    address: "123 Business Ave",
    city: "San Francisco",
    state: "CA",
    zipCode: "94102",
    country: "United States",
  })

  const notifications = [
    { id: 1, message: "New interview scheduled", read: false },
    { id: 2, message: "Report generated", read: true },
  ]

  const setNotifications = (newNotifications: any) => {
    // Handle notifications update
  }

  const profileData = {
    name: "Sarah Johnson",
    email: "sarah.johnson@company.com",
    phone: "+1 (555) 123-4567",
    company: "TechCorp Inc.",
    role: "Senior HR Manager",
    department: "Human Resources",
    location: "San Francisco, CA",
    timezone: "Pacific Standard Time (PST)",
    avatar: "/generic-user-avatar.png",
  }

  const billingData = {
    plan: "Pro",
    status: "Active",
    nextBilling: "March 15, 2025",
    amount: "$49.99",
    paymentMethod: "**** **** **** 4532",
    billingEmail: "billing@company.com",
  }

  const billingHistory = [
    {
      date: "Feb 15, 2025",
      amount: "$49.99",
      status: "Paid",
      invoice: "INV-2025-002",
      details: {
        invoiceNumber: "INV-2025-002",
        issueDate: "Feb 15, 2025",
        dueDate: "Feb 15, 2025",
        paidDate: "Feb 15, 2025",
        billingPeriod: "Feb 15, 2025 - Mar 14, 2025",
        subtotal: "$49.99",
        tax: "$0.00",
        total: "$49.99",
        lineItems: [{ description: "PihuNotes Pro Plan", quantity: 1, unitPrice: "$49.99", total: "$49.99" }],
      },
    },
    {
      date: "Jan 15, 2025",
      amount: "$49.99",
      status: "Paid",
      invoice: "INV-2025-001",
      details: {
        invoiceNumber: "INV-2025-001",
        issueDate: "Jan 15, 2025",
        dueDate: "Jan 15, 2025",
        paidDate: "Jan 15, 2025",
        billingPeriod: "Jan 15, 2025 - Feb 14, 2025",
        subtotal: "$49.99",
        tax: "$0.00",
        total: "$49.99",
        lineItems: [{ description: "PihuNotes Pro Plan", quantity: 1, unitPrice: "$49.99", total: "$49.99" }],
      },
    },
    {
      date: "Dec 15, 2024",
      amount: "$49.99",
      status: "Paid",
      invoice: "INV-2024-012",
      details: {
        invoiceNumber: "INV-2024-012",
        issueDate: "Dec 15, 2024",
        dueDate: "Dec 15, 2024",
        paidDate: "Dec 15, 2024",
        billingPeriod: "Dec 15, 2024 - Jan 14, 2025",
        subtotal: "$49.99",
        tax: "$0.00",
        total: "$49.99",
        lineItems: [{ description: "PihuNotes Pro Plan", quantity: 1, unitPrice: "$49.99", total: "$49.99" }],
      },
    },
  ]

  const subscriptionPlans = [
    {
      id: "starter",
      name: "Starter",
      price: "$19",
      period: "/month",
      description: "Perfect for small teams getting started",
      features: ["Up to 25 interviews/month", "Basic AI insights", "5GB storage", "Email support", "Chrome extension"],
      popular: false,
    },
    {
      id: "pro",
      name: "Pro",
      price: "$49",
      period: "/month",
      description: "Ideal for growing HR teams",
      features: [
        "Up to 100 interviews/month",
        "Advanced AI analytics",
        "25GB storage",
        "Priority support",
        "All platform extensions",
        "Custom integrations",
        "Advanced reporting",
      ],
      popular: true,
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: "$99",
      period: "/month",
      description: "For large organizations with advanced needs",
      features: [
        "Unlimited interviews",
        "Premium AI insights",
        "100GB storage",
        "24/7 phone support",
        "White-label solution",
        "API access",
        "Custom workflows",
        "Dedicated account manager",
      ],
      popular: false,
    },
  ]

  const handlePaymentUpdate = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle payment method update logic here
    console.log("Payment method updated:", paymentForm)
    setShowPaymentModal(false)
    // Reset form
    setPaymentForm({
      cardNumber: "",
      expiryDate: "",
      cvv: "",
      cardholderName: "",
      billingAddress: "",
      city: "",
      zipCode: "",
      country: "",
    })
  }

  const handleBillingUpdate = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle billing info update logic here
    console.log("Billing info updated:", billingForm)
    setShowBillingModal(false)
  }

  const handleUpgradePlan = (planId: string) => {
    setSelectedPlan(planId)
    setShowPaymentModal(true)
  }

  const handleManageSubscription = (action: string) => {
    setConfirmationAction(action)
    setShowConfirmation(true)
  }

  const confirmAction = () => {
    console.log(`Action confirmed: ${confirmationAction}`, selectedPlan)
    setShowConfirmation(false)
    setShowUpgradeModal(false)
    setShowSubscriptionModal(false)
    // Handle the actual subscription change logic here
  }

  const handleViewInvoice = (invoice: any) => {
    setSelectedInvoice(invoice)
    setShowInvoiceModal(true)
  }

  const handlePaymentGateway = async (gateway: string) => {
    setSelectedPaymentGateway(gateway)
    setPaymentProcessing(true)

    try {
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000))

      if (gateway === "stripe") {
        // Stripe integration logic would go here
        console.log("Processing payment with Stripe for plan:", selectedPlan)
        // window.open('https://checkout.stripe.com/...', '_blank')
      } else if (gateway === "razorpay") {
        // Razorpay integration logic would go here
        console.log("Processing payment with Razorpay for plan:", selectedPlan)
        // const rzp = new window.Razorpay(options)
        // rzp.open()
      }

      // Show success message
      alert("Payment processed successfully! Your plan has been upgraded.")
      setShowPaymentModal(false)
    } catch (error) {
      console.error("Payment failed:", error)
      alert("Payment failed. Please try again.")
    } finally {
      setPaymentProcessing(false)
    }
  }

  const plans = subscriptionPlans

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <DashboardSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        showSettings={showSettings}
        setShowSettings={setShowSettings}
        notifications={notifications}
        profileData={profileData}
      />

      <div className="flex-1 flex flex-col ml-64">
        <DashboardTopBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          notifications={notifications}
          setNotifications={setNotifications}
        />

        <div className="bg-white border-b border-gray-200 px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
                <Link href="/dashboard" className="hover:text-gray-700">
                  Dashboard
                </Link>
                <span>/</span>
                <span className="text-gray-900">Billing</span>
              </nav>
              <h1 className="text-xl font-semibold text-gray-900">Billing & Subscription</h1>
              <p className="text-gray-600 mt-1">Manage your subscription, usage, and billing information</p>
            </div>
          </div>
        </div>

        <main className="flex-1 p-8 overflow-auto bg-gray-50">
          <div className="max-w-6xl mx-auto space-y-8">
            <Card className="border-0 shadow-sm bg-gradient-to-r from-[#8B3DFF] to-[#7A35E6] text-white">
              <CardContent className="p-8">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                        <Zap className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold">{billingData.plan} Plan</h2>
                        <p className="text-white/80">Perfect for growing teams</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <p className="text-white/80 text-sm">Next Billing</p>
                        <p className="text-lg font-semibold">{billingData.nextBilling}</p>
                      </div>
                      <div>
                        <p className="text-white/80 text-sm">Monthly Cost</p>
                        <p className="text-lg font-semibold">{billingData.amount}</p>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className="bg-white/20 text-white border-white/30 mb-4">{billingData.status}</Badge>
                    <div className="space-y-2">
                      <Button
                        variant="secondary"
                        className="w-full bg-white text-[#8B3DFF] hover:bg-gray-100 cursor-pointer"
                        onClick={() => setShowUpgradeModal(true)}
                      >
                        Upgrade Plan
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full border-white/30 text-white hover:bg-white/10 bg-transparent cursor-pointer"
                        onClick={() => setShowSubscriptionModal(true)}
                      >
                        Manage Subscription
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <Card className="border-0 shadow-sm">
                  <CardHeader className="pb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <CardTitle className="text-lg font-semibold text-gray-900">Usage Overview</CardTitle>
                        <p className="text-sm text-gray-600 mt-1">Current billing period usage</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-8">
                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <div className="flex items-center space-x-2">
                          <Users className="w-4 h-4 text-gray-600" />
                          <span className="font-medium text-gray-900">Interviews Conducted</span>
                        </div>
                        <span className="text-sm text-gray-600">47 / 100</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className="bg-gradient-to-r from-[#8B3DFF] to-[#7A35E6] h-3 rounded-full transition-all duration-300"
                          style={{ width: "47%" }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">53 interviews remaining this month</p>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <div className="flex items-center space-x-2">
                          <Download className="w-4 h-4 text-gray-600" />
                          <span className="font-medium text-gray-900">Storage Used</span>
                        </div>
                        <span className="text-sm text-gray-600">2.3 GB / 10 GB</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all duration-300"
                          style={{ width: "23%" }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">7.7 GB storage remaining</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-sm">
                  <CardHeader className="pb-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <CardTitle className="text-lg font-semibold text-gray-900">Billing History</CardTitle>
                          <p className="text-sm text-gray-600 mt-1">Your recent transactions and invoices</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="cursor-pointer bg-transparent">
                        Download All
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-hidden">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-gray-200">
                            <th className="text-left py-3 px-4 font-medium text-gray-700">Date</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-700">Amount</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-700">Invoice</th>
                          </tr>
                        </thead>
                        <tbody>
                          {billingHistory.map((item, index) => (
                            <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                              <td className="py-4 px-4 text-gray-900">{item.date}</td>
                              <td className="py-4 px-4 font-medium text-gray-900">{item.amount}</td>
                              <td className="py-4 px-4">
                                <Badge variant="secondary" className="bg-green-100 text-green-700">
                                  {item.status}
                                </Badge>
                              </td>
                              <td className="py-4 px-4">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="cursor-pointer text-[#8B3DFF] hover:text-[#7A35E6]"
                                  onClick={() => handleViewInvoice(item)}
                                >
                                  {item.invoice}
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card className="border-0 shadow-sm">
                  <CardHeader className="pb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
                        <CreditCard className="w-5 h-5 text-orange-600" />
                      </div>
                      <div>
                        <CardTitle className="text-base font-semibold text-gray-900">Payment Method</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                          <CreditCard className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{billingData.paymentMethod}</p>
                          <p className="text-sm text-gray-600">Expires 12/26</p>
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      className="w-full cursor-pointer bg-transparent"
                      onClick={() => setShowPaymentModal(true)}
                    >
                      Update Payment Method
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-sm">
                  <CardHeader className="pb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                        <DollarSign className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <CardTitle className="text-base font-semibold text-gray-900">Billing Details</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-600">Billing Email</p>
                      <p className="font-medium text-gray-900">{billingData.billingEmail}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Company Name</p>
                      <p className="font-medium text-gray-900">{billingForm.companyName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Tax ID (Optional)</p>
                      <p className="font-medium text-gray-900">{billingForm.taxId || "Not provided"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Address</p>
                      <p className="font-medium text-gray-900">{billingForm.address}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">City</p>
                        <p className="font-medium text-gray-900">{billingForm.city}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">State</p>
                        <p className="font-medium text-gray-900">{billingForm.state}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">ZIP Code</p>
                        <p className="font-medium text-gray-900">{billingForm.zipCode}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Country</p>
                        <p className="font-medium text-gray-900">{billingForm.country}</p>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      className="w-full cursor-pointer bg-transparent"
                      onClick={() => setShowBillingModal(true)}
                    >
                      Update Billing Info
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>

        {showUpgradeModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900">Choose Your Plan</h2>
                  <p className="text-gray-600 mt-1">Select the perfect plan for your team's needs</p>
                </div>
                <button
                  onClick={() => setShowUpgradeModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {subscriptionPlans.map((plan) => (
                    <div
                      key={plan.id}
                      className={`relative rounded-lg border-2 p-6 ${
                        plan.popular
                          ? "border-[#8B3DFF] bg-gradient-to-b from-[#8B3DFF]/5 to-transparent"
                          : "border-gray-200 bg-white"
                      }`}
                    >
                      {plan.popular && (
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                          <Badge className="bg-[#8B3DFF] text-white px-3 py-1">
                            <Star className="w-3 h-3 mr-1" />
                            Most Popular
                          </Badge>
                        </div>
                      )}

                      <div className="text-center mb-6">
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">{plan.name}</h3>
                        <div className="flex items-baseline justify-center mb-2">
                          <span className="text-3xl font-bold text-gray-900">{plan.price}</span>
                          <span className="text-gray-600 ml-1">{plan.period}</span>
                        </div>
                        <p className="text-sm text-gray-600">{plan.description}</p>
                      </div>

                      <ul className="space-y-3 mb-6">
                        {plan.features.map((feature, index) => (
                          <li key={index} className="flex items-center text-sm">
                            <Check className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                            <span className="text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <Button
                        className={`w-full ${
                          plan.popular
                            ? "bg-[#8B3DFF] hover:bg-[#7A35E6] text-white"
                            : "bg-gray-100 hover:bg-gray-200 text-gray-900"
                        } cursor-pointer`}
                        onClick={() => handleUpgradePlan(plan.id)}
                      >
                        {billingData.plan.toLowerCase() === plan.name.toLowerCase() ? "Current Plan" : "Select Plan"}
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {showSubscriptionModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Manage Subscription</h2>
                <button
                  onClick={() => setShowSubscriptionModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-10 h-10 bg-[#8B3DFF] rounded-lg flex items-center justify-center">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Current Plan: {billingData.plan}</h3>
                      <p className="text-sm text-gray-600">{billingData.amount}/month</p>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">
                    <p>Next billing: {billingData.nextBilling}</p>
                    <p>
                      Status: <span className="text-green-600 font-medium">{billingData.status}</span>
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full justify-start cursor-pointer bg-transparent"
                    onClick={() => handleManageSubscription("pause")}
                  >
                    <Clock className="w-4 h-4 mr-3" />
                    Pause Subscription
                  </Button>

                  <Button
                    variant="outline"
                    className="w-full justify-start cursor-pointer bg-transparent"
                    onClick={() => setShowUpgradeModal(true)}
                  >
                    <TrendingUp className="w-4 h-4 mr-3" />
                    Change Plan
                  </Button>

                  <Button
                    variant="outline"
                    className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 cursor-pointer bg-transparent"
                    onClick={() => handleManageSubscription("cancel")}
                  >
                    <X className="w-4 h-4 mr-3" />
                    Cancel Subscription
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {showConfirmation && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
              <div className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Shield className="w-5 h-5 text-orange-600" />
                  </div>
                  <h2 className="text-xl font-semibold text-gray-900">Confirm Action</h2>
                </div>

                <p className="text-gray-600 mb-6">
                  {confirmationAction === "upgrade" && selectedPlan
                    ? `Are you sure you want to upgrade to the ${subscriptionPlans.find((p) => p.id === selectedPlan)?.name} plan?`
                    : confirmationAction === "pause"
                      ? "Are you sure you want to pause your subscription? You'll lose access to premium features."
                      : confirmationAction === "cancel"
                        ? "Are you sure you want to cancel your subscription? This action cannot be undone."
                        : "Are you sure you want to proceed with this action?"}
                </p>

                <div className="flex space-x-3">
                  <Button variant="outline" onClick={() => setShowConfirmation(false)} className="flex-1">
                    Cancel
                  </Button>
                  <Button
                    onClick={confirmAction}
                    className={`flex-1 cursor-pointer ${
                      confirmationAction === "cancel"
                        ? "bg-red-600 hover:bg-red-700 text-white"
                        : "bg-[#8B3DFF] hover:bg-[#7A35E6] text-white"
                    }`}
                  >
                    Confirm
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {showPaymentModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Choose Payment Method</h2>
                <button
                  onClick={() => setShowPaymentModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                  disabled={paymentProcessing}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6">
                <div className="mb-6">
                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <h3 className="font-medium text-gray-900 mb-2">Selected Plan</h3>
                    <p className="text-sm text-gray-600">
                      {plans.find((p) => p.id === selectedPlan)?.name} -{" "}
                      {plans.find((p) => p.id === selectedPlan)?.price}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={() => handlePaymentGateway("stripe")}
                    disabled={paymentProcessing}
                    className="w-full flex items-center justify-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-[#8B3DFF] hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <div className="w-8 h-8 bg-[#635BFF] rounded flex items-center justify-center">
                      <CreditCard className="w-4 h-4 text-white" />
                    </div>
                    <div className="text-left">
                      <div className="font-medium text-gray-900">Pay with Stripe</div>
                      <div className="text-sm text-gray-600">Secure card payments</div>
                    </div>
                    {paymentProcessing && selectedPaymentGateway === "stripe" && (
                      <div className="w-4 h-4 border-2 border-[#8B3DFF] border-t-transparent rounded-full animate-spin" />
                    )}
                  </button>

                  <button
                    onClick={() => handlePaymentGateway("razorpay")}
                    disabled={paymentProcessing}
                    className="w-full flex items-center justify-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-[#8B3DFF] hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <div className="w-8 h-8 bg-[#3395FF] rounded flex items-center justify-center">
                      <DollarSign className="w-4 h-4 text-white" />
                    </div>
                    <div className="text-left">
                      <div className="font-medium text-gray-900">Pay with Razorpay</div>
                      <div className="text-sm text-gray-600">UPI, Cards, Net Banking</div>
                    </div>
                    {paymentProcessing && selectedPaymentGateway === "razorpay" && (
                      <div className="w-4 h-4 border-2 border-[#8B3DFF] border-t-transparent rounded-full animate-spin" />
                    )}
                  </button>
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-start gap-2">
                    <Shield className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-blue-800">
                      <p className="font-medium mb-1">Secure Payment</p>
                      <p>Your payment information is encrypted and secure. You can cancel anytime.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {showBillingModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Update Billing Information</h2>
                <button
                  onClick={() => setShowBillingModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleBillingUpdate} className="p-6 space-y-4">
                <div>
                  <Label htmlFor="billingEmail" className="text-sm font-medium text-gray-700">
                    Billing Email
                  </Label>
                  <Input
                    id="billingEmail"
                    type="email"
                    placeholder="billing@company.com"
                    value={billingForm.billingEmail}
                    onChange={(e) => setBillingForm({ ...billingForm, billingEmail: e.target.value })}
                    className="mt-1"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="companyName" className="text-sm font-medium text-gray-700">
                    Company Name
                  </Label>
                  <Input
                    id="companyName"
                    type="text"
                    placeholder="TechCorp Inc."
                    value={billingForm.companyName}
                    onChange={(e) => setBillingForm({ ...billingForm, companyName: e.target.value })}
                    className="mt-1"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="taxId" className="text-sm font-medium text-gray-700">
                    Tax ID (Optional)
                  </Label>
                  <Input
                    id="taxId"
                    type="text"
                    placeholder="12-3456789"
                    value={billingForm.taxId}
                    onChange={(e) => setBillingForm({ ...billingForm, taxId: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="address" className="text-sm font-medium text-gray-700">
                    Address
                  </Label>
                  <Input
                    id="address"
                    type="text"
                    placeholder="123 Business Ave"
                    value={billingForm.address}
                    onChange={(e) => setBillingForm({ ...billingForm, address: e.target.value })}
                    className="mt-1"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city" className="text-sm font-medium text-gray-700">
                      City
                    </Label>
                    <Input
                      id="city"
                      type="text"
                      placeholder="San Francisco"
                      value={billingForm.city}
                      onChange={(e) => setBillingForm({ ...billingForm, city: e.target.value })}
                      className="mt-1"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="state" className="text-sm font-medium text-gray-700">
                      State
                    </Label>
                    <Input
                      id="state"
                      type="text"
                      placeholder="CA"
                      value={billingForm.state}
                      onChange={(e) => setBillingForm({ ...billingForm, state: e.target.value })}
                      className="mt-1"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="zipCode" className="text-sm font-medium text-gray-700">
                      ZIP Code
                    </Label>
                    <Input
                      id="zipCode"
                      type="text"
                      placeholder="94102"
                      value={billingForm.zipCode}
                      onChange={(e) => setBillingForm({ ...billingForm, zipCode: e.target.value })}
                      className="mt-1"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="country" className="text-sm font-medium text-gray-700">
                      Country
                    </Label>
                    <Input
                      id="country"
                      type="text"
                      placeholder="United States"
                      value={billingForm.country}
                      onChange={(e) => setBillingForm({ ...billingForm, country: e.target.value })}
                      className="mt-1"
                      required
                    />
                  </div>
                </div>

                <div className="flex space-x-3 pt-4">
                  <Button type="button" variant="outline" onClick={() => setShowBillingModal(false)} className="flex-1">
                    Cancel
                  </Button>
                  <Button type="submit" className="flex-1 bg-[#8B3DFF] hover:bg-[#7A35E6] text-white">
                    Update Billing Info
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}

        {showInvoiceModal && selectedInvoice && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-semibold text-gray-900">Invoice Details</h2>
                    <p className="text-gray-600 mt-1">{selectedInvoice.details.invoiceNumber}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Button variant="outline" size="sm" className="cursor-pointer bg-transparent">
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF
                  </Button>
                  <button
                    onClick={() => setShowInvoiceModal(false)}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              <div className="p-8">
                {/* Invoice Header */}
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-[#8B3DFF] rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-lg">P</span>
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900">PihuNotes</h3>
                        <p className="text-gray-600">AI-Powered Interview Assistant</p>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600">
                      <p>123 Innovation Drive</p>
                      <p>San Francisco, CA 94102</p>
                      <p>United States</p>
                      <p className="mt-2">support@pihunotes.com</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">INVOICE</h1>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p>
                        <span className="font-medium">Invoice #:</span> {selectedInvoice.details.invoiceNumber}
                      </p>
                      <p>
                        <span className="font-medium">Issue Date:</span> {selectedInvoice.details.issueDate}
                      </p>
                      <p>
                        <span className="font-medium">Due Date:</span> {selectedInvoice.details.dueDate}
                      </p>
                      <p>
                        <span className="font-medium">Paid Date:</span> {selectedInvoice.details.paidDate}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bill To Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Bill To:</h4>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p className="font-medium text-gray-900">{billingForm.companyName}</p>
                      <p>{profileData.name}</p>
                      <p>{billingForm.address}</p>
                      <p>
                        {billingForm.city}, {billingForm.state} {billingForm.zipCode}
                      </p>
                      <p>{billingForm.country}</p>
                      <p className="mt-2">{billingForm.billingEmail}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Billing Period:</h4>
                    <div className="text-sm text-gray-600">
                      <p>{selectedInvoice.details.billingPeriod}</p>
                    </div>

                    <h4 className="font-semibold text-gray-900 mb-3 mt-6">Payment Method:</h4>
                    <div className="text-sm text-gray-600">
                      <p>Credit Card ending in 4532</p>
                      <p className="text-green-600 font-medium mt-1">✓ Paid</p>
                    </div>
                  </div>
                </div>

                {/* Line Items */}
                <div className="mb-8">
                  <div className="bg-gray-50 rounded-lg overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-gray-100">
                        <tr>
                          <th className="text-left py-3 px-4 font-medium text-gray-700">Description</th>
                          <th className="text-center py-3 px-4 font-medium text-gray-700">Qty</th>
                          <th className="text-right py-3 px-4 font-medium text-gray-700">Unit Price</th>
                          <th className="text-right py-3 px-4 font-medium text-gray-700">Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedInvoice.details.lineItems.map((item: any, index: number) => (
                          <tr key={index} className="border-t border-gray-200">
                            <td className="py-4 px-4">
                              <div>
                                <p className="font-medium text-gray-900">{item.description}</p>
                                <p className="text-sm text-gray-600">Monthly subscription</p>
                              </div>
                            </td>
                            <td className="py-4 px-4 text-center text-gray-900">{item.quantity}</td>
                            <td className="py-4 px-4 text-right text-gray-900">{item.unitPrice}</td>
                            <td className="py-4 px-4 text-right font-medium text-gray-900">{item.total}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Totals */}
                <div className="flex justify-end mb-8">
                  <div className="w-64">
                    <div className="space-y-2">
                      <div className="flex justify-between py-2">
                        <span className="text-gray-600">Subtotal:</span>
                        <span className="font-medium text-gray-900">{selectedInvoice.details.subtotal}</span>
                      </div>
                      <div className="flex justify-between py-2">
                        <span className="text-gray-600">Tax:</span>
                        <span className="font-medium text-gray-900">{selectedInvoice.details.tax}</span>
                      </div>
                      <div className="border-t border-gray-200 pt-2">
                        <div className="flex justify-between py-2">
                          <span className="text-lg font-semibold text-gray-900">Total:</span>
                          <span className="text-lg font-bold text-gray-900">{selectedInvoice.details.total}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="border-t border-gray-200 pt-6">
                  <div className="text-sm text-gray-600">
                    <p className="font-medium mb-2">Payment Terms:</p>
                    <p>Payment is due immediately upon receipt of this invoice. Thank you for your business!</p>

                    <p className="font-medium mt-4 mb-2">Questions?</p>
                    <p>
                      If you have any questions about this invoice, please contact us at billing@pihunotes.com or call
                      +1 (555) 123-4567.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
