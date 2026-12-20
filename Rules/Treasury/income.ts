import { CityImprovementMaintenanceGold, Gold } from '../../Yields';
import {
  CityRegistry,
  instance as cityRegistryInstance,
} from '@civ-clone/core-city/CityRegistry';
import {
  PlayerGovernmentRegistry,
  instance as playerGovernmentRegistryInstance,
} from '@civ-clone/core-government/PlayerGovernmentRegistry';
import Effect from '@civ-clone/core-rule/Effect';
import Income from '@civ-clone/core-treasury/Rules/Income';
import Player from '@civ-clone/core-player/Player';
import cityIncome from '@civ-clone/base-treasury/lib/income';
import collectsGold from '../../lib/collects';

// What the cities bring in and pay out each turn, as `city/process-yield/gold` collects it.
export const getRules = (
  cityRegistry: CityRegistry = cityRegistryInstance,
  playerGovernmentRegistry: PlayerGovernmentRegistry = playerGovernmentRegistryInstance
): Income[] => [
  new Income(
    'civ1-treasury:treasury/income/cities',
    new Effect(
      cityIncome(
        Gold,
        CityImprovementMaintenanceGold,
        cityRegistry,
        (player: Player): boolean =>
          collectsGold(player, playerGovernmentRegistry)
      )
    )
  ),
];

export default getRules;
