import axios from 'axios';
import Event from '../models/Event.js';

// Generate venue recommendation using Gemini AI
export const generateVenue = async (req, res) => {
  try {
    const { query } = req.body;

    if (!query || query.trim() === '') {
      return res.status(400).json({ error: 'Query is required' });
    }

    // Craft the prompt for strict JSON response
    const systemPrompt = `You are an expert corporate event planner.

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

    const apiKey = process.env.GEMINI_API_KEY;
    
    // Try multiple model endpoints
    const models = [
      'gemini-2.5-flash',
      'gemini-2.5-pro',
      'gemini-flash-latest',
      'gemini-pro-latest'
    ];

    let venueData = null;
    let lastError = null;

    for (const modelName of models) {
      try {
        console.log(`Trying model: ${modelName}`);
        
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;

        const response = await axios.post(apiUrl, {
          contents: [{
            parts: [{
              text: systemPrompt
            }]
          }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 1024,
          }
        }, {
          headers: {
            'Content-Type': 'application/json'
          },
          timeout: 30000
        });

        // Extract text from response
        let text = response.data.candidates[0].content.parts[0].text;
        
        console.log('✅ Response received from', modelName);

        // Clean response
        text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
        text = text.replace(/^\s+|\s+$/g, '');

        // Parse JSON
        try {
          venueData = JSON.parse(text);
          console.log('✅ JSON parsed successfully');
          break; // Success! Exit loop
        } catch (parseError) {
          // Try to extract JSON
          const jsonMatch = text.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            venueData = JSON.parse(jsonMatch[0]);
            console.log('✅ JSON extracted successfully');
            break;
          }
        }
      } catch (error) {
        lastError = error;
        console.log(`❌ ${modelName} failed:`, error.response?.data?.error?.message || error.message);
        continue; // Try next model
      }
    }

    // If all models failed
    if (!venueData) {
      console.error('All models failed. Last error:', lastError?.response?.data || lastError?.message);
      return res.status(500).json({ 
        error: 'Failed to generate venue recommendation. Please check your API key and try again.' 
      });
    }

    // Validate required fields
    if (!venueData.venueName || !venueData.location || 
        !venueData.estimatedCost || !venueData.whyItFits) {
      return res.status(500).json({ 
        error: 'Invalid AI response format. Please try again.' 
      });
    }

    // Save to database
    const event = new Event({
      query,
      venueName: venueData.venueName,
      location: venueData.location,
      estimatedCost: venueData.estimatedCost,
      whyItFits: venueData.whyItFits
    });

    await event.save();

    // Return response
    res.status(200).json({
      success: true,
      data: {
        venueName: venueData.venueName,
        location: venueData.location,
        estimatedCost: venueData.estimatedCost,
        whyItFits: venueData.whyItFits
      }
    });

  } catch (error) {
    console.error('Generate Venue Error:', error);
    res.status(500).json({ 
      error: 'Failed to generate venue recommendation. Please try again.' 
    });
  }
};

// Get all event history
export const getHistory = async (req, res) => {
  try {
    const events = await Event.find()
      .sort({ createdAt: -1 })
      .select('-__v');

    res.status(200).json({
      success: true,
      data: events
    });

  } catch (error) {
    console.error('Get History Error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch history' 
    });
  }
};

// Delete event from history
export const deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;

    const event = await Event.findByIdAndDelete(id);

    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Event deleted successfully'
    });

  } catch (error) {
    console.error('Delete Event Error:', error);
    res.status(500).json({ 
      error: 'Failed to delete event' 
    });
  }
};
