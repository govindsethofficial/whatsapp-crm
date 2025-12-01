import { parse } from 'csv-parse/sync';
import Contact from '../models/Contact.js';
import MessageLog from '../models/MessageLog.js';

export const parseContactsCsv = (fileBuffer) => {
  const rows = parse(fileBuffer, {
    columns: true,
    skip_empty_lines: true,
    trim: true
  });

  return rows.map((row) => ({
    name: row.name || row.Name || '',
    phoneNumber: `${row.phoneNumber || row.Phone || ''}`.replace(/\D/g, ''),
    tags: row.tags
      ? row.tags
          .split(',')
          .map((tag) => tag.trim())
          .filter(Boolean)
      : []
  }));
};

export const upsertContacts = async (contactsPayload, userId, importedVia) => {
  const normalized = contactsPayload
    .map((contact) => ({
      name: contact.name || '',
      phoneNumber: `${contact.phoneNumber}`.replace(/\D/g, ''),
      tags: contact.tags || [],
      status: contact.status || 'new',
      uploadedBy: userId,
      importedVia
    }))
    .filter((contact) => contact.phoneNumber.length >= 7);

  const bulkOps = normalized.map((contact) => ({
    updateOne: {
      filter: { phoneNumber: contact.phoneNumber },
      update: { $set: contact, $setOnInsert: { createdAt: new Date() } },
      upsert: true
    }
  }));

  if (!bulkOps.length) {
    return { inserted: 0, updated: 0 };
  }

  const result = await Contact.bulkWrite(bulkOps, { ordered: false });
  return {
    inserted: result.upsertedCount || 0,
    updated: result.modifiedCount || 0,
    total: normalized.length
  };
};

export const getContacts = async ({
  page = 1,
  limit = 20,
  search = '',
  tag,
  sort = '-createdAt'
}) => {
  const query = {};
  const sortOption =
    sort === 'followUpDate'
      ? { followUpDate: 1 }
      : sort === 'name'
        ? { name: 1 }
        : { createdAt: -1 };

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { phoneNumber: { $regex: search } }
    ];
  }

  if (tag) {
    query.tags = tag;
  }

  const [items, total] = await Promise.all([
    Contact.find(query)
      .sort(sortOption)
      .skip((page - 1) * limit)
      .limit(limit),
    Contact.countDocuments(query)
  ]);

  return {
    items,
    total,
    page,
    pages: Math.ceil(total / limit)
  };
};

export const updateContactTags = async (contactId, tags = []) =>
  Contact.findByIdAndUpdate(
    contactId,
    { $set: { tags } },
    { new: true, runValidators: true }
  );

export const updateContactFollowUp = async (
  contactId,
  { followUpDate, notes, status }
) =>
  Contact.findByIdAndUpdate(
    contactId,
    {
      $set: {
        followUpDate,
        notes,
        status
      }
    },
    { new: true, runValidators: true }
  );

export const getPendingFollowUps = async () => {
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  const endOfToday = new Date();
  endOfToday.setHours(23, 59, 59, 999);

  const startOfTomorrow = new Date();
  startOfTomorrow.setDate(startOfTomorrow.getDate() + 1);
  startOfTomorrow.setHours(0, 0, 0, 0);

  const endOfTomorrow = new Date(startOfTomorrow);
  endOfTomorrow.setHours(23, 59, 59, 999);

  const nextWeek = new Date();
  nextWeek.setDate(nextWeek.getDate() + 7);

  const [dueToday, dueTomorrow, dueNextSeven] = await Promise.all([
    Contact.countDocuments({
      followUpDate: {
        $gte: startOfToday,
        $lte: endOfToday
      }
    }),
    Contact.countDocuments({
      followUpDate: {
        $gte: startOfTomorrow,
        $lte: endOfTomorrow
      }
    }),
    Contact.countDocuments({
      followUpDate: {
        $gte: new Date(),
        $lte: nextWeek
      }
    })
  ]);

  return {
    dueToday,
    dueTomorrow,
    dueNextSeven
  };
};

export const getDashboardStats = async () => {
  const [totalContacts, totalMessages, pdfMessages, pendingFollowUps] =
    await Promise.all([
      Contact.countDocuments(),
      MessageLog.countDocuments({ messageType: 'text' }),
      MessageLog.countDocuments({ messageType: 'pdf' }),
      getPendingFollowUps()
    ]);

  return {
    totalContacts,
    totalMessages,
    totalPdfMessages: pdfMessages,
    pendingFollowUps
  };
};

