const app = getApp();
function api(path) {
  const { baseUrl, userId } = app.globalData;
  return `${baseUrl}${path}?u=${encodeURIComponent(userId || 'default')}`;
}
Page({
  data: { loc: {}, hasLocation: false, loading: false, userId: 'default' },
  onShow() { this.setData({ userId: app.globalData.userId || 'default' }); this.loadLocation(); },
  async loadLocation() {
    if (!app.globalData.baseUrl) return;
    try {
      const loc = await this.req({ url: api('/api/get-location') });
      this.setData({ loc, hasLocation: !!loc.lat });
    } catch (e) {}
  },
  async confirm() {
    if (!app.globalData.baseUrl) return;
    this.setData({ loading: true });
    try {
      const myLoc = await new Promise((resolve) => {
        wx.getLocation({ type: 'wgs84', success: resolve, fail: () => resolve(null) });
      });
      await this.req({
        url: api('/api/owner-confirm'),
        method: 'POST',
        data: { location: myLoc ? { lat: myLoc.latitude, lng: myLoc.longitude } : null }
      });
      wx.showToast({ title: '已确认', icon: 'success' });
    } catch (e) {
      wx.showToast({ title: e.message || '确认失败', icon: 'none' });
    } finally { this.setData({ loading: false }); }
  },
  req(opt) {
    return new Promise((resolve, reject) => {
      wx.request({ ...opt, success: (r) => {
        const d = r.data || {};
        if (d.success === false) return reject(new Error(d.error || '请求失败'));
        resolve(d);
      }, fail: reject });
    });
  }
});
