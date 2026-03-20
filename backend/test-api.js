import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const testGemini = async () => {
  console.log('🧪 Testing Gemini API with REST endpoint...\n');

  const apiKey = process.env.GEMINI_API_KEY;
  console.log('🔑 API Key:', apiKey.substring(0, 10) + '...\n');

  const prompt = `You are an expert corporate event planner.

Convert the user's request into a structured venue recommendation.

Return ONLY valid JSON in this format:

{
  "venueName": "",
  "location": "",
  "estimatedCost": "",
  "whyItFits": ""
}

Rules:
- Be realistic and practical
- Keep cost aligned with user budget
- Make venue believable (realistic sounding names)
- Keep explanation concise (2-3 lines max)
- Do NOT include any text outside JSON

User request: 10-person team retreat in mountains for 3 days with $5000 budget`;

  try {
    console.log('📤 Sending request to Gemini API...\n');

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent?key=${apiKey}`,
      {
        contents: [{
          parts: [{
            text: prompt
          }]
        }]
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    console.log('✅ Response received!\n');

    const text = response.data.candidates[0].content.parts[0].text;
    
    console.log('📥 Raw Response:');
    console.log('─────────────────────────────────────');
    console.log(text);
    console.log('─────────────────────────────────────\n');

    // Clean and parse
    const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    const venueData = JSON.parse(cleaned);

    console.log('✅ JSON Parsed Successfully!\n');
    console.log('📍 Venue Details:');
    console.log('  Name:', venueData.venueName);
    console.log('  Location:', venueData.location);
    console.log('  Cost:', venueData.estimatedCost);
    console.log('  Why:', venueData.whyItFits);
    console.log('\n🎉 Test PASSED! API is working correctly.\n');

  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
    console.log('\n⚠️  Test FAILED!\n');
    
    if (error.response?.status === 404) {
      console.log('💡 Trying alternative API endpoint...\n');
      
      // Try v1beta3
      try {
        const response = await axios.post(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`,
          {
            contents: [{
              parts: [{
                text: prompt
              }]
            }]
          }
        );
        
        const text = response.data.candidates[0].content.parts[0].text;
        console.log('✅ Alternative endpoint works!\n');
        console.log('Use this URL format in your code.');
      } catch (e) {
        console.error('Alternative also failed:', e.response?.data || e.message);
      }
    }
  }
};

testGemini();
