# Module

自用轻量级 **Loon** 插件与脚本集合，面向 `Loon 3.5.1+`（iOS / iPadOS）。  
Lightweight **Loon** plugins and scripts for `Loon 3.5.1+` (iOS / iPadOS).

---

## Structure / 目录结构

```text
module/
├── *.plugin   # Loon 插件配置文件
├── scripts/   # 插件配套脚本
└── icons/     # 自用图标资源
```

---

## Usage / 使用方式

Raw base URL: `https://raw.githubusercontent.com/talltze/module/main/<file>.plugin`

在 Loon 的 **配置 → 插件 → `+`** 中填入对应 `.plugin` 的 Raw 链接，或在配置文件 `[Plugin]` 段中引用：

```ini
[Plugin]
https://raw.githubusercontent.com/talltze/module/main/<file>.plugin, enabled=true
```

### Notes / 通用说明

- **MitM 证书**：包含 `[Mitm]` 的插件需先在 Loon 中生成、信任并开启 MitM 证书。
- **自定义策略组**：包含 `PROXY` 规则的分流插件导入后，可直接在插件详情页点击 **「策略」** 选择任意节点或自定义策略组。
- **插件排序**：Loon 按 `[Plugin]` 列表从上到下生效，存在规则重叠时靠上的插件优先级更高。

---

## Disclaimer / 免责声明

- 本仓库所有插件与脚本仅供个人学习与技术研究，请勿用于任何商业用途。
- 请遵守所在地区法律法规及各应用服务条款，使用本仓库内容产生的任何后果由使用者自行承担。

<sub>For personal learning and network testing only.</sub>
