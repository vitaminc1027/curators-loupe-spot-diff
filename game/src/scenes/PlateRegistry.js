// PlateRegistry: 12 escalating illustrated plates (111 crafted differences) across 3 Exhibition Wings.

import { createVenetianPlate } from './VenetianCanalPlate.js';
import { createApothecaryPlate } from './AlchemistApothecaryPlate.js';
import { createAlpinePlate } from './AlpineClocktowerPlate.js';
import { createCelestialPlate } from './CelestialOrreryPlate.js';

export const PLATES = [
  createVenetianPlate('twilight'),
  createApothecaryPlate('candle'),
  createAlpinePlate('winter'),
  createCelestialPlate('saturn'),
  createVenetianPlate('dawn'),
  createApothecaryPlate('eclipse'),
  createAlpinePlate('amber'),
  createCelestialPlate('comet'),
  createVenetianPlate('carnival'),
  createApothecaryPlate('saffron'),
  createAlpinePlate('midnight'),
  createCelestialPlate('eclipse'),
];
