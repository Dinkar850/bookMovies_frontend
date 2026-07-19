import dayjs from 'dayjs';

import { DATE_FORMATS } from '@constants';

/**
 * Checks whether a string is a valid date in YYYY-MM-DD format
 */
export const isValidDate = (value: string) =>
    dayjs(value, DATE_FORMATS.YYYY_MM_DD, true).isValid();
