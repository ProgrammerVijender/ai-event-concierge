import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const testCompleteFlow = async () => {
  console.log('🧪 Testing Complete API Flow...\n');

  const apiKey = process.env.GEMINI_API_KEY;
  const query = '10-person team retreat in mountains for 3 days with $5000 budget';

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

User request: ${query}`;

  try {
    console.log('📤 Sending request to Gemini API...\n');

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 1024,
        }
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    let text = response.data.candidates[0].content.parts[0].text;
    
    console.log('📥 Raw Response:');
    console.log('─────────────────────────────────────');
    console.log(text);
    console.log('─────────────────────────────────────\n');

    // Clean response
    text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

    console.log('🧹 Cleaned Response:');
    console.log('─────────────────────────────────────');
    console.log(text);
    console.log('─────────────────────────────────────\n');

    // Parse JSON
    const venueData = JSON.parse(text);

    console.log('✅ JSON Parsed Successfully!\n');
    console.log('📍 Venue Details:');
    console.log('  Name:', venueData.venueName);
    console.log('  Location:', venueData.location);
    console.log('  Cost:', venueData.estimatedCost);
    console.log('  Why:', venueData.whyItFits);
    console.log('\n🎉 Complete flow PASSED!\n');
    console.log('Your backend is ready to use. Restart the server:\n');
    console.log('  npm run dev\n');

  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
    console.log('\n⚠️  Test FAILED!\n');
  }
};

testCompleteFlow();
