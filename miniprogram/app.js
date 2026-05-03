App({
  globalData: {
    baseUrl: '',
    userId: 'default'
  },
  onLaunch() {
    const cfg = wx.getStorageSync('movecar_config') || {};
    this.globalData.baseUrl = cfg.baseUrl || '';
    this.globalData.userId = cfg.userId || 'default';
  }
});
