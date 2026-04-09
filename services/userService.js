const request = require('../utils/request');

/**
 * userService.js
 * Manages user profile, stats, and session persistence.
 */

const userService = {
  /**
   * Loads the current session from storage or API.
   */
  async loadSession() {
    try {
      const res = await request({ url: '/user/stats', method: 'GET' });
      return res.data;
    } catch (error) {
      console.error('Error loading session:', error);
      return null;
    }
  },

  /**
   * Syncs the local state with the backend/storage.
   */
  async syncStats(stats) {
    my.setStorageSync({ key: 'user_stats', data: stats });
  },

  /**
   * Syncs the inventory.
   */
  async syncInventory(inventory) {
    my.setStorageSync({ key: 'user_inventory', data: inventory });
  },

  /**
   * Loads inventory from storage.
   */
  async loadInventory() {
    return my.getStorageSync({ key: 'user_inventory' }).data || [];
  }
};

module.exports = userService;
