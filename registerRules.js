"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = void 0;
const destroyed_1 = require("./Rules/City/destroyed");
const spend_1 = require("./Rules/City/spend");
const sell_1 = require("./Rules/CityImprovement/sell");
const action_1 = require("./Rules/Player/action");
const added_1 = require("./Rules/Player/added");
const process_yield_1 = require("./Rules/City/process-yield");
const income_1 = require("./Rules/Treasury/income");
const treasury_updated_1 = require("./Rules/Player/treasury-updated");
const core_game_1 = require("@civ-clone/core-game");
const register = (game) => game.rules.register(...(0, destroyed_1.default)(game.pendingEffects), ...(0, spend_1.default)(game.pendingEffects), ...(0, sell_1.default)(game.rules, game.turn, game.pendingEffects), ...(0, action_1.default)(game.cities, game.cityBuilds), ...(0, added_1.default)(game.playerTreasuries, game.cityBuilds, game.rules, game.difficulty, game.clients), ...(0, process_yield_1.default)(game.playerTreasuries, game.rules, game.cityImprovements, game.engine, game.playerGovernments), ...(0, income_1.default)(game.cities, game.playerGovernments), ...(0, treasury_updated_1.default)(game.engine));
exports.register = register;
// The plugin loader imports each package for this side effect. Until it passes
// a `Game` of its own, dropping it would produce a game with silently absent
// rules — no error, just wrong behaviour.
(0, exports.register)(core_game_1.defaultGame);
exports.default = exports.register;
//# sourceMappingURL=registerRules.js.map