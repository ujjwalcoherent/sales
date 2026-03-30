'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

// Sample data matching the Sales Training Market Excel structure
const sampleRows = Array.from({ length: 15 }, (_, i) => ({
  sNo: i + 1,
  customerName: i < 14 ? `Customer ${i + 1}` : 'Customer N',
  businessOverview: 'xx',
  industryVertical: 'xx',
  totalAnnualRevenue: 'xx',
  customerSizeScale: 'xx',
  keyContactPerson: 'xx',
  designationRole: 'xx',
  emailAddress: 'xx',
  phoneWhatsApp: 'xx',
  linkedInProfile: 'xx',
  websiteUrl: 'xx',
  // Proposition 2 fields
  keyBuyingCriteria: 'xx',
  keyPainPoints: 'xx',
  upcomingTriggers: 'xx',
  budgetOwnership: 'xx',
  procurementModel: 'xx',
  preferredEngagementType: 'xx',
  // Proposition 3 fields
  preferredSolutionType: 'xx',
  preferredDeploymentModel: 'xx',
  performanceExpectations: 'xx',
  customerBenchmarkingSummary: 'xx',
  additionalComments: 'xx',
}))

interface PropositionProps {
  title: string
  isOpen: boolean
  onToggle: () => void
  children: React.ReactNode
}

function Proposition({ title, isOpen, onToggle, children }: PropositionProps) {
  return (
    <div className="border border-gray-200 rounded-lg mb-4">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-4 bg-white hover:bg-gray-50 rounded-lg transition-colors"
      >
        <span className="text-lg font-semibold text-black">{title}</span>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-gray-500" />
        ) : (
          <ChevronDown className="h-5 w-5 text-gray-500" />
        )}
      </button>
      {isOpen && (
        <div className="px-2 pb-4 bg-white rounded-b-lg">
          {children}
        </div>
      )}
    </div>
  )
}

interface CustomerIntelligenceDatabaseProps {
  title?: string
  height?: number
}

