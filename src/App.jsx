import { useState } from 'react'
import SegmentModal from './components/SegmentModal'

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-xl font-semibold text-gray-900">
              View Audience
            </h1>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">
            Audience Data
          </h2>
          
          {/* Placeholder content for audience data */}
          <div className="space-y-4">
            <div className="border rounded-lg p-4 bg-gray-50">
              <p className="text-gray-600">Sample audience data would be displayed here...</p>
            </div>
            <div className="border rounded-lg p-4 bg-gray-50">
              <p className="text-gray-600">More audience data...</p>
            </div>
          </div>

          {/* Save Segment Button */}
          <div className="flex justify-center mt-8">
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-colors duration-200"
            >
              Save segment
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <SegmentModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
        />
      )}
    </div>
  )
}