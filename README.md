# Segment Saving Application Setup

## Overview
This React application implements a segment saving feature with a modal interface that allows users to:
- Enter a segment name
- Add multiple schema fields from predefined options
- Save the segment data to a webhook endpoint

## Features Implemented
✅ Main audience view with "Save segment" button  
✅ "Saving Segment" modal popup  
✅ Segment name input field  
✅ Schema dropdown with predefined options (First Name, Last Name, Gender, Age, Account Name, City, State)  
✅ Dynamic addition of schema dropdowns  
✅ Remove functionality for added schemas  
✅ Reset of "Add schema to segment" dropdown after adding  
✅ Save functionality with proper data formatting  

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Webhook URL
1. Visit https://webhook.site/ to get your unique webhook URL
2. Open `src/components/SegmentModal.jsx`
3. Replace the webhook path on line 60:
   ```javascript
   const webhookPath = '/b32df089-720a-4f23-9ec8-f8ce98ff170e'
   ```
   With your actual webhook path (the part after webhook.site/):
   ```javascript
   const webhookPath = '/your-actual-unique-url'
   ```

**Note:** The application uses `no-cors` mode to handle CORS issues. This means:
- The request will be sent successfully to webhook.site
- You won't get response status codes (which is fine for webhooks)
- The data will be received at your webhook URL

### 3. Run the Application
```bash
npm run dev
```

## Data Format
The application sends data in the following format as specified in the requirements:

```json
{
  "segment_name": "user_provided_name",
  "schema": [
    {
      "first_name": "First Name"
    },
    {
      "last_name": "Last Name"
    }
  ]
}
```

## Usage
1. Click the "Save segment" button on the main page
2. Enter a name for your segment
3. Select schemas from the "Add schema to segment" dropdown
4. Click "+ Add new schema" to add the selected schema
5. Repeat steps 3-4 to add multiple schemas
6. Click "Save the Segment" to send data to the webhook
7. Use "Cancel" to close the modal without saving

## Schema Options
- First Name (first_name)
- Last Name (last_name) 
- Gender (gender)
- Age (age)
- Account Name (account_name)
- City (city)
- State (state)

## Visual Indicators
- Green dots indicate User Traits
- Pink/Red dots indicate Group Traits (Account Name)
- Gray dot indicates the "Add schema to segment" dropdown
