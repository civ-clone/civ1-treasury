"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.collectsGold = void 0;
const PlayerGovernmentRegistry_1 = require("@civ-clone/core-government/PlayerGovernmentRegistry");
const Governments_1 = require("@civ-clone/civ1-government/Governments");
const governedBy_1 = require("@civ-clone/base-government-change/lib/governedBy");
/**
 * Whether `player`'s cities' gold reaches their treasury, and their upkeep is paid: not under Anarchy, when no taxes are
 *  collected and no maintenance is charged for city improvements: p217, Wilson, J.L & Emrich A. (1992). Sid Meier's
 *  Civilization, or Rome on 640K a Day. Rocklin, CA: Prima Publishing. Collecting it and counting it both ask this.
 */
const collectsGold = (player, playerGovernmentRegistry = PlayerGovernmentRegistry_1.instance) => !(0, governedBy_1.default)(player, [Governments_1.Anarchy], playerGovernmentRegistry);
exports.collectsGold = collectsGold;
exports.default = exports.collectsGold;
//# sourceMappingURL=collects.js.map