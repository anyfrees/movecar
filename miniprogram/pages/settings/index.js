const app = getApp();
Page({
  data: { baseUrl: '', userId: 'default' },
  onShow() {
    this.setData({ baseUrl: app.globalData.baseUrl || '', userId: app.globalData.userId || 'default' });
  },
  onBaseUrl(e) { this.setData({ baseUrl: e.detail.value.trim().replace(/\/$/, '') }); },
  onUserId(e) { this.setData({ userId: e.detail.value.trim() || 'default' }); },
  save() {
    if (!/^https?:\/\//.test(this.data.baseUrl)) {
      return wx.showToast({ title: '服务地址需以http/https开头', icon: 'none' });
    }
    app.globalData.baseUrl = this.data.baseUrl;
    app.globalData.userId = this.data.userId;
    wx.setStorageSync('movecar_config', { baseUrl: this.data.baseUrl, userId: this.data.userId });
    wx.showToast({ title: '已保存', icon: 'success' });
  }
});
