// The four postcard scenes and every hidden difference between the twin pictures.
// Each difference: centre (u,v in panel space), click radius, and a name shown when found.
import { drawGreenhouseScene } from './scene-greenhouse.js';
import { drawHarborScene } from './scene-harbor.js';
import { drawCabinScene } from './scene-cabin.js';
import { drawOasisScene } from './scene-oasis.js';

const difference = (u, v, radius, name) => ({ u, v, radius, name });

export const differenceScenes = [
  {
    id: 'greenhouse',
    title: 'The Glasshouse at Noon',
    difficulty: 'Warm-up · 8 differences',
    timeLimitSeconds: 180,
    hints: 3,
    drawScene: drawGreenhouseScene,
    differences: [
      difference(0.84, 0.15, 0.075, 'The sun lost its smile'),
      difference(0.181, 0.305, 0.055, 'The butterfly flew away'),
      difference(0.5, 0.225, 0.055, 'The hanging lamp went out'),
      difference(0.3, 0.465, 0.07, 'The big flower changed colour'),
      difference(0.68, 0.64, 0.075, 'The watering can changed colour'),
      difference(0.878, 0.64, 0.06, 'The cactus pot pattern changed'),
      difference(0.205, 0.822, 0.055, 'The cat lost its bow'),
      difference(0.56, 0.905, 0.085, 'A mushroom vanished'),
    ],
  },
  {
    id: 'harbor',
    title: 'Harbor at Dawn',
    difficulty: 'Easy · 9 differences',
    timeLimitSeconds: 210,
    hints: 3,
    drawScene: drawHarborScene,
    differences: [
      difference(0.55, 0.16, 0.055, 'An extra seagull appeared'),
      difference(0.87, 0.36, 0.07, 'The lighthouse bands changed colour'),
      difference(0.074, 0.522, 0.05, 'A cottage window went dark'),
      difference(0.367, 0.385, 0.055, 'The boat flag changed colour'),
      difference(0.681, 0.602, 0.06, 'The sail patch disappeared'),
      difference(0.18, 0.775, 0.055, 'The buoy changed colour'),
      difference(0.462, 0.837, 0.07, 'The jumping fish is gone'),
      difference(0.802, 0.807, 0.07, 'The star on the crate vanished'),
      difference(0.275, 0.92, 0.075, 'The rope coil moved'),
    ],
  },
  {
    id: 'cabin',
    title: 'Snowy Cabin at Night',
    difficulty: 'Tricky · 10 differences',
    timeLimitSeconds: 240,
    hints: 2,
    drawScene: drawCabinScene,
    differences: [
      difference(0.85, 0.15, 0.075, 'The crescent moon became full'),
      difference(0.09, 0.245, 0.055, 'The pine tree lost its star'),
      difference(0.66, 0.225, 0.085, 'The chimney smoke vanished'),
      difference(0.49, 0.54, 0.09, 'Icicles went missing'),
      difference(0.41, 0.62, 0.075, 'The cabin window went dark'),
      difference(0.955, 0.56, 0.055, 'A bauble fell off the pine'),
      difference(0.185, 0.705, 0.06, 'The snowman scarf changed colour'),
      difference(0.185, 0.8, 0.055, 'The snowman lost a button'),
      difference(0.755, 0.88, 0.085, 'The sled changed colour'),
      difference(0.55, 0.915, 0.075, 'The footprints melted away'),
    ],
  },
  {
    id: 'oasis',
    title: 'Desert Oasis at Sunset',
    difficulty: 'Expert · 11 differences',
    timeLimitSeconds: 270,
    hints: 2,
    drawScene: drawOasisScene,
    differences: [
      difference(0.14, 0.16, 0.09, 'The sun lost its rays'),
      difference(0.5, 0.1, 0.055, 'An extra bird appeared'),
      difference(0.3, 0.325, 0.06, 'A coconut fell from the palm'),
      difference(0.945, 0.39, 0.065, 'The dates changed colour'),
      difference(0.647, 0.405, 0.055, 'The tent flag changed colour'),
      difference(0.701, 0.624, 0.055, 'The lantern went out'),
      difference(0.812, 0.657, 0.075, 'The camel blanket changed colour'),
      difference(0.075, 0.605, 0.055, 'The cactus flower vanished'),
      difference(0.255, 0.86, 0.06, 'The pond lily lost its flower'),
      difference(0.46, 0.855, 0.06, 'The jar painting faded'),
      difference(0.63, 0.958, 0.085, 'The rug stripe changed colour'),
    ],
  },
];

export function totalDifferencesInScene(scene) {
  return scene.differences.length;
}

export function remainingDifferenceCount(scene, foundDifferenceIndexes) {
  return scene.differences.length - foundDifferenceIndexes.size;
}
