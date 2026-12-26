# Module

自用轻量级 **Loon** 插件与脚本集合，面向 iOS / iPadOS。  
Lightweight **Loon** plugins and scripts for iOS / iPadOS.

---

## Plugins / 插件列表

| Plugin | Description | Raw | Install |
| :--- | :--- | :--- | :--- |
| **Loon🎈本地回环** | 替代 LocalDevVPN，为 AltStore 等侧载工具提供本地回环。<br>Local loopback support for AltStore without LocalDevVPN. | [`loonloopback.plugin`](https://raw.githubusercontent.com/talltze/module/main/loonloopback.plugin) | [Import to Loon](loon://import?plugin=https%3A%2F%2Fraw.githubusercontent.com%2Ftalltze%2Fmodule%2Fmain%2Floonloopback.plugin) |
| **CNCBI🚫UpdateBlocker** | 屏蔽旧版信银国际（inMotion）App 的强制更新弹窗。<br>Block forced update prompts on older CNCBI inMotion versions. | [`cncbiupdateblocker.plugin`](https://raw.githubusercontent.com/talltze/module/main/cncbiupdateblocker.plugin) | [Import to Loon](loon://import?plugin=https%3A%2F%2Fraw.githubusercontent.com%2Ftalltze%2Fmodule%2Fmain%2Fcncbiupdateblocker.plugin) |
| **Duo🔓Unlocker** | 解锁多邻国 Super 会员、角色通话功能，拦截第三方广告域名。<br>Unlock Duolingo Super features and roleplay calls. | [`duounlocker.plugin`](https://raw.githubusercontent.com/talltze/module/main/duounlocker.plugin) | [Import to Loon](loon://import?plugin=https%3A%2F%2Fraw.githubusercontent.com%2Ftalltze%2Fmodule%2Fmain%2Fduounlocker.plugin) |
| **Spotify🔓Unlocker** | 会员配置，首页与播放页去广告，集成歌词补全与双语翻译（Author: [Reukix](https://github.com/Reukix)）。<br>Spotify Premium config with ad-blocking, lyrics completion, and bilingual translation. | [`spotifyunlocker.plugin`](https://raw.githubusercontent.com/talltze/module/main/spotifyunlocker.plugin) | [Import to Loon](loon://import?plugin=https%3A%2F%2Fraw.githubusercontent.com%2Ftalltze%2Fmodule%2Fmain%2Fspotifyunlocker.plugin) |
| **拼多多去广告** | 屏蔽拼多多开屏广告、HTTPDNS 绕过、QUIC 及埋点遥测。<br>Block Pinduoduo splash ads, HTTPDNS bypass, QUIC, and telemetry. | [`pinduoduo.plugin`](https://raw.githubusercontent.com/talltze/module/main/pinduoduo.plugin) | [Import to Loon](loon://import?plugin=https%3A%2F%2Fraw.githubusercontent.com%2Ftalltze%2Fmodule%2Fmain%2Fpinduoduo.plugin) |
| **抖音 IP 归属地分流** | 将抖音评论、社交与核心接口分流至自定义策略组，同时保留视频、图片、BGM、抖省省、汽水音乐、红果短剧、豆包与小豆直连，不消耗代理流量。<br>Route Douyin core APIs to a custom policy group while keeping media CDNs and sibling ByteDance apps direct. | [`douyinip.plugin`](https://raw.githubusercontent.com/talltze/module/main/douyinip.plugin) | [Import to Loon](loon://import?plugin=https%3A%2F%2Fraw.githubusercontent.com%2Ftalltze%2Fmodule%2Fmain%2Fdouyinip.plugin) |

---

## Usage / 安装方式

1. 在 iOS / iPadOS 上点击上方 **Import to Loon** 即可一键导入；
2. 或复制对应 `.plugin` 的 Raw 链接，在 Loon 的 **配置 → 插件 → `+`** 中手动添加；
3. 涉及 MitM 的插件请确保已在 Loon 中信任并启用 MitM 证书。

---

## Disclaimer / 免责声明

- 本仓库所有插件与脚本仅供个人学习与技术研究，请勿用于任何商业用途。
- 请遵守所在地区法律法规及各应用服务条款，使用本仓库内容产生的任何后果由使用者自行承担。
