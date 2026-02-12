import { STATUS_CODES } from '@constants';

/**
 * Custom type for all status codes defined in `constants/common.ts`
 */
export type StatusCode = (typeof STATUS_CODES)[keyof typeof STATUS_CODES];
