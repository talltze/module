/*
 * 百度贴吧页面净化脚本
 * 作用：移除「我的」页面中的度小满钱包、游戏专区、SVIP 推广横幅，以及同步配置中的广告字段
 */
(function () {
  const url = ($request && $request.url) || "";
  const rawBody = $response && $response.body;
  if (!rawBody || typeof rawBody !== "string") {
    return $done({});
  }

  let data;
  try {
    data = JSON.parse(rawBody);
  } catch (e) {
    return $done({});
  }

  if (!data || typeof data !== "object") {
    return $done({});
  }

  // 1. 同步配置接口：清理开屏与广告控制项
  if (url.includes("/c/s/sync")) {
    const syncKeys = ["wl_config", "splash", "ad_control", "floating_icon"];
    for (const k of syncKeys) {
      if (k in data) delete data[k];
    }
    return $done({ body: JSON.stringify(data) });
  }

  // 2. 「我的」页面接口：移除度小满钱包、游戏专区与推广横幅
  if (url.includes("/c/u/user/profile")) {
    const blockedKeys = new Set([
      "duxiaoman_entry",
      "duxiaoman",
      "finance_tab",
      "wallet_info",
      "wallet",
      "game_area",
      "game_center",
      "game_list",
      "game_module",
      "vip_banner",
      "banner",
      "banner_list",
      "ad_banner",
      "commercial_banner",
      "finance_module"
    ]);

    const blockedKeywords = [
      "度小满",
      "钱包",
      "游戏专区",
      "游戏大厅",
      "下载管理",
      "限时送",
      "240天"
    ];

    const isBlockedItem = (item) => {
      if (!item || typeof item !== "object") return false;
      const fields = [
        item.title,
        item.name,
        item.text,
        item.module_name,
        item.card_name,
        item.desc,
        item.sub_title,
        item.schema,
        item.url
      ];
      const joined = fields.filter(Boolean).join(" ");
      return blockedKeywords.some((kw) => joined.includes(kw));
    };

    const cleanObject = (obj) => {
      if (!obj || typeof obj !== "object") return;
      if (Array.isArray(obj)) {
        for (let i = obj.length - 1; i >= 0; i--) {
          if (isBlockedItem(obj[i])) {
            obj.splice(i, 1);
          } else {
            cleanObject(obj[i]);
          }
        }
        return;
      }
      for (const key of Object.keys(obj)) {
        if (blockedKeys.has(key)) {
          delete obj[key];
          continue;
        }
        if (isBlockedItem(obj[key])) {
          delete obj[key];
          continue;
        }
        cleanObject(obj[key]);
      }
    };

    cleanObject(data);
    return $done({ body: JSON.stringify(data) });
  }

  return $done({});
})();
