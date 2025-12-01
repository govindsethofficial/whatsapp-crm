import fs from 'fs';
import asyncHandler from 'express-async-handler';
import {
  parseContactsCsv,
  upsertContacts,
  getContacts,
  updateContactTags,
  updateContactFollowUp
} from '../services/contactService.js';

export const uploadContacts = asyncHandler(async (req, res) => {
  let contacts = [];
  let importedVia = 'manual';

  if (req.file) {
    const buffer = fs.readFileSync(req.file.path);
    contacts = parseContactsCsv(buffer);
    importedVia = 'csv';
    fs.unlink(req.file.path, () => {});
  }

  if (req.body.contacts) {
    try {
      const input = Array.isArray(req.body.contacts)
        ? req.body.contacts
        : JSON.parse(req.body.contacts);
      contacts = contacts.concat(input);
    } catch (error) {
      res.status(400);
      throw new Error('Invalid contacts payload');
    }
  }

  if (!contacts.length) {
    res.status(400);
    throw new Error('No contacts provided');
  }

  const summary = await upsertContacts(contacts, req.user._id, importedVia);
  res.json({ success: true, ...summary });
});

export const listContacts = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, search = '', tag, sort } = req.query;
  const payload = await getContacts({
    page: Number(page),
    limit: Number(limit),
    search,
    tag,
    sort
  });
  res.json({ success: true, data: payload });
});

export const updateTags = asyncHandler(async (req, res) => {
  const updated = await updateContactTags(req.params.id, req.body.tags || []);
  res.json({ success: true, data: updated });
});

export const updateFollowUp = asyncHandler(async (req, res) => {
  const updated = await updateContactFollowUp(req.params.id, req.body);
  res.json({ success: true, data: updated });
});

