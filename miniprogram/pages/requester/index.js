const app = getApp();

function api(path) {
  const { baseUrl, userId } = app.globalData;
  return `${baseUrl}${path}?u=${encodeURIComponent(userId || 'default')}`;
}

Page({
  data: { message: '', loading: false, status: '', ownerLocation: null, userId: 'default' },
  onShow() {
    this.setData({ userId: app.globalData.userId || 'default' });
  },
  onInput(e) { this.setData({ message: e.detail.value }); },
  quickMsg(e) { this.setData({ message: e.currentTarget.dataset.msg }); },
  async sendNotify() {
    if (!app.globalData.baseUrl) return wx.showToast({ title: '请先配置服务地址', icon: 'none' });
    this.setData({ loading: true });
    try {
      const loc = await new Promise((resolve) => {
        wx.getLocation({ type: 'wgs84', success: resolve, fail: () => resolve(null) });
      });
      await this.req({
        url: api('/api/notify'),
        method: 'POST',
        data: {
          message: this.data.message || '车旁有人等待',
          location: loc ? { lat: loc.latitude, lng: loc.longitude } : null,
          delayed: !loc
        }
      });
      wx.showToast({ title: '已通知', icon: 'success' });
    } catch (e) {
      wx.showToast({ title: e.message || '发送失败', icon: 'none' });
    } finally { this.setData({ loading: false }); }
  },
  async checkStatus() {
    if (!app.globalData.baseUrl) return;
    try {
      const res = await this.req({ url: api('/api/check-status') });
      this.setData({ status: res.status, ownerLocation: res.ownerLocation || null });
    } catch (e) {}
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
