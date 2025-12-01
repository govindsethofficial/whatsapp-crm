import dotenv from 'dotenv';

dotenv.config();

const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/crm',
  jwtSecret: process.env.JWT_SECRET || 'dev_secret',
  whatsapp: {
    apiToken: process.env.WHATSAPP_API_TOKEN || '',
    phoneNumberId: process.env.WHATSAPP_PHONE_NUMBER_ID || '',
    businessAccountId: process.env.WHATSAPP_BUSINESS_ACCOUNT_ID || '',
    baseUrl: 'https://graph.facebook.com/v20.0'
  },
  uploadsDir: process.env.UPLOADS_DIR || 'uploads',
  pagination: {
    pageSize: parseInt(process.env.PAGE_SIZE || '20', 10)
  }
};

export default env;

