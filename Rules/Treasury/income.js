"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = void 0;
const Yields_1 = require("../../Yields");
const CityRegistry_1 = require("@civ-clone/core-city/CityRegistry");
const PlayerGovernmentRegistry_1 = require("@civ-clone/core-government/PlayerGovernmentRegistry");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const Income_1 = require("@civ-clone/core-treasury/Rules/Income");
const income_1 = require("@civ-clone/base-treasury/lib/income");
const collects_1 = require("../../lib/collects");
// What the cities bring in and pay out each turn, as `city/process-yield/gold` collects it.
const getRules = (cityRegistry = CityRegistry_1.instance, playerGovernmentRegistry = PlayerGovernmentRegistry_1.instance) => [
    new Income_1.default('civ1-treasury:treasury/income/cities', new Effect_1.default((0, income_1.default)(Yields_1.Gold, Yields_1.CityImprovementMaintenanceGold, cityRegistry, (player) => (0, collects_1.default)(player, playerGovernmentRegistry)))),
];
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=income.js.map