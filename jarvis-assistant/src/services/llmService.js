import OpenAI from 'openai';

class LLMService {
  constructor() {
    this.client = null;
    this.apiKey = import.meta.env.VITE_OPENAI_API_KEY;
  }

  init() {
    if (!this.apiKey) {
      console.error('OpenAI API key not found');
      return false;
    }

    this.client = new OpenAI({
      apiKey: this.apiKey,
      dangerouslyAllowBrowser: true
    });

    return true;
  }

  async chat(messages, options = {}) {
    if (!this.client) {
      const initialized = this.init();
      if (!initialized) {
        throw new Error('LLM service not initialized');
      }
    }

    try {
      const response = await this.client.chat.completions.create({
        model: options.model || 'gpt-4o-mini',
        messages: messages,
        temperature: options.temperature || 0.7,
        max_tokens: options.max_tokens || 500,
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('LLM API error:', error);
      throw error;
    }
  }

  async sendMessage(userMessage, systemPrompt = null) {
    const messages = [];
    
    if (systemPrompt) {
      messages.push({
        role: 'system',
        content: systemPrompt
      });
    }

    messages.push({
      role: 'user',
      content: userMessage
    });

    return this.chat(messages);
  }
}

export default new LLMService();
