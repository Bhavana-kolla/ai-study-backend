const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

async function listModels() {
  try {
    console.log('Listing available models...');
    const models = await genAI.listModels();
    console.log('Available models:');
    models.forEach(model => {
      console.log(`- ${model.name} (supported methods: ${model.supportedGenerationMethods?.join(', ') || 'none'})`);
    });
  } catch (error) {
    console.error('Error listing models:', error.message);
  }
}

listModels();