export default function CustomerIntelligenceDatabase({ title }: CustomerIntelligenceDatabaseProps) {
  const [openProposition, setOpenProposition] = useState<number | null>(1)

  const toggleProposition = (num: number) => {
    setOpenProposition(openProposition === num ? null : num)
  }

  const renderProposition1Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th rowSpan={2} className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-center text-xs font-semibold text-black min-w-[50px]">S.No.</th>
            <th colSpan={5} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
          </tr>
          <tr className="bg-gray-100">
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">Customer Name/Company Name</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Business Overview</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Industry Vertical</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">Total Annual Revenue (US$ Million)</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">Customer Size / Scale</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">Key Contact Person</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">Designation/Role</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Email Address</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Phone/WhatsApp Number</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">LinkedIn Profile</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[130px]">Website URL</th>
          </tr>
        </thead>
        <tbody>
          {sampleRows.map((row, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{row.sNo}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.customerName}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.businessOverview}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.industryVertical}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.totalAnnualRevenue}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.customerSizeScale}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.keyContactPerson}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.designationRole}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.emailAddress}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.phoneWhatsApp}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.linkedInProfile}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.websiteUrl}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  const renderProposition2Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th rowSpan={2} className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-center text-xs font-semibold text-black min-w-[50px]">S.No.</th>
            <th colSpan={5} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
            <th colSpan={3} className="bg-[#90EE90] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Professional Drivers
            </th>
            <th colSpan={3} className="bg-[#9370DB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-white">
              Purchasing Behaviour Metrics
            </th>
          </tr>
          <tr className="bg-gray-100">
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">Customer Name/Company Name</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Business Overview</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Industry Vertical</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">Total Annual Revenue (US$ Million)</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">Customer Size / Scale</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">Key Contact Person</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">Designation/Role</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Email Address</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Phone/WhatsApp Number</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">LinkedIn Profile</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[130px]">Website URL</th>
            <th className="bg-[#C8F7C5] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Key Buying Criteria</th>
            <th className="bg-[#C8F7C5] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Key Pain Points</th>
            <th className="bg-[#C8F7C5] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">Upcoming Triggers and Initiatives</th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">Budget Ownership</th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">Procurement Model</th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Preferred Engagement Type</th>
          </tr>
        </thead>
        <tbody>
          {sampleRows.map((row, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{row.sNo}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.customerName}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.businessOverview}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.industryVertical}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.totalAnnualRevenue}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.customerSizeScale}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.keyContactPerson}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.designationRole}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.emailAddress}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.phoneWhatsApp}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.linkedInProfile}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.websiteUrl}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.keyBuyingCriteria}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.keyPainPoints}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.upcomingTriggers}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.budgetOwnership}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.procurementModel}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.preferredEngagementType}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  const renderProposition3Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th rowSpan={2} className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-center text-xs font-semibold text-black min-w-[50px]">S.No.</th>
            <th colSpan={5} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
            <th colSpan={3} className="bg-[#90EE90] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Professional Drivers
            </th>
            <th colSpan={3} className="bg-[#9370DB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-white">
              Purchasing Behaviour Metrics
            </th>
            <th colSpan={3} className="bg-[#D4A574] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Solution Requirements
            </th>
            <th colSpan={2} className="bg-[#FFB6C1] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              CMI Insights
            </th>
          </tr>
          <tr className="bg-gray-100">
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">Customer Name/Company Name</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Business Overview</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Industry Vertical</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">Total Annual Revenue (US$ Million)</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">Customer Size / Scale</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">Key Contact Person</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">Designation/Role</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Email Address</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Phone/WhatsApp Number</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">LinkedIn Profile</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[130px]">Website URL</th>
            <th className="bg-[#C8F7C5] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Key Buying Criteria</th>
            <th className="bg-[#C8F7C5] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Key Pain Points</th>
            <th className="bg-[#C8F7C5] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">Upcoming Triggers and Initiatives</th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">Budget Ownership</th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">Procurement Model</th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Preferred Engagement Type</th>
            <th className="bg-[#DEB887] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Preferred Solution Type</th>
            <th className="bg-[#DEB887] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Preferred Deployment Model</th>
            <th className="bg-[#DEB887] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Performance Expectations</th>
            <th className="bg-[#FFD1DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">Customer Benchmarking Summary (Potential Customers)</th>
            <th className="bg-[#FFD1DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">Additional Comments/Notes By CMI Team</th>
          </tr>
        </thead>
        <tbody>
          {sampleRows.map((row, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{row.sNo}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.customerName}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.businessOverview}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.industryVertical}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.totalAnnualRevenue}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.customerSizeScale}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.keyContactPerson}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.designationRole}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.emailAddress}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.phoneWhatsApp}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.linkedInProfile}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.websiteUrl}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.keyBuyingCriteria}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.keyPainPoints}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.upcomingTriggers}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.budgetOwnership}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.procurementModel}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.preferredEngagementType}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.preferredSolutionType}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.preferredDeploymentModel}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.performanceExpectations}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.customerBenchmarkingSummary}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{row.additionalComments}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-black mb-2">Customer Intelligence Database</h2>
      <p className="text-sm text-gray-600 mb-6">North America & Europe Sales Training Market - Verified directory and insight on customers</p>

      <Proposition
        title="Proposition 1 - Basic"
        isOpen={openProposition === 1}
        onToggle={() => toggleProposition(1)}
      >
        {renderProposition1Table()}
      </Proposition>

      <Proposition
        title="Proposition 2 - Advance"
        isOpen={openProposition === 2}
        onToggle={() => toggleProposition(2)}
      >
        {renderProposition2Table()}
      </Proposition>

      <Proposition
        title="Proposition 3 - Premium"
        isOpen={openProposition === 3}
        onToggle={() => toggleProposition(3)}
      >
        {renderProposition3Table()}
      </Proposition>
    </div>
  )
}
