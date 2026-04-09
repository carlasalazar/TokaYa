const request = require('../utils/request');

/**
 * arenaService.js
 * Handles social interactions and combat data.
 */

const arenaService = {
  /**
   * Fetches rivals and nearby Tokayos.
   */
  async getRivals() {
    return [
      { id: 101, user: "TokayoGamer", isFriend: true, blocks: [15, 30, 70, 45] },
      { id: 102, user: "Rex_Antigravity", isFriend: true, blocks: [90, 99] },
      { id: 103, user: "Lulu_Sky", isFriend: false, blocks: [15, 15, 15] },
      { id: 104, user: "MetalTok", isFriend: false, blocks: [80, 80, 80, 90] },
    ];
  },

  /**
   * Reports an attack result.
   */
  async reportAttack(rivalId, strengthGained) {
    return await request({
      url: '/arena/attack',
      method: 'POST',
      data: { rivalId, gain: strengthGained },
      hideLoading: true
    });
  }
};

module.exports = arenaService;
