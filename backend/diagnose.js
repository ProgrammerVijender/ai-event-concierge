import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const diagnose = async () => {
  console.log('🔍 Diagnosing Gemini API Setup...\n');

  const apiKey = process.env.GEMINI_API_KEY;
  
  if (!apiKey) {
    console.log('❌ GEMINI_API_KEY not found in .env file');
    return;
  }

  console.log('✅ API Key found:', apiKey.substring(0, 15) + '...\n');

  // Test 1: List available models
  console.log('📋 Test 1: Listing available models...');
  try {
    const response = await axios.get(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`
    );
    
    console.log('✅ API Key is valid!\n');
    console.log('Available models:');
    response.data.models.forEach(model => {
      if (model.supportedGenerationMethods?.includes('generateContent')) {
        console.log(`  ✓ ${model.name}`);
      }
    });
    console.log('');

    // Find a working model
    const workingModel = response.data.models.find(m => 
      m.supportedGenerationMethods?.includes('generateContent')
    );

    if (workingModel) {
      const modelName = workingModel.name.split('/')[1];
      console.log(`\n🎯 Recommended model: ${modelName}\n`);

      // Test 2: Try generating content
      console.log('📋 Test 2: Testing content generation...');
      const testResponse = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`,
        {
          contents: [{
            parts: [{
              text: 'Say "Hello, API is working!" in JSON format: {"message": "..."}'
            }]
          }]
        }
      );

      const result = testResponse.data.candidates[0].content.parts[0].text;
      console.log('✅ Content generation works!');
      console.log('Response:', result);
      console.log('\n🎉 All tests PASSED! Your setup is correct.\n');
      console.log(`Update your controller to use: ${modelName}`);
    }

  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
    console.log('\n⚠️  Diagnosis FAILED!\n');
    console.log('Possible issues:');
    console.log('1. Invalid API key');
    console.log('2. API key restrictions (check Google Cloud Console)');
    console.log('3. Billing not enabled');
    console.log('4. API not enabled in your project\n');
    console.log('🔗 Get a new API key: https://makersuite.google.com/app/apikey');
  }
};

diagnose();
