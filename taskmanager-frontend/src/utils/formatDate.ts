import { format, formatDistanceToNow } from 'date-fns';

export const formatDate = (date: string): string => {
  try {
    return format(new Date(date), 'MMM dd, yyyy HH:mm');
  } catch {
    return date;
  }
};

export const formatRelativeDate = (date: string): string => {
  try {
    return formatDistanceToNow(new Date(date), { addSuffix: true });
  } catch {
    return date;
  }
};

export const formatDateShort = (date: string): string => {
  try {
    return format(new Date(date), 'MMM dd, yyyy');
  } catch {
    return date;
  }
};