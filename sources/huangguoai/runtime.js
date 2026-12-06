let $as0 = "https://huangguoai.com";
let $as1 = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.6 Mobile/15E148 Safari/604.1";
let $as2 = "huangguoai.com";
let $as3 = 20;
let $as4 = ["https://huoguo.skydeadpeng.online", "https://huangguoai.com", "https://thu.lbvrhyir.cc", "https://pku.xxbgwypx.cc", "https://ttvoij.ediayikma.cc", "https://thu.ediayikma.cc", "https://pku.ediayikma.cc", "https://fdu.ediayikma.cc", "https://thu.agdkczeyx.cc"];
let $as5 = ["lbvrhyir.cc", "xxbgwypx.cc", "ediayikma.cc", "agdkczeyx.cc"];
let $as6 = "categories";
let $as7 = 10 * 60 * 1e3;
let $as8 = {
  "huangguo-hot": {
    name: "\u70ED\u64AD\u699C",
    path: "hot"
  },
  "huangguo-recommend": {
    name: "\u63A8\u8350\u699C",
    path: "recommend"
  },
  "huangguo-potential": {
    name: "\u6F5C\u529B\u699C",
    path: "potential"
  }
};
let $as9 = /^[a-zA-Z0-9_-]{1,100}$/;
let $as10 = /(?:\b(?:class|type|title|aria-label)\s*=|(?:data|ata)-search-input|hg-search(?:__|-))/i;
let $as11 = /(?:第\s*0*(\d+)\s*(?:集|话|期)|(?:更新至|共|全)\s*0*(\d+)\s*(?:集|话|期)|(?:episode|ep)\s*#?\s*0*(\d+))/i;
function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function byteLength(text) {
  return host.utf8Encode(text).length;
}
function firstNonEmpty(...values) {
  for (let $as12 of values) {
    if (typeof $as12 === "string" && $as12.trim() !== "") {
      return $as12.trim();
    }
  }
  return "";
}
function mapString(row, ...keys) {
  if (!isRecord(row)) {
    return "";
  }
  for (let $as13 of keys) {
    let $as14 = row[$as13];
    if (typeof $as14 === "string") {
      let $as15 = $as14.trim();
      if ($as15 !== "") {
        return $as15;
      }
    } else if (typeof $as14 === "boolean" || typeof $as14 === "number") {
      return String($as14);
    }
  }
  return "";
}
function mapStringSlice(row, ...keys) {
  let $as16 = [];
  let $as17 = text => {
    text = String(text).trim();
    if (text !== "" && !$as16.includes(text)) {
      $as16.push(text);
    }
  };
  if (!isRecord(row)) {
    return $as16;
  }
  for (let $as18 of keys) {
    let $as19 = row[$as18];
    if (typeof $as19 === "string") {
      for (let $as20 of $as19.split(/[,\/，、]/)) {
        $as17($as20);
      }
    } else if (Array.isArray($as19)) {
      for (let $as21 of $as19) {
        if (isRecord($as21)) {
          let $as22 = mapString($as21, "name", "title", "label", "tag");
          if ($as22 !== "") {
            $as17($as22);
          }
          continue;
        }
        $as17($as21 === null ? "<nil>" : typeof $as21 === "object" ? JSON.stringify($as21) : $as21);
      }
    }
  }
  return $as16;
}
function atoi(text) {
  return /^[+-]?\d+$/.test(text) ? parseInt(text, 10) : NaN;
}
function goJson(value) {
  return JSON.stringify(value).replace(/[<>&\u2028\u2029]/g, character => "\\u" + character.charCodeAt(0).toString(16).padStart(4, "0"));
}
function htmlUnescape(text) {
  let $as23 = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'",
    nbsp: "\xA0"
  };
  return text.replace(/&(#[xX][0-9a-fA-F]+|#[0-9]+|[a-zA-Z]+);/g, (entity, body) => {
    if (body[0] === "#") {
      let $as24 = body[1] === "x" || body[1] === "X" ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
      return $as24 > 0 && $as24 <= 1114111 ? String.fromCodePoint($as24) : entity;
    }
    return Reflect.apply(Object.prototype.hasOwnProperty, $as23, [body]) ? $as23[body] : entity;
  });
}
function normalizeViews(text) {
  text = text.trim();
  if (text === "") {
    return "";
  }
  if (text.includes("\u6B21\u64AD\u653E")) {
    return text;
  }
  if (/[w万]/.test(text.toLowerCase())) {
    return text + "\u6B21\u64AD\u653E";
  }
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(text)) {
    return text;
  }
  let $as25 = Number(text);
  return $as25 <= 0 ? "" : String($as25) + "\u6B21\u64AD\u653E";
}
function pad2(value) {
  return value < 10 ? "0" + value : String(value);
}
function normalizeDate(text) {
  let $as26 = String(text).trim().match(/\d{4}-\d{1,2}-\d{1,2}/g) || [];
  for (let $as27 of $as26) {
    let [$as28, $as29, $as30] = $as27.split("-").map(part => parseInt(part, 10));
    if ($as28 >= 2e3 && $as28 <= 2100 && $as29 >= 1 && $as29 <= 12 && $as30 >= 1 && $as30 <= 31) {
      return $as28 + "-" + pad2($as29) + "-" + pad2($as30);
    }
  }
  return "";
}
function validDate(date) {
  let [$as31, $as32, $as33] = date.split("-").map(part => parseInt(part, 10));
  let $as34 = new Date(Date.UTC($as31, $as32 - 1, $as33));
  return $as34.getUTCFullYear() === $as31 && $as34.getUTCMonth() === $as32 - 1 && $as34.getUTCDate() === $as33;
}
function releaseDate(value) {
  value = String(value || "").trim();
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(value)) {
    let $as36 = Date.parse(value.replace(/(\.\d{3})\d+/, "$1"));
    if (!isNaN($as36)) {
      let $as37 = new Date($as36 + 8 * 3600 * 1e3);
      value = $as37.getUTCFullYear() + "-" + pad2($as37.getUTCMonth() + 1) + "-" + pad2($as37.getUTCDate());
    }
  }
  let $as35 = normalizeDate(value);
  return $as35 !== "" && validDate($as35) ? $as35 : "";
}
function parseAddress(raw) {
  try {
    return host.parseUrl(raw);
  } catch ($as38) {
    return null;
  }
}
function resolveUrl(base, ref) {
  ref = htmlUnescape(String(ref || "")).trim();
  if (ref === "") {
    return "";
  }
  ref = ref.replace(/\\\//g, "/");
  if (ref.startsWith("//")) {
    return "https:" + ref;
  }
  let $as39 = parseAddress(ref);
  if (!$as39) {
    return ref;
  }
  let $as40 = $as39.href;
  if ($as39.scheme === "") {
    try {
      $as40 = host.resolveUrl(base, ref);
    } catch ($as41) {
      return ref;
    }
  }
  return $as40.replace(/^http:/, "https:");
}
function goUnquote(text) {
  if (text.includes("\n")) {
    return null;
  }
  let $as42 = {
    a: 7,
    b: 8,
    f: 12,
    n: 10,
    r: 13,
    t: 9,
    v: 11,
    "\\": 92,
    '"': 34
  };
  let $as43 = [];
  let $as44 = value => {
    for (let $as45 of host.utf8Encode(value)) {
      $as43.push($as45);
    }
  };
  for (let $as46 = 0; $as46 < text.length; $as46++) {
    let $as47 = text[$as46];
    if ($as47 === '"') {
      return null;
    }
    if ($as47 !== "\\") {
      $as44($as47);
      continue;
    }
    let $as48 = text[++$as46];
    if ($as48 === void 0) {
      return null;
    }
    if (Reflect.apply(Object.prototype.hasOwnProperty, $as42, [$as48])) {
      $as43.push($as42[$as48]);
    } else if ($as48 === "x") {
      let $as49 = text.slice($as46 + 1, $as46 + 3);
      if (!/^[0-9a-fA-F]{2}$/.test($as49)) {
        return null;
      }
      $as43.push(parseInt($as49, 16));
      $as46 += 2;
    } else if ($as48 === "u" || $as48 === "U") {
      let $as50 = $as48 === "u" ? 4 : 8;
      let $as51 = text.slice($as46 + 1, $as46 + 1 + $as50);
      let $as52 = /^[0-9a-fA-F]+$/.test($as51) && $as51.length === $as50 ? parseInt($as51, 16) : -1;
      if ($as52 < 0 || $as52 > 1114111 || $as52 >= 55296 && $as52 <= 57343) {
        return null;
      }
      $as44(String.fromCodePoint($as52));
      $as46 += $as50;
    } else if ($as48 >= "0" && $as48 <= "7") {
      let $as53 = text.slice($as46, $as46 + 3);
      if (!/^[0-7]{3}$/.test($as53) || parseInt($as53, 8) > 255) {
        return null;
      }
      $as43.push(parseInt($as53, 8));
      $as46 += 2;
    } else {
      return null;
    }
  }
  return host.utf8Decode($as43);
}
function normalizeMediaUrl(pageUrl, raw) {
  raw = htmlUnescape(String(raw || "")).trim().replace(/^[ \t\r\n"']+|[ \t\r\n"']+$/g, "");
  if (raw === "") {
    return "";
  }
  let $as54 = goUnquote(raw.replace(/"/g, '\\"'));
  if ($as54 !== null) {
    raw = $as54;
  }
  raw = raw.replace(/\\\//g, "/");
  let $as55 = resolveUrl(pageUrl, raw);
  let $as56 = $as55.toLowerCase();
  return $as56.includes(".m3u8") || $as56.includes(".mp4") ? $as55 : "";
}
function queryEscape(text) {
  return encodeURIComponent(text).replace(/[!'()*]/g, character => "%" + character.charCodeAt(0).toString(16).toUpperCase()).replace(/%20/g, "+");
}
function encodeQuery(params) {
  return Object.keys(params).sort().map(key => queryEscape(key) + "=" + queryEscape(String(params[key]))).join("&");
}
function episodeIndex(text, fallback) {
  let $as57 = text.match($as11);
  if ($as57) {
    for (let $as58 of $as57.slice(1)) {
      if ($as58 !== void 0 && $as58 !== "") {
        let $as59 = parseInt($as58, 10);
        if ($as59 > 0) {
          return $as59;
        }
      }
    }
  }
  return fallback;
}
function chapterEpisode(chapter, fallback) {
  let $as60 = chapter.currentEpisode;
  if (Number.isInteger($as60) && $as60 > 0) {
    return $as60;
  }
  if (typeof $as60 === "string") {
    return episodeIndex($as60, fallback);
  }
  return episodeIndex(chapter.title || "", fallback);
}
function cleanId(text) {
  text = htmlUnescape(text).trim().replace(/^[ /\t\r\n"']+|[ /\t\r\n"']+$/g, "");
  let $as61 = text.search(/[?#]/);
  return $as61 < 0 ? text : text.slice(0, $as61);
}
function detailIdFrom(text) {
  let $as62 = parseAddress(htmlUnescape(text));
  let $as63 = ($as62 ? $as62.path : text).replace(/^\/+|\/+$/g, "").split("/");
  for (let $as64 = 0; $as64 + 1 < $as63.length; $as64++) {
    if ($as63[$as64] === "detail") {
      return cleanId($as63[$as64 + 1]);
    }
  }
  return "";
}
function titleNeedsRepair(title, sourceId) {
  title = title.trim();
  return title === "" || title === sourceId || title === "\u77ED\u5267" || title === "\u641C\u7D22" || $as10.test(title) || title.includes("\u641C\u7D22\u8BB0\u5F55") && title.includes("\u6682\u65E0\u641C\u7D22\u8BB0\u5F55");
}
function mapEpisodes(row) {
  for (let $as65 of ["episode_count", "episodeCount", "total_episodes", "totalEpisodes", "totalEpisode", "total_episode", "episodes", "total"]) {
    let $as66 = atoi(mapString(row, $as65));
    if ($as66 > 0) {
      return String($as66);
    }
  }
  return "";
}
function dramaFromMap(row, pageUrl, category) {
  let $as67 = firstNonEmpty(mapString(row, "id"), mapString(row, "videoId"), mapString(row, "video_id"), mapString(row, "vid"), mapString(row, "slug"));
  if ($as67 === "") {
    for (let $as80 of Object.values(row)) {
      if (typeof $as80 === "string") {
        let $as81 = detailIdFrom($as80);
        if ($as81 !== "") {
          $as67 = $as81;
          break;
        }
      }
    }
  }
  let $as68 = detailIdFrom($as67);
  if ($as68 !== "") {
    $as67 = $as68;
  }
  $as67 = cleanId($as67);
  if ($as67 === "") {
    return null;
  }
  let $as69 = firstNonEmpty(mapString(row, "title"), mapString(row, "name"), mapString(row, "videoTitle"), mapString(row, "video_title"), mapString(row, "videoName"), mapString(row, "video_name"));
  if (titleNeedsRepair($as69, $as67)) {
    return null;
  }
  let $as70 = resolveUrl(pageUrl, Reflect.apply(firstNonEmpty, void 0, Array.from(["cover", "coverUrl", "cover_url", "coverImage", "cover_image", "image", "imageUrl", "thumbnail", "poster", "posterUrl"].map(key => mapString(row, key)))));
  let $as71 = firstNonEmpty(mapString(row, "desc"), mapString(row, "description"), mapString(row, "intro"), mapString(row, "summary"));
  let $as72 = mapEpisodes(row);
  let $as73 = "";
  let $as74 = mapString(row, "is_finished").toLowerCase();
  if ($as74 === "true" || $as74 === "1") {
    $as73 = "finished";
  } else if ($as74 === "false" || $as74 === "0") {
    $as73 = "ongoing";
  }
  let $as75 = firstNonEmpty(mapString(row, "vod_remarks"), mapString(row, "remark"), mapString(row, "remarks"));
  if ($as75 === "" && $as72 !== "") {
    $as75 = $as73 === "finished" ? "\u5168" + $as72 + "\u96C6" : "\u66F4\u65B0\u81F3 " + $as72 + " \u96C6";
  }
  let $as76 = ["views", "view_count", "viewCount", "view_num", "viewNum", "views_text", "view_count_text", "play_count", "playCount", "play_num", "playNum", "play_count_text", "hits", "hit_count", "plays", "play"];
  let $as77 = ["onlineDate", "online_date", "online_time", "onlineTime", "publish_date", "publishDate", "publish_time", "publishTime", "release_date", "releaseDate"];
  let $as78 = {
    id: host.dramaId($as67),
    source: host.source,
    sourceId: $as67,
    title: $as69,
    name: $as69,
    desc: $as71,
    intro: $as71,
    cover: $as70,
    coverUrl: $as70,
    totalEpisode: $as72,
    episodeCount: $as72,
    categoryName: category,
    channelName: $as2,
    remark: $as75,
    score: firstNonEmpty(mapString(row, "score"), mapString(row, "rating")),
    views: normalizeViews(Reflect.apply(firstNonEmpty, void 0, Array.from($as76.map(key => mapString(row, key))))),
    onlineDate: releaseDate(Reflect.apply(firstNonEmpty, void 0, Array.from($as77.map(key => mapString(row, key))))),
    releaseStatus: $as73
  };
  let $as79 = mapStringSlice(row, "tags", "tag", "categories", "category");
  if ($as79.length > 0) {
    $as78.tags = $as79;
  }
  return $as78;
}
function parseCards(value, pageUrl, category) {
  let $as82 = /* @__PURE__ */new Set();
  let $as83 = [];
  let $as84 = node => {
    if (Array.isArray(node)) {
      for (let $as85 of node) {
        $as84($as85);
      }
    } else if (isRecord(node)) {
      let $as86 = dramaFromMap(node, pageUrl, category);
      if ($as86 !== null) {
        if (!$as82.has($as86.sourceId)) {
          $as82.add($as86.sourceId);
          $as83.push($as86);
        }
        return;
      }
      for (let $as87 of Object.values(node)) {
        $as84($as87);
      }
    }
  };
  $as84(value);
  return $as83;
}
function rehost(raw, mirror) {
  let $as88 = parseAddress(raw);
  let $as89 = parseAddress(mirror);
  if (!$as88 || !$as89 || $as89.host === "") {
    return "";
  }
  return $as89.scheme + "://" + $as89.host + raw.slice(($as88.scheme + "://" + $as88.host).length);
}
function generatedMirrors(seed, count) {
  let $as90 = [];
  let $as91 = /* @__PURE__ */new Set();
  for (let $as92 = 0; $as90.length < count && $as92 < count * 4; $as92++) {
    let $as93 = host.hexEncode(host.sha256(host.utf8Encode(seed + ":" + $as92)));
    let $as94 = $as93.slice(0, 6).replace(/^[0-9]+/, "");
    if ($as94.length < 4) {
      $as94 = $as93.slice(6, 12);
    }
    if ($as94.length > 6) {
      $as94 = $as94.slice(0, 6);
    }
    if ($as94.length < 3 || $as91.has($as94)) {
      continue;
    }
    $as91.add($as94);
    $as90.push("https://" + $as94 + "." + $as5[$as90.length % $as5.length]);
  }
  return $as90;
}
function urlCandidates(raw) {
  let $as95 = parseAddress(raw);
  if (!$as95 || $as95.hostname !== "huangguoai.com") {
    return [raw];
  }
  let $as96 = [];
  let $as97 = candidate => {
    if (candidate !== "" && !$as96.includes(candidate)) {
      $as96.push(candidate);
    }
  };
  $as4.forEach(mirror => $as97(rehost(raw, mirror)));
  for (let $as98 of generatedMirrors(raw, 8)) {
    $as97(rehost(raw, $as98));
  }
  return $as96.length === 0 ? [raw] : $as96;
}
function apiReply(text) {
  let $as99;
  try {
    $as99 = JSON.parse(text);
  } catch ($as100) {
    throw new Error("\u9EC4\u679C\u63A5\u53E3\u8FD4\u56DE\u683C\u5F0F\u65E0\u6548\uFF1A" + $as100.message);
  }
  if ($as99 === null) {
    $as99 = {};
  }
  if (!isRecord($as99) || !($as99.status === void 0 || $as99.status === null || Number.isInteger($as99.status)) || !($as99.msg === void 0 || $as99.msg === null || typeof $as99.msg === "string")) {
    throw new Error("\u9EC4\u679C\u63A5\u53E3\u8FD4\u56DE\u683C\u5F0F\u65E0\u6548\uFF1A\u5B57\u6BB5\u7C7B\u578B\u4E0D\u7B26");
  }
  if ($as99.status !== 1) {
    throw new Error("\u9EC4\u679C\u63A5\u53E3\u8FD4\u56DE\u5931\u8D25\uFF1A" + firstNonEmpty($as99.msg || "", "\u672A\u77E5\u9519\u8BEF"));
  }
  return $as99.data === void 0 ? null : $as99.data;
}
function publicCall(method, path, body) {
  let $as101 = $as0 + path;
  let $as102 = {
    "User-Agent": $as1,
    Accept: "application/json, text/plain, */*",
    "X-HG-Public-JSON": "1",
    Referer: $as0 + "/"
  };
  if (body !== void 0) {
    $as102["Content-Type"] = "application/json";
  }
  let $as103 = null;
  for (let $as104 of urlCandidates($as101)) {
    let $as105 = {
      method,
      url: $as104,
      headers: $as102,
      limit: 8 << 20,
      timeoutMs: 15e3,
      followRedirects: true,
      anyStatus: true
    };
    if (body !== void 0) {
      $as105.body = goJson(body);
    }
    let $as106;
    try {
      $as106 = host.fetch($as105);
    } catch ($as107) {
      $as103 = $as107;
      continue;
    }
    if ($as106.status >= 200 && $as106.status < 300) {
      return apiReply($as106.body);
    }
    if ($as106.status === 410 || $as106.status === 404) {
      try {
        let $as108 = JSON.parse($as106.body);
        if (isRecord($as108) && $as108.status === 0) {
          throw new Error("\u9EC4\u679C\u63A5\u53E3\u8FD4\u56DE\u5931\u8D25\uFF1A" + firstNonEmpty($as108.msg || "", "HTTP " + $as106.status));
        }
      } catch ($as109) {
        if ($as109 && String($as109.message || "").startsWith("\u9EC4\u679C\u63A5\u53E3\u8FD4\u56DE\u5931\u8D25\uFF1A")) {
          throw $as109;
        }
      }
    }
    $as103 = new Error("\u9EC4\u679C\u63A5\u53E3\u8BF7\u6C42\u5931\u8D25\uFF1AHTTP " + $as106.status);
  }
  throw $as103 || new Error("\u9EC4\u679C\u63A5\u53E3\u8BF7\u6C42\u5931\u8D25");
}
function api(path) {
  return publicCall("GET", path);
}
function cachedCategories() {
  let $as110 = host.cacheGet($as6);
  if ($as110 === null) {
    return null;
  }
  try {
    let $as111 = JSON.parse($as110);
    return Array.isArray($as111) ? $as111 : null;
  } catch ($as112) {
    return null;
  }
}
function categoryList(force) {
  if (!force) {
    let $as117 = cachedCategories();
    if ($as117 !== null) {
      return $as117;
    }
  }
  let $as113;
  try {
    $as113 = api("/api/site/categories/video");
  } catch ($as118) {
    let $as119 = cachedCategories();
    if ($as119 !== null) {
      return $as119;
    }
    throw $as118;
  }
  if ($as113 !== null && !isRecord($as113)) {
    throw dataShapeError("\u5206\u7C7B\u7C7B\u578B\u4E0D\u7B26");
  }
  let $as114 = (isRecord($as113) && Array.isArray($as113.items) ? $as113.items : []).slice().sort((left, right) => {
    let $as120 = isRecord(left) && Number.isFinite(Number(left.sort)) ? Number(left.sort) : 0;
    let $as121 = isRecord(right) && Number.isFinite(Number(right.sort)) ? Number(right.sort) : 0;
    return $as121 - $as120;
  });
  let $as115 = [];
  let $as116 = /* @__PURE__ */new Set();
  for (let $as122 of $as114) {
    let $as123 = isRecord($as122) ? $as122 : {};
    let $as124 = mapString($as123, "route");
    let $as125 = mapString($as123, "name");
    if ($as124 === "" || $as125 === "" || !$as9.test($as124) || $as116.has($as124)) {
      continue;
    }
    $as116.add($as124);
    $as115.push({
      id: $as124,
      name: $as125
    });
  }
  if ($as115.length === 0) {
    throw new Error("\u9EC4\u679C\u6682\u672A\u8FD4\u56DE\u5206\u7C7B");
  }
  host.cacheSet($as6, JSON.stringify($as115), $as7);
  return $as115;
}
function dataShapeError(message) {
  return new Error("\u9EC4\u679C\u63A5\u53E3\u6570\u636E\u683C\u5F0F\u5DF2\u53D8\u5316\uFF1A" + message);
}
function chapterOf(sourceId, episode, title) {
  let $as126 = "auto-1";
  let $as127 = $as0 + "/video/" + sourceId + "/";
  if (episode > 1) {
    $as126 = "ep-" + episode;
    $as127 += $as126 + "/";
  }
  return {
    id: host.chapterId(sourceId, $as126),
    source: host.source,
    title: firstNonEmpty(title, "\u7B2C" + episode + "\u96C6"),
    pageUrl: $as127,
    currentEpisode: episode
  };
}
function sortChapters(chapters) {
  return chapters.map((chapter, position) => ({
    chapter,
    position
  })).sort((left, right) => left.chapter.currentEpisode - right.chapter.currentEpisode || (left.chapter.id < right.chapter.id ? -1 : left.chapter.id > right.chapter.id ? 1 : left.position - right.position)).map(entry => entry.chapter);
}
function uniqueChapters(chapters) {
  let $as128 = /* @__PURE__ */new Set();
  return chapters.filter((chapter, index) => {
    let $as129 = chapter.id || chapter.videoUrl || "idx_" + index;
    if ($as128.has($as129)) {
      return false;
    }
    $as128.add($as129);
    return true;
  });
}
function stringFields(value, keys) {
  return keys.every(key => value[key] === void 0 || value[key] === null || typeof value[key] === "string");
}
function integerFields(value, keys) {
  return keys.every(key => value[key] === void 0 || value[key] === null || Number.isInteger(value[key]));
}
function playUrl(sourceId, episode) {
  if (!$as9.test(sourceId) || episode < 1) {
    throw new Error("\u9EC4\u679C\u96C6\u6570\u65E0\u6548");
  }
  let $as130 = publicCall("POST", "/api/videos/" + encodeURIComponent(sourceId) + "/episodes/" + episode + "/playback", {});
  let $as131 = isRecord($as130) ? $as130.streams : null;
  if ($as131 !== void 0 && $as131 !== null && (!isRecord($as131) || !stringFields($as131, ["main", "hevc"]))) {
    throw dataShapeError("\u64AD\u653E\u5730\u5740\u5B57\u6BB5\u7C7B\u578B\u4E0D\u7B26");
  }
  let $as132 = isRecord($as131) ? firstNonEmpty($as131.main || "", $as131.hevc || "") : "";
  return normalizeMediaUrl($as0 + "/", $as132);
}
function rankingMetric(row) {
  let $as133 = mapString(row, "metric_label");
  let $as134 = mapString(row, "metric_value");
  let $as135 = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test($as134) ? Number($as134) : NaN;
  if ($as133 === "" || isNaN($as135)) {
    return "";
  }
  if ($as135 >= 1e4) {
    return $as133 + " " + ($as135 / 1e4).toFixed(1) + "\u4E07";
  }
  return $as133 + " " + String($as135);
}
function parseRanking(rows, pageUrl) {
  let $as136 = new Error("\u9EC4\u679C\u672A\u8FD4\u56DE\u6709\u6548\u699C\u5355");
  if (!Array.isArray(rows) || rows.length === 0 || rows.length > 100) {
    throw $as136;
  }
  let $as137 = [];
  let $as138 = /* @__PURE__ */new Set();
  rows.forEach((row, index) => {
    if (!isRecord(row)) {
      throw $as136;
    }
    row.id = row.video_id === void 0 ? null : row.video_id;
    let $as139 = dramaFromMap(row, pageUrl, mapString(row, "cate_name"));
    if ($as139 === null || !$as9.test($as139.sourceId) || $as138.has($as139.sourceId)) {
      throw $as136;
    }
    $as138.add($as139.sourceId);
    let $as140 = atoi(mapString(row, "rank"));
    if (!($as140 >= 1)) {
      $as140 = index + 1;
    }
    let $as141 = {
      rank: $as140,
      drama: $as139
    };
    let $as142 = rankingMetric(row);
    if ($as142 !== "") {
      $as141.metric = $as142;
    }
    $as137.push($as141);
  });
  return {
    items: $as137,
    totalPages: 1
  };
}
module.exports = {
  validCategory(category) {
    let $as143 = cachedCategories();
    if ($as143 !== null) {
      return $as143.some(entry => entry.id === category);
    }
    return $as9.test(category);
  },
  categories(force) {
    return categoryList(force === true);
  },
  catalogPage(page, category) {
    if (category === "") {
      let $as146 = api("/api/videos?" + encodeQuery({
        sort: "hot",
        page: String(page),
        size: "24"
      }));
      if ($as146 !== null && !isRecord($as146)) {
        throw dataShapeError("\u76EE\u5F55\u7C7B\u578B\u4E0D\u7B26");
      }
      let $as147 = $as146 === null ? null : $as146.pagination;
      if ($as147 !== void 0 && $as147 !== null && (!isRecord($as147) || !integerFields($as147, ["pages"]))) {
        throw dataShapeError("\u5206\u9875\u5B57\u6BB5\u7C7B\u578B\u4E0D\u7B26");
      }
      let $as148 = isRecord($as147) ? $as147.pages || 0 : 0;
      let $as149 = parseCards($as146 === null ? null : $as146.items, $as0 + "/", "");
      return {
        items: $as149,
        hasMore: $as148 > 0 ? page < $as148 : $as149.length >= 24
      };
    }
    let $as144 = categoryList(false).find(item => item.id === category);
    if (!$as144) {
      throw new Error("\u9EC4\u679C\u5206\u7C7B\u65E0\u6548");
    }
    let $as145 = [];
    try {
      let $as150 = api("/api/videos/category/" + encodeURIComponent($as144.id) + "?sort=hot&page=" + page + "&size=24");
      $as145 = parseCards($as150, $as0 + "/", $as144.name);
    } catch ($as151) {
      return {
        items: [],
        hasMore: false,
        warning: $as144.name + ": " + $as151.message
      };
    }
    return {
      items: $as145,
      hasMore: $as145.length >= 24
    };
  },
  search(page, query) {
    query = query.trim();
    if (query === "" || byteLength(query) > 256) {
      throw new Error("\u9EC4\u679C\u641C\u7D22\u5173\u952E\u8BCD\u65E0\u6548");
    }
    let $as152 = api("/api/search?" + encodeQuery({
      q: query,
      page: String(page),
      size: String($as3)
    }));
    if ($as152 !== null && !isRecord($as152)) {
      throw dataShapeError("\u641C\u7D22\u7ED3\u679C\u7C7B\u578B\u4E0D\u7B26");
    }
    let $as153 = $as152 === null ? null : $as152.pagination;
    if ($as153 !== void 0 && $as153 !== null && (!isRecord($as153) || !integerFields($as153, ["pages"]))) {
      throw dataShapeError("\u5206\u9875\u5B57\u6BB5\u7C7B\u578B\u4E0D\u7B26");
    }
    let $as154 = isRecord($as153) ? $as153.pages || 0 : 0;
    let $as155 = parseCards($as152 === null ? null : $as152.items, $as0 + "/", "");
    return {
      items: $as155,
      hasMore: page < $as154
    };
  },
  detail(sourceId) {
    sourceId = sourceId.trim().replace(/^\/+|\/+$/g, "");
    if (sourceId.startsWith("detail/")) {
      sourceId = sourceId.slice("detail/".length);
    }
    if (!$as9.test(sourceId)) {
      throw new Error("\u65E0\u6548\u7684\u9EC4\u679C\u5267\u96C6 ID");
    }
    let $as156 = api("/api/videos/" + encodeURIComponent(sourceId));
    if ($as156 !== null && !isRecord($as156)) {
      throw dataShapeError("\u8BE6\u60C5\u7C7B\u578B\u4E0D\u7B26");
    }
    let $as157 = $as156 === null ? null : dramaFromMap($as156, $as0 + "/", "");
    if ($as157 === null || $as157.sourceId !== sourceId) {
      throw new Error("\u9EC4\u679C\u8BE6\u60C5\u4E0E\u8BF7\u6C42\u5267\u96C6\u4E0D\u7B26");
    }
    let $as158 = Array.isArray($as156.episodes) ? $as156.episodes : [];
    let $as159 = [];
    for (let $as160 of $as158) {
      let $as161 = isRecord($as160) ? $as160 : null;
      let $as162 = atoi(mapString($as161, "ep_num"));
      if (!($as162 >= 1)) {
        continue;
      }
      $as159.push(chapterOf(sourceId, $as162, mapString($as161, "title")));
    }
    if ($as158.length === 0) {
      $as159.push(chapterOf(sourceId, 1, $as157.title.trim() !== "" ? $as157.title : "\u77ED\u5267"));
    }
    $as159 = uniqueChapters(sortChapters($as159));
    return {
      drama: $as157,
      chapters: $as159
    };
  },
  resolveMedia(task) {
    let $as163 = task.dramaId.trim();
    let $as164 = $as163.indexOf(":");
    let $as165 = $as164 < 0 ? "" : $as163.slice($as164 + 1).trim();
    if ($as164 < 0 || $as165 === "") {
      throw new Error("\u9EC4\u679C\u5267\u96C6\u4FE1\u606F\u65E0\u6548");
    }
    let $as166 = playUrl($as165, chapterEpisode(task.chapter, task.index));
    return host.finishMedia({
      url: $as166,
      referer: firstNonEmpty(task.chapter.referer || "", $as0 + "/")
    });
  },
  rankingPage(boardId, page) {
    let $as167 = $as8[boardId];
    if (!$as167) {
      throw new Error("\u672A\u77E5\u7684\u9EC4\u679C\u699C\u5355");
    }
    if (page !== 1) {
      throw new Error("\u8BE5\u699C\u5355\u53EA\u6709\u4E00\u9875");
    }
    let $as168 = api("/api/ranks/" + $as167.path);
    if ($as168 !== null && !isRecord($as168)) {
      throw dataShapeError("\u699C\u5355\u7C7B\u578B\u4E0D\u7B26");
    }
    let $as169 = $as168 === null || $as168.items === void 0 || $as168.items === null ? [] : $as168.items;
    if (!Array.isArray($as169)) {
      throw dataShapeError("\u699C\u5355\u7C7B\u578B\u4E0D\u7B26");
    }
    try {
      return parseRanking($as169, $as0 + "/");
    } catch ($as170) {
      throw new Error($as167.name + ": " + $as170.message);
    }
  }
};
