import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const testGeminiAPI = async () => {
  console.log('🧪 Testing Gemini API Connection...\n');

  try {
    // Initialize Gemini
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    console.log('✅ Gemini API initialized');
    console.log('🔑 API Key:', process.env.GEMINI_API_KEY.substring(0, 10) + '...\n');

    // Test prompt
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

    console.log('📤 Sending test request...\n');

    // Call API
    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text();

    console.log('📥 Raw Response:');
    console.log('─────────────────────────────────────');
    console.log(text);
    console.log('─────────────────────────────────────\n');

    // Clean response
    text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    text = text.replace(/^\s+|\s+$/g, '');

    console.log('🧹 Cleaned Response:');
    console.log('─────────────────────────────────────');
    console.log(text);
    console.log('─────────────────────────────────────\n');

    // Parse JSON
    try {
      const venueData = JSON.parse(text);
      console.log('✅ JSON Parsed Successfully!\n');
      console.log('📍 Venue Details:');
      console.log('  Name:', venueData.venueName);
      console.log('  Location:', venueData.location);
      console.log('  Cost:', venueData.estimatedCost);
      console.log('  Why:', venueData.whyItFits);
      console.log('\n🎉 Test PASSED! Gemini API is working correctly.\n');
    } catch (parseError) {
      console.error('❌ JSON Parse Error:', parseError.message);
      console.log('\n🔧 Trying to extract JSON...');
      
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const venueData = JSON.parse(jsonMatch[0]);
        console.log('✅ JSON Extracted Successfully!\n');
        console.log('📍 Venue Details:');
        console.log('  Name:', venueData.venueName);
        console.log('  Location:', venueData.location);
        console.log('  Cost:', venueData.estimatedCost);
        console.log('  Why:', venueData.whyItFits);
        console.log('\n🎉 Test PASSED! Gemini API is working correctly.\n');
      } else {
        console.log('❌ Could not extract JSON from response');
        console.log('\n⚠️  Test FAILED!\n');
      }
    }

  } catch (error) {
    console.error('❌ Error:', error.message);
    console.log('\n⚠️  Test FAILED!');
    console.log('\nPossible issues:');
    console.log('1. Invalid API key');
    console.log('2. API quota exceeded');
    console.log('3. Network connection issue');
    console.log('4. Gemini API service down\n');
  }
};

testGeminiAPI();
