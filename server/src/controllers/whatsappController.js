import asyncHandler from 'express-async-handler';
import fs from 'fs';
import {
  sendBulkText,
  sendBulkPdf,
  listMessages
} from '../services/whatsappService.js';

export const sendTextMessage = asyncHandler(async (req, res) => {
  const { message, phoneNumbers = [], templateName } = req.body;
  if (!message || !phoneNumbers.length) {
    res.status(400);
    throw new Error('Message and phone numbers are required');
  }

  const summary = await sendBulkText({ message, phoneNumbers, templateName });
  res.json({ success: true, data: summary });
});

export const sendPdfMessage = asyncHandler(async (req, res) => {
  const { caption } = req.body;
  let parsedNumbers = req.body.phoneNumbers || [];
  try {
    parsedNumbers =
      typeof req.body.phoneNumbers === 'string'
        ? JSON.parse(req.body.phoneNumbers)
        : req.body.phoneNumbers || [];
  } catch (error) {
    res.status(400);
    throw new Error('Invalid phone number payload');
  }

  if (!parsedNumbers.length) {
    res.status(400);
    throw new Error('Phone numbers are required');
  }

  if (!req.files?.length) {
    res.status(400);
    throw new Error('At least one PDF file is required');
  }

  const filePaths = req.files.map((file) => file.path);
  const summary = await sendBulkPdf({ phoneNumbers: parsedNumbers, filePaths, caption });

  // Clean up uploaded PDFs after upload to WhatsApp media API
  filePaths.forEach((filePath) => {
    fs.unlink(filePath, () => {});
  });

  res.json({ success: true, data: summary });
});

export const getMessageLogs = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, startDate, endDate } = req.query;
  const data = await listMessages({
    page: Number(page),
    limit: Number(limit),
    startDate,
    endDate
  });
  res.json({ success: true, data });
});

