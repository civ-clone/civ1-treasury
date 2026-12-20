import { CityRegistry } from '@civ-clone/core-city/CityRegistry';
import { PlayerGovernmentRegistry } from '@civ-clone/core-government/PlayerGovernmentRegistry';
import Income from '@civ-clone/core-treasury/Rules/Income';
export declare const getRules: (
  cityRegistry?: CityRegistry,
  playerGovernmentRegistry?: PlayerGovernmentRegistry
) => Income[];
export default getRules;
