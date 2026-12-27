import { addCallback } from '../lib/teact/teactn';
import { getActions, getGlobal } from '../global';

import type { AppDesign } from '../types';

import { INITIAL_PERFORMANCE_STATE_MED } from '../global/initialState';
import { selectSharedSettings } from '../global/selectors/sharedState';
import { IS_MOBILE } from '../util/browser/windowEnvironment';
import { DEFAULT_DESIGN, DESIGNS } from '../util/designs';

const DARK_DESIGNS: AppDesign[] = ['neon', 'cards', 'minimal'];

function buildSettings(design: AppDesign) {
  return {
    design,
    theme: DARK_DESIGNS.includes(design) ? 'dark' as const : 'light' as const,
    shouldUseSystemTheme: false,
    performance: { ...INITIAL_PERFORMANCE_STATE_MED, glassEffect: design === 'classic' || IS_MOBILE },
    wasAnimationLevelSetManually: true,
  };
}

function parseDesign(value: unknown) {
  return DESIGNS.find((design) => design === value);
}

export function getInitialSettings() {
  const design = parseDesign(new URLSearchParams(window.location.search).get('design')) || 'aurora';
  return { ...buildSettings(design), language: 'uz' };
}

/** The page around the demo and the settings inside it show the same design */
export function connectToSite() {
  const { origin } = window.location;
  let current: AppDesign | undefined;

  window.addEventListener('message', ({ origin: from, data }) => {
    const design = from === origin && parseDesign(data?.design);
    if (!design || design === current) return;
    current = design;
    getActions().setSharedSettingOption(buildSettings(design), { forceOnHeavyAnimation: true });
  });

  const report = () => {
    const global = getGlobal();
    const design = selectSharedSettings(global).design || DEFAULT_DESIGN;
    if (!global.isSynced || design === current) return;
    current = design;
    window.parent.postMessage({ design }, origin);
  };
  addCallback(report);
  report();
}
