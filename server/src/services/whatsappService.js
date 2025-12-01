import axios from 'axios';
import PQueue from 'p-queue';
import fs from 'fs';
import FormData from 'form-data';
import env from '../config/env.js';
import { logError, logInfo } from '../utils/logger.js';
import MessageLog from '../models/MessageLog.js';

const queue = new PQueue({
  concurrency: 5,
  intervalCap: 80,
  interval: 60000,
  carryoverConcurrencyCount: true
});

const whatsappClient = axios.create({
  baseURL: `${env.whatsapp.baseUrl}/${env.whatsapp.phoneNumberId}`,
  headers: {
    Authorization: `Bearer ${env.whatsapp.apiToken}`,
    'Content-Type': 'application/json'
  },
  timeout: 10000
});

const formatPhone = (phone) => phone.replace(/\D/g, '');

const enqueueMessage = async (payload) =>
  MessageLog.create({
    phoneNumber: payload.to,
    messageType: payload.type,
    messageText: payload.message?.text?.body,
    mediaIds: payload.mediaIds || [],
    status: 'queued'
  });

const performSend = async (body) => {
  try {
    const response = await whatsappClient.post('/messages', body);
    return response.data;
  } catch (error) {
    const message = error.response?.data || error.message;
    logError('WhatsApp API error', { message });
    throw error;
  }
};

export const sendBulkText = async ({ message, phoneNumbers, templateName }) => {
  const normalizedNumbers = phoneNumbers.map(formatPhone);
  const logEntries = [];

  await Promise.all(
    normalizedNumbers.map(async (phone) => {
      const logEntry = await enqueueMessage({
        to: phone,
        type: 'text',
        message: { text: { body: message }, type: 'text' }
      });
      logEntries.push(logEntry);

      queue.add(async () => {
        try {
          await performSend({
            messaging_product: 'whatsapp',
            to: phone,
            type: 'text',
            text: { body: message, preview_url: false }
          });

          await MessageLog.findByIdAndUpdate(logEntry._id, {
            status: 'sent',
            templateName
          });
        } catch (error) {
          await MessageLog.findByIdAndUpdate(logEntry._id, {
            status: 'failed',
            error: error.response?.data?.error?.message || error.message
          });
        }
      });
    })
  );

  logInfo('Queued bulk text messages', { total: normalizedNumbers.length });
  return { queued: normalizedNumbers.length };
};

const uploadPdf = async (filePath) => {
  const url = `${env.whatsapp.baseUrl}/${env.whatsapp.businessAccountId}/media`;
  const form = new FormData();
  form.append('file', fs.createReadStream(filePath));
  form.append('type', 'application/pdf');
  form.append('messaging_product', 'whatsapp');

  const response = await axios.post(url, form, {
    headers: {
      Authorization: `Bearer ${env.whatsapp.apiToken}`,
      ...form.getHeaders()
    }
  });

  return response.data.id;
};

export const sendBulkPdf = async ({ phoneNumbers, filePaths, caption }) => {
  const mediaIds = await Promise.all(filePaths.map((filePath) => uploadPdf(filePath)));
  const normalizedNumbers = phoneNumbers.map(formatPhone);

  await Promise.all(
    normalizedNumbers.map(async (phone) => {
      const logEntry = await enqueueMessage({
        to: phone,
        type: 'pdf',
        mediaIds
      });

      queue.add(async () => {
        try {
          await Promise.all(
            mediaIds.map((mediaId) =>
              performSend({
                messaging_product: 'whatsapp',
                to: phone,
                type: 'document',
                document: {
                  id: mediaId,
                  caption
                }
              })
            )
          );

          await MessageLog.findByIdAndUpdate(logEntry._id, {
            status: 'sent',
            mediaIds
          });
        } catch (error) {
          await MessageLog.findByIdAndUpdate(logEntry._id, {
            status: 'failed',
            error: error.response?.data?.error?.message || error.message
          });
        }
      });
    })
  );

  logInfo('Queued bulk PDF messages', {
    totalRecipients: normalizedNumbers.length,
    mediaCount: mediaIds.length
  });

  return { queued: normalizedNumbers.length, mediaIds };
};

export const listMessages = async ({ page = 1, limit = 20, startDate, endDate }) => {
  const query = {};

  if (startDate && endDate) {
    query.createdAt = {
      $gte: new Date(startDate),
      $lte: new Date(endDate)
    };
  }

  const [items, total] = await Promise.all([
    MessageLog.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    MessageLog.countDocuments(query)
  ]);

  return { items, total, page, pages: Math.ceil(total / limit) };
};

