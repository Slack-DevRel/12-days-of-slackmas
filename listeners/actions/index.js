import { nextDayActionId } from '../../lib/content.js';
import { layEggCallback } from './lay-egg.js';
import { nextDayCallback } from './next-day.js';

export const register = (app) => {
  app.action('lay_egg', layEggCallback);
  app.action(nextDayActionId, nextDayCallback);
};
