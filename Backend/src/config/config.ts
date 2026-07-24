import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

export interface AppConfig {
  PORT: number;
  NODE_ENV: string;
  CLIENT_URLS: string[];
  GOOGLE_API_KEY: string;
  MISTRAL_API_KEY: string;
  COHERE_API_KEY: string;
}

const parseClientUrls = (urlsString?: string): string[] => {
  if (!urlsString) {
    return [
      'http://localhost:5173',
      'http://localhost:5174',
      'http://localhost:5175',
    ];
  }
  return urlsString
    .split(',')
    .map((url) => url.trim())
    .filter(Boolean);
};

const config: AppConfig = {
  PORT: parseInt(process.env.PORT || '3000', 10),
  NODE_ENV: process.env.NODE_ENV || 'development',
  CLIENT_URLS: parseClientUrls(process.env.CLIENT_URLS),
  GOOGLE_API_KEY: process.env.GOOGLE_API_KEY || '',
  MISTRAL_API_KEY: process.env.MISTRAL_API_KEY || '',
  COHERE_API_KEY: process.env.COHERE_API_KEY || '',
};

export default config;