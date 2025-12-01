import { format } from 'date-fns';

export const formatDate = (value) => {
  if (!value) return '—';
  return format(new Date(value), 'dd MMM, yyyy');
};

export const formatDateTime = (value) => {
  if (!value) return '—';
  return format(new Date(value), 'dd MMM, yyyy • HH:mm');
};

