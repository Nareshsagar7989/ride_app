import { format } from 'date-fns';

export const formatDate = (date) =>
    format(new Date(date), 'EEE, MMM d · HH:mm');

export const formatDateShort = (date) =>
    format(new Date(date), 'MMM d, yyyy');
