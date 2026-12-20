import {
  MILLISECONDS_PER_SECOND,
  SECONDS_PER_MINUTE,
} from '@/lib/helpers/time-units';

const MILLISECONDS_PER_MINUTE = SECONDS_PER_MINUTE * MILLISECONDS_PER_SECOND;

const addMinutes = (date, minutes) =>
  new Date(date.getTime() + minutes * MILLISECONDS_PER_MINUTE);

export { addMinutes };
