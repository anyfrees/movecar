# MoveCar 微信小程序版

这是基于当前仓库 `movecar.js` 接口实现的微信小程序前端，功能与网页版核心流程一致：

- 请求者发送挪车通知（可附带位置）
- 车主查看请求者位置
- 车主确认“马上过去”并回传车主位置
- 请求者轮询查看确认状态

## 目录结构

- `app.js / app.json / app.wxss`
- `pages/requester` 请求者页
- `pages/owner` 车主页
- `pages/settings` 服务地址与用户ID配置页

## 使用步骤

1. 打开微信开发者工具，导入 `miniprogram` 目录。
2. 在“设置”页填写后端地址（例如 `https://movecar.xxx.workers.dev`）和用户ID（如 `xiaowang`）。
3. 请求者使用“请求挪车”页发送通知。
4. 车主使用“车主确认”页查看位置并确认。

## 对应接口

- `POST /api/notify`
- `GET /api/get-location`
- `POST /api/owner-confirm`
- `GET /api/check-status`

以上接口均自动带上 `?u=用户ID` 参数，兼容仓库现有多用户逻辑。
