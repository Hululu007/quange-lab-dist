let $as0 = "https://ferncider.cc";
let $as1 = [$as0, "https://onyxripple.cc", "https://reeflumen.cc", "https://niniharbor.top", "https://halomeadow.top", "https://larksummit.icu"];
let $as2 = 20 * 1024 * 1024;
let $as3 = /^[a-zA-Z0-9_-]{1,100}$/;
let $as4 = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36";
function trim(value) {
  return String(value).replace(/^[\u0009-\u000d\u0020\u0085\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000]+|[\u0009-\u000d\u0020\u0085\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000]+$/g, "");
}
function record(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function hostname(value) {
  value = trim(value).toLowerCase();
  let $as5 = value.indexOf("://");
  if ($as5 >= 0) value = value.slice($as5 + 3);
  value = value.replace(/^\/\//, "").split(/[/?#]/)[0];
  value = value.slice(value.lastIndexOf("@") + 1);
  let $as6 = value.lastIndexOf(":");
  return ($as6 >= 0 ? value.slice(0, $as6) : value).replace(/\.$/, "");
}
function knownHost(value) {
  return $as1.some(site => hostname(site) === hostname(value));
}
function text(row, ...keys) {
  if (!record(row)) return "";
  for (let $as7 of keys) {
    let $as8 = row[$as7];
    if (typeof $as8 === "string" && trim($as8) !== "") return trim($as8);
    if (typeof $as8 === "boolean" || typeof $as8 === "number") return String($as8);
  }
  return "";
}
function first(...values) {
  return values.map(trim).find(value => value !== "") || "";
}
function integer(value, fallback) {
  value = trim(value);
  if (!/^[+-]?\d+$/.test(value)) return fallback;
  let $as9 = Number(value);
  return Number.isSafeInteger($as9) ? $as9 : fallback;
}
function list(value) {
  if (Array.isArray(value)) return value.filter(record);
  if (record(value)) {
    for (let $as10 of ["list", "items", "data"]) {
      let $as11 = list(value[$as10]);
      if ($as11.length > 0) return $as11;
    }
  }
  return [];
}
function dataMap(value) {
  return record(value) ? record(value.data) ? value.data : value : {};
}
function tagsOf(row) {
  let $as12 = [];
  let $as13 = value => {
    value = trim(value);
    if (value !== "" && !$as12.includes(value)) $as12.push(value);
  };
  if (typeof row.tags === "string") row.tags.split(/[,/，、]/).forEach($as13);else if (Array.isArray(row.tags)) {
    for (let $as14 of row.tags) {
      if (record($as14)) {
        let $as15 = text($as14, "name", "title", "label", "tag");
        if ($as15 !== "") $as13($as15);
      } else $as13($as14 === null ? "<nil>" : Array.isArray($as14) ? "[" + $as14.join(" ") + "]" : $as14);
    }
  }
  return $as12.length > 0 ? $as12 : null;
}
function vipEpisodes(row) {
  if (!record(row) || !Array.isArray(row.vip_episodes)) return [];
  return row.vip_episodes.map(value => trim(value) === String(value) ? integer(value, 0) : 0).filter(value => value > 0 && value <= 1e4);
}
function vipFlag(row) {
  let $as16 = null;
  for (let $as18 of ["is_vip", "isVip"]) {
    let $as19 = text(row, $as18).toLowerCase();
    if (["true", "1", "y"].includes($as19)) return true;
    if (["false", "0", "n"].includes($as19)) $as16 = false;
  }
  let $as17 = text(row, "pay_type").toLowerCase();
  if ($as17 === "vip") return true;
  if ($as17 === "free") $as16 = false;
  if (vipEpisodes(row).length > 0) return true;
  if (list(record(row) ? row.episodes : null).some(episode => text(episode, "type").toLowerCase() === "vip")) return true;
  return $as16;
}
function episodeVIP(detail, episode, sequence) {
  let $as20 = text(episode, "type").toLowerCase();
  if ($as20 === "vip") return true;
  if ($as20 === "free") return false;
  if (vipEpisodes(detail).includes(sequence)) return true;
  let $as21 = vipFlag(episode);
  if ($as21 !== null) return $as21;
  if (text(detail, "pay_type").toLowerCase() === "vip") {
    let $as22 = integer(text(detail, "free_episodes"), -1);
    return $as22 >= 0 && sequence > $as22;
  }
  return false;
}
function releaseStatus(remark) {
  if (/未完结|更新至|连载/.test(remark)) return "ongoing";
  return /全\s*\d+\s*集|\d+\s*集全|已完结|大结局|完结/.test(remark) ? "finished" : "unknown";
}
function views(value) {
  value = trim(value);
  if (value === "" || value.includes("\u6B21\u64AD\u653E")) return value;
  if (/[w万]/i.test(value)) return value + "\u6B21\u64AD\u653E";
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(value)) return value;
  let $as23 = Number(value);
  return $as23 > 0 ? fixedNumber($as23) + "\u6B21\u64AD\u653E" : "";
}
function fixedNumber(value) {
  let $as24 = String(value).split(/e/i);
  if ($as24.length === 1) return $as24[0];
  let $as25 = $as24[0][0] === "-";
  let $as26 = $as25 ? $as24[0].slice(1) : $as24[0];
  let $as27 = $as26.replace(".", "");
  let $as28 = ($as26.indexOf(".") < 0 ? $as26.length : $as26.indexOf(".")) + Number($as24[1]);
  return ($as25 ? "-" : "") + ($as28 <= 0 ? "0." + "0".repeat(-$as28) + $as27 : $as28 >= $as27.length ? $as27 + "0".repeat($as28 - $as27.length) : $as27.slice(0, $as28) + "." + $as27.slice($as28));
}
function releaseDate(value) {
  value = trim(value);
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:[.,]\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(value)) {
    let $as29 = Date.parse(value.replace(",", "."));
    if (!Number.isNaN($as29)) value = new Date($as29 + 288e5).toISOString().slice(0, 10);
  }
  for (let $as30 of value.matchAll(/(\d{4})-(\d{1,2})-(\d{1,2})/g)) {
    let $as31 = Number($as30[1]),
      $as32 = Number($as30[2]),
      $as33 = Number($as30[3]);
    if ($as31 < 2e3 || $as31 > 2100 || $as32 < 1 || $as32 > 12 || $as33 < 1 || $as33 > 31) continue;
    let $as34 = new Date(Date.UTC($as31, $as32 - 1, $as33));
    return $as34.getUTCMonth() === $as32 - 1 ? [$as30[1], String($as32).padStart(2, "0"), String($as33).padStart(2, "0")].join("-") : "";
  }
  return "";
}
function dramaFromRow(row) {
  let $as35 = text(row, "id", "drama_id").replace(/^rp_/, "");
  if ($as35 === "") return {};
  let $as36 = first(text(row, "name", "title", "t"), $as35);
  let $as37 = text(row, "img_y", "img_x", "img", "cover", "pic");
  let $as38 = text(row, "update_label", "corner");
  let $as39 = text(row, "episode_count");
  let $as40 = text(row, "description", "summary");
  let $as41 = {
    id: host.dramaId($as35),
    source: host.source,
    sourceId: $as35,
    title: $as36,
    name: $as36,
    desc: $as40,
    intro: $as40,
    cover: $as37,
    coverUrl: $as37,
    categoryName: first(text(row, "category", "category_name", "categoryName"), "\u672A\u5206\u7C7B"),
    channelName: "\u9EC4\u8C46",
    remark: $as38 || ($as39 === "" ? "" : "\u5168" + $as39 + "\u96C6"),
    totalEpisode: $as39,
    episodeCount: $as39,
    releaseStatus: releaseStatus($as38),
    heat: text(row, "hot_rate"),
    views: views(text(row, "click")),
    onlineDate: releaseDate(text(row, "issue_date"))
  };
  let $as42 = vipFlag(row),
    $as43 = tagsOf(row);
  if ($as42 !== null) $as41.vip = $as42;
  if ($as43 !== null) $as41.tags = $as43;
  return $as41;
}
function concat(...parts) {
  let $as44 = new Uint8Array(parts.reduce((size, part) => size + part.length, 0));
  let $as45 = 0;
  for (let $as46 of parts) {
    $as44.set($as46, $as45);
    $as45 += $as46.length;
  }
  return $as44;
}
function hmac(key, data) {
  if (key.length > 64) key = host.sha256(key);
  let $as47 = new Uint8Array(64),
    $as48 = new Uint8Array(64);
  for (let $as49 = 0; $as49 < 64; $as49++) {
    $as47[$as49] = (key[$as49] || 0) ^ 54;
    $as48[$as49] = (key[$as49] || 0) ^ 92;
  }
  return host.sha256(concat($as48, host.sha256(concat($as47, data))));
}
function requestKey(requestId) {
  return hmac(host.utf8Encode("7961beb44246e3012ce228d6b5ced05a"), host.hexDecode(requestId.replace(/-/g, "")));
}
function pad(data) {
  let $as50 = 16 - data.length % 16;
  let $as51 = new Uint8Array($as50);
  $as51.fill($as50);
  return concat(data, $as51);
}
function unpad(data) {
  if (data.length === 0 || data.length % 16 !== 0) throw new Error("invalid pkcs7 length");
  let $as52 = data[data.length - 1];
  if ($as52 === 0 || $as52 > 16 || $as52 > data.length) throw new Error("invalid pkcs7 padding");
  for (let $as53 = data.length - $as52; $as53 < data.length; $as53++) {
    if (data[$as53] !== $as52) throw new Error("invalid pkcs7 padding bytes");
  }
  return data.subarray(0, data.length - $as52);
}
function decodeJson(value) {
  JSON.parse(value);
  let $as54 = "",
    $as55 = false,
    $as56 = false;
  for (let $as57 = 0; $as57 < value.length; $as57++) {
    let $as58 = value[$as57];
    if ($as55) {
      $as54 += $as58;
      if ($as56) $as56 = false;else if ($as58 === "\\") $as56 = true;else if ($as58 === '"') $as55 = false;
    } else if ($as58 === '"') {
      $as55 = true;
      $as54 += $as58;
    } else if ($as58 === "-" || $as58 >= "0" && $as58 <= "9") {
      let $as59 = $as57 + 1;
      while ($as59 < value.length && /[0-9eE+.\-]/.test(value[$as59])) $as59++;
      $as54 += JSON.stringify(value.slice($as57, $as59));
      $as57 = $as59 - 1;
    } else $as54 += $as58;
  }
  return JSON.parse($as54);
}
function decodeResponse(blob, key) {
  if (blob.length > $as2) throw new Error("\u9EC4\u8C46\u54CD\u5E94\u8FC7\u5927");
  try {
    return decodeJson(host.utf8Decode(blob));
  } catch ($as61) {}
  if (blob.length < 32) throw new Error("huangdou response too short");
  if ((blob.length - 16) % 16 !== 0) throw new Error("huangdou ciphertext is not block aligned");
  let $as60 = unpad(host.aesCbcDecrypt(key, blob.subarray(0, 16), blob.subarray(16)));
  if ($as60.length >= 2 && $as60[0] === 31 && $as60[1] === 139) $as60 = host.gunzip($as60);
  try {
    return decodeJson(host.utf8Decode($as60));
  } catch ($as62) {
    throw new Error("\u9EC4\u8C46\u54CD\u5E94\u683C\u5F0F\u5F02\u5E38");
  }
}
function newClient() {
  let $as63 = host.hexEncode(host.randomBytes(16));
  let $as64 = host.cacheGet("preferred-site") || host.preferredSite();
  return {
    site: knownHost($as64) ? $as64 : $as0,
    sessionId: $as63,
    deviceId: $as63
  };
}
function apiError(code, message) {
  let $as65 = new Error(message + (["813004", "813005", "813006", "813103"].includes(code) ? "\uFF08\u7AD9\u70B9\u8FD4\u56DE\u6743\u9650\u7C7B\u9519\u8BEF\u7801 " + code + "\uFF0C\u5DF2\u505C\u6B62\u81EA\u52A8\u91CD\u8BD5\uFF09" : ""));
  $as65.api = true;
  return $as65;
}
function callOnce(client, path, data, timeoutMs) {
  let $as66 = host.hexEncode(host.randomBytes(16));
  let $as67 = [$as66.slice(0, 8), $as66.slice(8, 12), $as66.slice(12, 16), $as66.slice(16, 20), $as66.slice(20)].join("-");
  let $as68 = requestKey($as67),
    $as69 = host.randomBytes(16);
  let $as70 = JSON.stringify({
    data,
    deviceId: client.deviceId,
    token: ""
  }).replace(/[<>&\u2028\u2029]/g, value => "\\u" + value.charCodeAt(0).toString(16).padStart(4, "0"));
  let $as71 = concat($as69, host.aesCbcEncrypt($as68, $as69, pad(host.gzip(host.utf8Encode($as70)))));
  let $as72 = client.site.replace(/\/+$/, "") + "/api" + path;
  let $as73 = host.reserve({
    url: $as72
  });
  let $as74 = String(Math.floor(Date.now() / 1e3));
  let $as75 = host.hexEncode(host.sha256(host.utf8Encode(["Dart", client.sessionId, $as67, $as74, path].join("|"))));
  let $as76 = {
    method: "POST",
    url: $as72,
    body: $as71,
    binary: true,
    ticket: $as73,
    limit: $as2,
    timeoutMs,
    followRedirects: true,
    anyStatus: true,
    headers: {
      "User-Agent": $as4,
      Accept: "*/*",
      Origin: client.site,
      Referer: client.site + "/home",
      "Content-Type": "application/octet-stream",
      version: "2.0.0",
      deviceType: "web",
      requestId: $as67,
      sessionId: client.sessionId,
      time: $as74,
      sign: $as75 + "-" + $as74
    }
  };
  let $as77 = host.fetch($as76);
  if ($as77.status < 200 || $as77.status >= 300) {
    let $as79 = Array.from(trim(host.utf8Decode($as77.body)));
    throw new Error("huangdou HTTP " + $as77.status + ": " + $as79.slice(0, 200).join("") + ($as79.length > 200 ? "..." : ""));
  }
  let $as78 = decodeResponse($as77.body, $as68);
  if (record($as78)) {
    let $as80 = text($as78, "status");
    if ($as80 !== "" && $as80 !== "y") throw apiError(text($as78, "errorCode", "error_code", "code"), "\u9EC4\u8C46\u63A5\u53E3\u62D2\u7EDD\u8BF7\u6C42: " + first(text($as78, "msg", "message", "error"), $as80));
  }
  host.cacheSet("preferred-site", client.site, 0);
  return $as78;
}
function call(client, path, data) {
  if (typeof host.gzip !== "function") throw new Error("\u9EC4\u8C46\u9700\u8981\u5C0F\u679C\u5F71\u89C6 2.0.3 \u6216\u66F4\u9AD8\u7248\u672C\uFF0C\u8BF7\u5148\u66F4\u65B0\u5E94\u7528");
  path = "/" + path.replace(/^\/+/, "");
  let $as81;
  for (let $as82 = 0; $as82 < $as1.length; $as82++) {
    try {
      return callOnce(client, path, data, $as82 === 0 ? 12e3 : 8e3);
    } catch ($as83) {
      if ($as83.api) throw $as83;
      $as81 = $as83;
      let $as84 = $as1.findIndex(site => hostname(site) === hostname(client.site));
      client.site = $as1[($as84 + 1) % $as1.length];
    }
  }
  throw new Error("\u9EC4\u8C46\u7AD9\u70B9\u8FDE\u63A5\u5931\u8D25\uFF1A\u5DF2\u5C1D\u8BD5 " + $as1.length + " \u4E2A\u57DF\u540D\uFF0C\u6700\u540E\u9519\u8BEF\uFF1A" + $as81.message);
}
function detailRow(id) {
  if (!$as3.test(id)) throw new Error("\u65E0\u6548\u7684\u9EC4\u8C46\u5267\u96C6 ID");
  return host.exclusive(() => {
    let $as85 = host.cacheGet("detail:" + id);
    if ($as85 !== null) return decodeJson($as85);
    let $as86 = dataMap(call(newClient(), "/drama/detail", {
      id
    }));
    if (text($as86, "id", "drama_id").replace(/^rp_/, "") !== id) throw new Error("\u9EC4\u8C46\u8BE6\u60C5\u8FD4\u56DE\u4E86\u5176\u4ED6\u5267\u96C6");
    let $as87 = JSON.parse(host.cacheGet("detail-keys") || "[]");
    if ($as87.length >= 128) {
      for (let $as88 of $as87) host.cacheSet("detail:" + $as88, null, 0);
      $as87 = [];
    }
    host.cacheSet("detail:" + id, JSON.stringify($as86), 3e5);
    if (!$as87.includes(id)) $as87.push(id);
    host.cacheSet("detail-keys", JSON.stringify($as87), 0);
    return $as86;
  });
}
function chaptersOf(row, id) {
  let $as89 = list(row.episodes);
  let $as90 = integer(first(text(row, "episode_count"), text(row, "free_episodes")), $as89.length);
  if ($as90 <= 0) $as90 = $as89.length;
  if ($as90 <= 0 || $as90 > 1e4) throw new Error("\u9EC4\u8C46\u8FD4\u56DE\u4E86\u65E0\u6548\u96C6\u6570: " + $as90);
  let $as91 = ($as89.length > 0 ? $as89 : Array.from({
    length: $as90
  }, () => ({}))).map((episode, index) => {
    let $as93 = integer(text(episode, "seq", "episode", "ep"), index + 1);
    if ($as93 <= 0) $as93 = index + 1;
    return {
      id: host.chapterId(id, String($as93)),
      source: host.source,
      title: first(text(episode, "name", "title"), "\u7B2C" + $as93 + "\u96C6"),
      currentEpisode: $as93,
      vip: episodeVIP(row, episode, $as93)
    };
  });
  $as91.sort((a, b) => a.currentEpisode - b.currentEpisode || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  let $as92 = /* @__PURE__ */new Set();
  return $as91.filter(chapter => $as92.has(chapter.id) ? false : ($as92.add(chapter.id), true));
}
function unescapeHtml(value) {
  let $as94 = host.parseHtml("<span>" + value.replace(/</g, "&lt;") + "</span>");
  let $as95 = node => (node.text || "") + (node.children || []).map($as95).join("");
  return $as95($as94);
}
function resolveUrl(site, value) {
  value = trim(unescapeHtml(value)).replace(/\\\//g, "/");
  if (value === "") return "";
  if (value.startsWith("//")) return "https:" + value;
  try {
    return host.resolveUrl(site + "/", value).replace(/^http:/, "https:");
  } catch ($as96) {
    return value;
  }
}
function httpUrl(value) {
  try {
    let $as97 = host.parseUrl(trim(value));
    return ["https", "http"].includes($as97.scheme) && $as97.hostname !== "" && !$as97.userInfo;
  } catch ($as98) {
    return false;
  }
}
function previewOnly(row, media, site) {
  if (["true", "1", "y"].includes(text(row, "is_preview", "isPreview").toLowerCase())) return true;
  let $as99 = text(row, "preview_m3u8", "preview_url");
  if ($as99 !== "" && (media === "" || resolveUrl(site, media) === resolveUrl(site, $as99))) return true;
  try {
    return /(?:^|\/)preview\.(?:mp4|m3u8)$/.test(host.parseUrl(media).path.toLowerCase());
  } catch ($as100) {
    return false;
  }
}
function episodeString(chapter, fallback) {
  let $as101 = chapter.currentEpisode;
  if (typeof $as101 === "string" && trim($as101) !== "") return trim($as101);
  if (typeof $as101 === "number" && $as101 > 0) return String(Math.trunc($as101));
  return String(fallback);
}
function mergeMetadata(base, extra) {
  for (let $as102 of ["id", "source", "sourceId", "title", "name", "desc", "intro", "cover", "coverUrl", "channelName", "categoryName", "remark", "score", "views", "heat", "onlineDate"]) {
    if (!base[$as102] || $as102 === "categoryName" && base[$as102] === "\u9996\u9875" || $as102 === "remark" && base[$as102] === "\u5728\u7EBF\u89C2\u770B") base[$as102] = extra[$as102];
  }
  for (let $as103 of ["totalEpisode", "episodeCount"]) if (!base[$as103] || base[$as103] === "0") base[$as103] = extra[$as103];
  if (base.vip === void 0 && extra.vip !== void 0) base.vip = extra.vip;
  if (!base.tags || base.tags.length === 0) base.tags = extra.tags;
  if (!base.releaseStatus || base.releaseStatus === "unknown") base.releaseStatus = extra.releaseStatus;
  return base;
}
function finishMedia(media) {
  let $as104 = Object.assign({}, media);
  if ($as104.hlsKey) $as104.hlsKey = Array.from(host.base64Decode($as104.hlsKey));
  let $as105 = JSON.parse(JSON.stringify(host.finishMedia($as104)));
  for (let $as106 of ["hlsKey", "cencKey"]) {
    $as105[$as106] = $as105[$as106] && $as105[$as106].length > 0 ? host.base64Encode($as105[$as106]) : null;
  }
  return $as105;
}
module.exports = {
  validCategory() {
    return false;
  },
  categories() {
    return {
      items: null,
      incomplete: true
    };
  },
  catalogPage(page, category) {
    let $as107 = list(call(newClient(), "/drama/list", {
      page: String(page),
      page_size: "30"
    }));
    return {
      items: $as107.map(dramaFromRow).filter(drama => drama.id),
      hasMore: $as107.length >= 30
    };
  },
  detail(sourceId) {
    let $as108 = trim(sourceId).replace(/^rp_/, "");
    let $as109 = detailRow($as108),
      $as110 = first(text($as109, "name", "title", "t"), $as108);
    let $as111 = chaptersOf($as109, $as108);
    let $as112 = {
      id: host.dramaId($as108),
      source: host.source,
      title: $as110,
      name: $as110
    };
    try {
      let $as113 = dramaFromRow(detailRow(sourceId));
      if ($as113.id === $as112.id) {
        $as112 = $as113;
        if ($as112.title === "" || $as112.title === "\u77ED\u5267") $as112.title = $as112.name = $as110;
      }
    } catch ($as114) {}
    return {
      drama: $as112,
      chapters: $as111
    };
  },
  rankingPage(boardId, page) {
    let $as115 = {
      "huangdou-all": "all",
      "huangdou-mogai": "mogai",
      "huangdou-search": "search",
      "huangdou-favorite": "favorite",
      "huangdou-finish": "finish"
    };
    let $as116 = dataMap(call(newClient(), "/drama/rank", {
      tab: $as115[boardId] || "",
      page: String(page)
    }));
    if (!Array.isArray($as116.list)) throw new Error("\u9EC4\u8C46\u672A\u8FD4\u56DE\u6709\u6548\u699C\u5355");
    if ($as116.list.length > 20) throw new Error("\u9EC4\u8C46\u699C\u5355\u5206\u9875\u683C\u5F0F\u5DF2\u53D8\u5316");
    let $as117 = /* @__PURE__ */new Set();
    let $as118 = $as116.list.map((item, index) => {
      let $as119 = text(item, "id", "drama_id").replace(/^rp_/, "");
      if (!record(item) || !$as3.test($as119) || text(item, "name", "title", "t") === "" || $as117.has($as119)) throw new Error("\u9EC4\u8C46\u699C\u5355\u5305\u542B\u65E0\u6548\u6216\u91CD\u590D\u6761\u76EE");
      $as117.add($as119);
      let $as120 = dramaFromRow(item);
      return {
        rank: (page - 1) * 20 + index + 1,
        drama: $as120,
        metric: $as120.heat === "" ? "" : $as120.heat + "\u70ED\u5EA6"
      };
    });
    return {
      items: $as118,
      hasMore: $as116.list.length === 20
    };
  },
  resolveMedia(task) {
    let $as121 = task.chapter;
    let $as122 = {
      url: $as121.videoUrl,
      referer: first($as121.referer || "", $as0 + "/")
    };
    let $as123 = trim(task.dramaId).split(":");
    let $as124 = trim($as123[0]).toLowerCase();
    let $as125 = $as124 === host.source || ["tideember.cc", "xqjurgek.top"].includes($as124) || knownHost($as124);
    if ($as123.length >= 2 && $as125 && trim($as123.slice(1).join(":")) !== "") {
      let $as126 = trim($as123.slice(1).join(":"));
      let $as127 = integer(episodeString($as121, task.index), 0);
      if ($as127 < 1) throw new Error("\u9EC4\u8C46\u96C6\u6570\u65E0\u6548");
      let $as128 = newClient();
      let $as129 = dataMap(call($as128, "/drama/play", {
        id: $as126,
        seq: String($as127)
      }));
      let $as130 = text($as129, "m3u8", "url", "play_url", "playUrl");
      if (previewOnly($as129, $as130, $as128.site)) throw new Error("\u9EC4\u8C46\u4EC5\u63D0\u4F9B\u8BD5\u770B\uFF0C\u672A\u53D6\u5F97\u8BE5\u96C6\u6B63\u7247\uFF1B\u4E0D\u4F1A\u628A\u8BD5\u770B\u5185\u5BB9\u5F53\u4F5C\u5B8C\u6574\u5206\u96C6");
      if ($as130 === "") {
        $as130 = $as128.site + "/api/drama/hls/" + encodeURIComponent($as126).replace(/%2B/gi, "+").replace(/%3A/gi, ":").replace(/%40/gi, "@") + "/" + $as127 + "/play.m3u8?line=free";
        let $as134 = "";
        try {
          $as134 = host.fetchText({
            url: $as130,
            referer: $as128.site + "/home"
          }).body;
        } catch ($as135) {}
        if (!trim($as134).startsWith("#EXTM3U")) throw new Error("\u9EC4\u8C46\u672A\u63D0\u4F9B\u6709\u6548\u7684\u64AD\u653E\u5730\u5740\uFF0C\u5907\u7528\u64AD\u653E\u5217\u8868\u4E5F\u4E0D\u53EF\u7528");
      }
      $as130 = resolveUrl($as128.site, $as130);
      if (!httpUrl($as130)) throw new Error("\u9EC4\u8C46\u64AD\u653E\u5730\u5740\u4E0D\u662F HTTP/HTTPS URL");
      $as122 = {
        url: $as130,
        referer: $as128.site + "/home"
      };
      let $as131 = text($as129, "hls_key");
      if ($as131 !== "") {
        if (!/^[a-fA-F0-9]{32}$/.test($as131)) throw new Error("\u9EC4\u8C46\u8FD4\u56DE\u4E86\u65E0\u6548\u7684 HLS \u5BC6\u94A5");
        $as122.hlsKey = host.base64Encode(host.hexDecode($as131));
      }
      let $as132 = text($as129, "duration");
      let $as133 = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test($as132) ? Number($as132) : NaN;
      if ($as133 > 0) $as122.durationMs = Math.trunc($as133 * 1e3);
    }
    return finishMedia($as122);
  },
  coverAddress(drama, id) {
    let $as136 = dramaFromRow(detailRow(id));
    if ($as136.id !== drama.id) throw new Error("\u9EC4\u8C46\u8BE6\u60C5\u4E0E\u8BF7\u6C42\u5267\u96C6\u4E0D\u7B26");
    let $as137 = $as136.cover.startsWith("//") ? "https:" + $as136.cover : $as136.cover;
    return httpUrl($as137) ? $as137 : "";
  },
  coverReferer(address) {
    try {
      let $as138 = host.parseUrl(address);
      if (knownHost($as138.hostname)) return $as138.scheme + "://" + $as138.host + "/home";
    } catch ($as139) {}
    return (host.cacheGet("preferred-site") || host.preferredSite() || $as0) + "/home";
  },
  needsExtraMetadata(drama) {
    return !drama.heat || drama.vip === null || drama.vip === void 0;
  },
  extraMetadata(drama, id) {
    let $as140 = dramaFromRow(detailRow(id));
    if ($as140.heat === "" && !drama.heat) {
      let $as141 = list(call(newClient(), "/drama/list", {
        keywords: first($as140.title, drama.title),
        page: "1",
        page_size: "50"
      }));
      for (let $as142 of $as141) {
        if (text($as142, "id", "drama_id").replace(/^rp_/, "") === id) {
          $as140 = mergeMetadata(dramaFromRow($as142), $as140);
          break;
        }
      }
    }
    return $as140.id === drama.id ? $as140 : null;
  }
};
