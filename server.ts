import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Initialize Gemini API client on the server
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn('GEMINI_API_KEY environment variable is not defined. AI Generator will fallback to mock data.');
    }
    aiClient = new GoogleGenAI({
      apiKey: key || 'MOCK_KEY',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// AI Architectural Space Concept Generator API
app.post('/api/generate-concept', async (req, res) => {
  const { spaceType, siteContext, primaryMaterial, aestheticMood, sustainabilityLevel } = req.body;

  if (!spaceType || !siteContext || !primaryMaterial || !aestheticMood) {
    res.status(400).json({ error: 'Missing required parameters: spaceType, siteContext, primaryMaterial, aestheticMood' });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    // Return elegant mock response if no actual key is available yet (fail-safe and delightful)
    console.log('Using elegant mock concept generation.');
    setTimeout(() => {
      res.json({
        conceptName: `The ${primaryMaterial} ${spaceType === 'villa' ? 'Sanctuary' : 'Avenue'}`,
        poeticDescription: `Rising out of ${siteContext}, this design is a study in silent monumentality. The structure features sweeping volumes of textured ${primaryMaterial} that anchor the building to the landscape, creating a dramatic tension with open glass panes that welcome natural scenery. The atmosphere evokes a deep, ${aestheticMood} serenity.`,
        architecturalPhilosophy: `Aesthetic subtraction. By removing decorative excess, we frame pure geometries, letting the natural daylight wash over the textured surfaces of ${primaryMaterial} throughout the course of the day.`,
        structuralLayout: `A series of three offset concrete planes, stepping up the terrain of ${siteContext} to minimize site excavation while creating elevated panoramic viewpoints and secluded interior courtyards.`,
        materialStrategy: `Chiseled raw ${primaryMaterial} paired with scorched-timber planks (Shou Sugi Ban) and local river slate, creating a tactile contrast between geological permanence and natural warmth.`,
        lightingAtmosphere: `Deep vertical skylight slots slice through the primary concrete roof, casting dynamic vertical columns of bright daylight that shift with the hours across the main atrium. Warm 2400K recessed linear cove lights provide soft ambient glows at dusk.`,
        sustainabilityDetails: `Utilizes the high thermal mass of heavy ${primaryMaterial} walls to capture solar heat during the day and release it at night. Integrated rainwater filtration channels guide roof runoff into a reflecting pool.`,
        designChallenges: `The unstable soil structure of ${siteContext} presents significant support challenges. Studio Udbhava would solve this by using hand-drilled micro-piles anchored into bedrock, holding a lightweight cantilevered platform.`
      });
    }, 1000);
    return;
  }

  try {
    const ai = getGeminiClient();
    const prompt = `Generate a high-end luxury architectural design concept proposal for Studio Udbhava, a world-class premium architecture firm.
The project details are:
- Space/Property Type: ${spaceType}
- Site Context/Location: ${siteContext}
- Primary Material: ${primaryMaterial}
- Aesthetic Mood: ${aestheticMood}
- Sustainability Goal: ${sustainabilityLevel || 'high'}

Provide an exquisite, sensory, deeply poetic yet technically sound proposal in JSON. Maintain the tone of a master architect who values craftsmanship, natural materials, clean lines, and theatrical lighting. Make it incredibly specific to the combination of these parameters.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are Paluvadi Mukunda Priya, the founder and chief architect of Studio Udbhava. You design timeless luxury spaces with exquisite attention to detail, elegant lighting choreography, and honest material expression. You write highly poetic, technically masterful architectural reviews in pristine JSON format.",
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            conceptName: { type: Type.STRING, description: "A luxurious, evocative name for this design concept." },
            poeticDescription: { type: Type.STRING, description: "An elegant, sensory, 2-3 sentence description detailing the tactile experience of entering and living in the space." },
            architecturalPhilosophy: { type: Type.STRING, description: "The underlying design theory, volumetric geometry and spatial hierarchy." },
            structuralLayout: { type: Type.STRING, description: "The physical zoning, circulation, and structural layout across the site context." },
            materialStrategy: { type: Type.STRING, description: "A rich material specification, explaining how the primary material interacts with supplementary textures." },
            lightingAtmosphere: { type: Type.STRING, description: "A detailed lighting choreography of both natural solar apertures and warm artificial fixtures." },
            sustainabilityDetails: { type: Type.STRING, description: "Active or passive eco-technologies, water collection, or thermodynamic details appropriate to the location." },
            designChallenges: { type: Type.STRING, description: "An engineering or geological challenge presented by the site, and how Studio Udbhava resolves it through elegant engineering." }
          },
          required: [
            'conceptName',
            'poeticDescription',
            'architecturalPhilosophy',
            'structuralLayout',
            'materialStrategy',
            'lightingAtmosphere',
            'sustainabilityDetails',
            'designChallenges'
          ]
        }
      }
    });

    const text = response.text;
    if (text) {
      res.json(JSON.parse(text.trim()));
    } else {
      throw new Error('Empty response from Gemini API');
    }
  } catch (error: any) {
    console.error('Error calling Gemini API:', error);
    res.status(500).json({
      error: 'Failed to generate architectural concept',
      details: error.message || error
    });
  }
});

// Consultation Booking API
app.post('/api/book-consultation', (req, res) => {
  const { name, email, phone, projectType, area, budget, message } = req.body;
  if (!name || !email || !projectType) {
    res.status(400).json({ error: 'Name, email, and project type are required.' });
    return;
  }
  // Simulate successful database insertion
  console.log('New consultation booking saved:', { name, email, phone, projectType, area, budget });
  res.json({
    success: true,
    bookingId: `UDB-${Math.floor(100000 + Math.random() * 900000)}`,
    message: 'Consultation booking request received successfully. We will contact you within 24 hours.'
  });
});

// Vite & Static Asset Handling
async function initializeServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    console.log('Vite middleware mounted in development mode.');
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log('Serving production static assets from dist.');
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Studio Udbhava server running on http://localhost:${PORT}`);
  });
}

initializeServer().catch((err) => {
  console.error('Failed to initialize server:', err);
});
