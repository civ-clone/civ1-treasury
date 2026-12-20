import {
  PlayerGovernmentRegistry,
  instance as playerGovernmentRegistryInstance,
} from '@civ-clone/core-government/PlayerGovernmentRegistry';
import { Anarchy } from '@civ-clone/civ1-government/Governments';
import Player from '@civ-clone/core-player/Player';
import governedBy from '@civ-clone/base-government-change/lib/governedBy';

/**
 * Whether `player`'s cities' gold reaches their treasury, and their upkeep is paid: not under Anarchy, when no taxes are
 *  collected and no maintenance is charged for city improvements: p217, Wilson, J.L & Emrich A. (1992). Sid Meier's
 *  Civilization, or Rome on 640K a Day. Rocklin, CA: Prima Publishing. Collecting it and counting it both ask this.
 */
export const collectsGold = (
  player: Player,
  playerGovernmentRegistry: PlayerGovernmentRegistry = playerGovernmentRegistryInstance
): boolean => !governedBy(player, [Anarchy], playerGovernmentRegistry);

export default collectsGold;
