import { useState } from 'react'
import { saveSegment } from '../services/api/webhook'

const SegmentModal = ({ isOpen, onClose }) => {
  const [segmentName, setSegmentName] = useState('')
  const [selectedSchemas, setSelectedSchemas] = useState([])
  const [newSchemaValue, setNewSchemaValue] = useState('')

  // Schema options as specified in the requirements
  const schemaOptions = [
    { value: 'first_name', label: 'First Name' },
    { value: 'last_name', label: 'Last Name' },
    { value: 'gender', label: 'Gender' },
    { value: 'age', label: 'Age' },
    { value: 'account_name', label: 'Account Name' },
    { value: 'city', label: 'City' },
    { value: 'state', label: 'State' }
  ]

  // Get available options (not yet selected)
  const getAvailableOptions = () => {
    const selectedValues = selectedSchemas.map(schema => schema.value)
    return schemaOptions.filter(option => !selectedValues.includes(option.value))
  }

  const handleAddSchema = () => {
    if (newSchemaValue && !selectedSchemas.some(schema => schema.value === newSchemaValue)) {
      const selectedOption = schemaOptions.find(option => option.value === newSchemaValue)
      if (selectedOption) {
        setSelectedSchemas([...selectedSchemas, selectedOption])
        setNewSchemaValue('') // Reset the dropdown
      }
    }
  }

  const handleRemoveSchema = (index) => {
    setSelectedSchemas(selectedSchemas.filter((_, i) => i !== index))
  }

  const handleSaveSegment = async () => {
    if (!segmentName.trim()) {
      alert('Please enter a segment name')
      return
    }

    if (selectedSchemas.length === 0) {
      alert('Please add at least one schema')
      return
    }

    // Format data as specified in requirements
    const data = {
      segment_name: segmentName,
      schema: selectedSchemas.map(schema => ({
        [schema.value]: schema.label
      }))
    }

    try {
      const response = await saveSegment(data)
      if (response){
        alert('Segment saved successfully!')
      }
      // Reset form
      setSegmentName('')
      setSelectedSchemas([])
      setNewSchemaValue('')
      onClose()
    } catch (error) {
      console.error('Error saving segment:', error)
      alert('Error saving segment. Please check your connection and try again.')
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-lg font-semibold text-gray-900">
            Saving Segment
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Segment Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Enter the Name of the Segment
            </label>
            <input
              type="text"
              value={segmentName}
              onChange={(e) => setSegmentName(e.target.value)}
              placeholder="Name of the segment"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Instruction Text */}
          <p className="text-sm text-gray-600">
            To save your segment, you need to add the schemas to build the query.
          </p>

          {/* Legend */}
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              <span className="text-gray-700">User Traits</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-pink-500 rounded-full mr-2"></div>
              <span className="text-gray-700">Group Traits</span>
            </div>
          </div>

          {/* Schema Dropdowns */}
          <div className="space-y-3">
            {selectedSchemas.map((schema, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${
                  schema.value.includes('account') ? 'bg-pink-500' : 'bg-green-500'
                }`}></div>
                <span className="flex-1 text-sm font-medium text-gray-700">
                  {schema.label}
                </span>
                <button
                  onClick={() => handleRemoveSchema(index)}
                  className="text-red-500 hover:text-red-700"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>

          {/* Add Schema Dropdown */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
              <select
                value={newSchemaValue}
                onChange={(e) => setNewSchemaValue(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              >
                <option value="">Add schema to segment</option>
                {getAvailableOptions().map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Add New Schema Link */}
          <button
            onClick={handleAddSchema}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            + Add new schema
          </button>
        </div>

        {/* Footer */}
        <div className="flex justify-end space-x-3 p-6 border-t">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 bg-gray-200 hover:bg-gray-300 rounded-md transition-colors duration-200"
          >
            Cancel
          </button>
          <button
            onClick={handleSaveSegment}
            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md transition-colors duration-200"
          >
            Save the Segment
          </button>
        </div>
      </div>
    </div>
  )
}

export default SegmentModal
