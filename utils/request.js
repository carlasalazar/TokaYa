/**
 * request.js
 * Centralized API handler for TokaYa!
 * Handles mock data vs real API switching and common request logic.
 */

const CONFIG = {
  USE_MOCK: true, // Switch to false when real backend is ready
  BASE_URL: 'https://api.tokaya.com/v1', // Placeholder
  TIMEOUT: 5000
};

/**
 * request wrapper
 * @param {Object} options { url, method, data, hideLoading }
 */
const request = (options) => {
  const { url, method = 'GET', data = {}, hideLoading = false } = options;

  if (!hideLoading) {
    my.showLoading({ content: 'Cargando Tokayito...' });
  }

  return new Promise((resolve, reject) => {
    // MOCK MODE
    if (CONFIG.USE_MOCK) {
      setTimeout(() => {
        if (!hideLoading) my.hideLoading();
        console.log(`[MOCK REQUEST] ${method} ${url}`, data);
        
        if (url.includes('/user/stats')) {
          const stats = my.getStorageSync({ key: 'user_stats' }).data || null;
          resolve({ status: 200, data: stats });
        } else {
          resolve({ status: 200, data: { success: true } });
        }
      }, 600);
      return;
    }

    // REAL API MODE
    my.request({
      url: `${CONFIG.BASE_URL}${url}`,
      method,
      data,
      dataType: 'json',
      success: (res) => {
        if (res.status === 200) {
          resolve(res);
        } else {
          my.alert({ content: `Error API: ${res.status}` });
          reject(res);
        }
      },
      fail: (err) => {
        my.alert({ content: 'Error de conexión' });
        reject(err);
      },
      complete: () => {
        if (!hideLoading) my.hideLoading();
      }
    });
  });
};

module.exports = request;
