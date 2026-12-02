let $as0 = "https://huangguoai.com";
let $as1 = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.6 Mobile/15E148 Safari/604.1";
let $as2 = "huangguoai.com";
let $as3 = 20;
let $as4 = "dx150-edge-v1";
let $as5 = "public";
let $as6 = "dynamic";
let $as7 = "playback";
let $as8 = 16384;
let $as9 = 600;
let $as10 = "\u9EC4\u679C\u64AD\u653E\u4F1A\u8BDD\u5DF2\u5931\u6548";
let $as11 = ["https://huoguo.skydeadpeng.online", "https://huangguoai.com", "https://thu.lbvrhyir.cc", "https://pku.xxbgwypx.cc", "https://ttvoij.ediayikma.cc", "https://thu.ediayikma.cc", "https://pku.ediayikma.cc", "https://fdu.ediayikma.cc", "https://thu.agdkczeyx.cc"];
let $as12 = ["lbvrhyir.cc", "xxbgwypx.cc", "ediayikma.cc", "agdkczeyx.cc"];
let $as13 = [{
  id: "ai-duanju",
  name: "AI \u77ED\u5267"
}, {
  id: "ai-manju",
  name: "AI \u6F2B\u5267"
}, {
  id: "ai-huanlian",
  name: "AI \u6362\u8138"
}, {
  id: "ai-mogai",
  name: "AI \u9B54\u6539"
}];
let $as14 = {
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
let $as15 = /^[a-zA-Z0-9_-]{1,100}$/;
let $as16 = /(?:\b(?:class|type|title|aria-label)\s*=|(?:data|ata)-search-input|hg-search(?:__|-))/i;
let $as17 = /(?:第\s*0*(\d+)\s*(?:集|话|期)|(?:更新至|共|全)\s*0*(\d+)\s*(?:集|话|期)|(?:episode|ep)\s*#?\s*0*(\d+))/i;
function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function byteLength(text) {
  return host.utf8Encode(text).length;
}
function firstNonEmpty(...values) {
  for (let $as18 of values) {
    if (typeof $as18 === "string" && $as18.trim() !== "") {
      return $as18.trim();
    }
  }
  return "";
}
function mapString(row, ...keys) {
  if (!isRecord(row)) {
    return "";
  }
  for (let $as19 of keys) {
    let $as20 = row[$as19];
    if (typeof $as20 === "string") {
      let $as21 = $as20.trim();
      if ($as21 !== "") {
        return $as21;
      }
    } else if (typeof $as20 === "boolean" || typeof $as20 === "number") {
      return String($as20);
    }
  }
  return "";
}
function mapStringSlice(row, ...keys) {
  let $as22 = [];
  let $as23 = text => {
    text = String(text).trim();
    if (text !== "" && !$as22.includes(text)) {
      $as22.push(text);
    }
  };
  if (!isRecord(row)) {
    return $as22;
  }
  for (let $as24 of keys) {
    let $as25 = row[$as24];
    if (typeof $as25 === "string") {
      for (let $as26 of $as25.split(/[,\/，、]/)) {
        $as23($as26);
      }
    } else if (Array.isArray($as25)) {
      for (let $as27 of $as25) {
        if (isRecord($as27)) {
          let $as28 = mapString($as27, "name", "title", "label", "tag");
          if ($as28 !== "") {
            $as23($as28);
          }
          continue;
        }
        $as23($as27 === null ? "<nil>" : typeof $as27 === "object" ? JSON.stringify($as27) : $as27);
      }
    }
  }
  return $as22;
}
function atoi(text) {
  return /^[+-]?\d+$/.test(text) ? parseInt(text, 10) : NaN;
}
function goJson(value) {
  return JSON.stringify(value).replace(/[<>&\u2028\u2029]/g, character => "\\u" + character.charCodeAt(0).toString(16).padStart(4, "0"));
}
function htmlUnescape(text) {
  let $as29 = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'",
    nbsp: "\xA0"
  };
  return text.replace(/&(#[xX][0-9a-fA-F]+|#[0-9]+|[a-zA-Z]+);/g, (entity, body) => {
    if (body[0] === "#") {
      let $as30 = body[1] === "x" || body[1] === "X" ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
      return $as30 > 0 && $as30 <= 1114111 ? String.fromCodePoint($as30) : entity;
    }
    return Reflect.apply(Object.prototype.hasOwnProperty, $as29, [body]) ? $as29[body] : entity;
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
  let $as31 = Number(text);
  return $as31 <= 0 ? "" : String($as31) + "\u6B21\u64AD\u653E";
}
function pad2(value) {
  return value < 10 ? "0" + value : String(value);
}
function normalizeDate(text) {
  let $as32 = String(text).trim().match(/\d{4}-\d{1,2}-\d{1,2}/g) || [];
  for (let $as33 of $as32) {
    let [$as34, $as35, $as36] = $as33.split("-").map(part => parseInt(part, 10));
    if ($as34 >= 2e3 && $as34 <= 2100 && $as35 >= 1 && $as35 <= 12 && $as36 >= 1 && $as36 <= 31) {
      return $as34 + "-" + pad2($as35) + "-" + pad2($as36);
    }
  }
  return "";
}
function validDate(date) {
  let [$as37, $as38, $as39] = date.split("-").map(part => parseInt(part, 10));
  let $as40 = new Date(Date.UTC($as37, $as38 - 1, $as39));
  return $as40.getUTCFullYear() === $as37 && $as40.getUTCMonth() === $as38 - 1 && $as40.getUTCDate() === $as39;
}
function releaseDate(value) {
  value = String(value || "").trim();
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(value)) {
    let $as42 = Date.parse(value.replace(/(\.\d{3})\d+/, "$1"));
    if (!isNaN($as42)) {
      let $as43 = new Date($as42 + 8 * 3600 * 1e3);
      value = $as43.getUTCFullYear() + "-" + pad2($as43.getUTCMonth() + 1) + "-" + pad2($as43.getUTCDate());
    }
  }
  let $as41 = normalizeDate(value);
  return $as41 !== "" && validDate($as41) ? $as41 : "";
}
function parseAddress(raw) {
  try {
    return host.parseUrl(raw);
  } catch ($as44) {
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
  let $as45 = parseAddress(ref);
  if (!$as45) {
    return ref;
  }
  let $as46 = $as45.href;
  if ($as45.scheme === "") {
    try {
      $as46 = host.resolveUrl(base, ref);
    } catch ($as47) {
      return ref;
    }
  }
  return $as46.replace(/^http:/, "https:");
}
function goUnquote(text) {
  if (text.includes("\n")) {
    return null;
  }
  let $as48 = {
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
  let $as49 = [];
  let $as50 = value => {
    for (let $as51 of host.utf8Encode(value)) {
      $as49.push($as51);
    }
  };
  for (let $as52 = 0; $as52 < text.length; $as52++) {
    let $as53 = text[$as52];
    if ($as53 === '"') {
      return null;
    }
    if ($as53 !== "\\") {
      $as50($as53);
      continue;
    }
    let $as54 = text[++$as52];
    if ($as54 === void 0) {
      return null;
    }
    if (Reflect.apply(Object.prototype.hasOwnProperty, $as48, [$as54])) {
      $as49.push($as48[$as54]);
    } else if ($as54 === "x") {
      let $as55 = text.slice($as52 + 1, $as52 + 3);
      if (!/^[0-9a-fA-F]{2}$/.test($as55)) {
        return null;
      }
      $as49.push(parseInt($as55, 16));
      $as52 += 2;
    } else if ($as54 === "u" || $as54 === "U") {
      let $as56 = $as54 === "u" ? 4 : 8;
      let $as57 = text.slice($as52 + 1, $as52 + 1 + $as56);
      let $as58 = /^[0-9a-fA-F]+$/.test($as57) && $as57.length === $as56 ? parseInt($as57, 16) : -1;
      if ($as58 < 0 || $as58 > 1114111 || $as58 >= 55296 && $as58 <= 57343) {
        return null;
      }
      $as50(String.fromCodePoint($as58));
      $as52 += $as56;
    } else if ($as54 >= "0" && $as54 <= "7") {
      let $as59 = text.slice($as52, $as52 + 3);
      if (!/^[0-7]{3}$/.test($as59) || parseInt($as59, 8) > 255) {
        return null;
      }
      $as49.push(parseInt($as59, 8));
      $as52 += 2;
    } else {
      return null;
    }
  }
  return host.utf8Decode($as49);
}
function normalizeMediaUrl(pageUrl, raw) {
  raw = htmlUnescape(String(raw || "")).trim().replace(/^[ \t\r\n"']+|[ \t\r\n"']+$/g, "");
  if (raw === "") {
    return "";
  }
  let $as60 = goUnquote(raw.replace(/"/g, '\\"'));
  if ($as60 !== null) {
    raw = $as60;
  }
  raw = raw.replace(/\\\//g, "/");
  let $as61 = resolveUrl(pageUrl, raw);
  let $as62 = $as61.toLowerCase();
  return $as62.includes(".m3u8") || $as62.includes(".mp4") ? $as61 : "";
}
function queryEscape(text) {
  return encodeURIComponent(text).replace(/[!'()*]/g, character => "%" + character.charCodeAt(0).toString(16).toUpperCase()).replace(/%20/g, "+");
}
function encodeQuery(params) {
  return Object.keys(params).sort().map(key => queryEscape(key) + "=" + queryEscape(String(params[key]))).join("&");
}
function base64UrlEncode(data) {
  return host.base64Encode(data).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function base64UrlDecode(text) {
  if (typeof text !== "string" || !/^[A-Za-z0-9_-]*$/.test(text) || text.length % 4 === 1) {
    return null;
  }
  try {
    return host.base64Decode(text.replace(/-/g, "+").replace(/_/g, "/"));
  } catch ($as63) {
    return null;
  }
}
function episodeIndex(text, fallback) {
  let $as64 = text.match($as17);
  if ($as64) {
    for (let $as65 of $as64.slice(1)) {
      if ($as65 !== void 0 && $as65 !== "") {
        let $as66 = parseInt($as65, 10);
        if ($as66 > 0) {
          return $as66;
        }
      }
    }
  }
  return fallback;
}
function chapterEpisode(chapter, fallback) {
  let $as67 = chapter.currentEpisode;
  if (Number.isInteger($as67) && $as67 > 0) {
    return $as67;
  }
  if (typeof $as67 === "string") {
    return episodeIndex($as67, fallback);
  }
  return episodeIndex(chapter.title || "", fallback);
}
function cleanId(text) {
  text = htmlUnescape(text).trim().replace(/^[ /\t\r\n"']+|[ /\t\r\n"']+$/g, "");
  let $as68 = text.search(/[?#]/);
  return $as68 < 0 ? text : text.slice(0, $as68);
}
function detailIdFrom(text) {
  let $as69 = parseAddress(htmlUnescape(text));
  let $as70 = ($as69 ? $as69.path : text).replace(/^\/+|\/+$/g, "").split("/");
  for (let $as71 = 0; $as71 + 1 < $as70.length; $as71++) {
    if ($as70[$as71] === "detail") {
      return cleanId($as70[$as71 + 1]);
    }
  }
  return "";
}
function titleNeedsRepair(title, sourceId) {
  title = title.trim();
  return title === "" || title === sourceId || title === "\u77ED\u5267" || title === "\u641C\u7D22" || $as16.test(title) || title.includes("\u641C\u7D22\u8BB0\u5F55") && title.includes("\u6682\u65E0\u641C\u7D22\u8BB0\u5F55");
}
function mapEpisodes(row) {
  for (let $as72 of ["episode_count", "episodeCount", "total_episodes", "totalEpisodes", "totalEpisode", "total_episode", "episodes", "total"]) {
    let $as73 = atoi(mapString(row, $as72));
    if ($as73 > 0) {
      return String($as73);
    }
  }
  return "";
}
function dramaFromMap(row, pageUrl, category) {
  let $as74 = firstNonEmpty(mapString(row, "id"), mapString(row, "videoId"), mapString(row, "video_id"), mapString(row, "vid"), mapString(row, "slug"));
  if ($as74 === "") {
    for (let $as87 of Object.values(row)) {
      if (typeof $as87 === "string") {
        let $as88 = detailIdFrom($as87);
        if ($as88 !== "") {
          $as74 = $as88;
          break;
        }
      }
    }
  }
  let $as75 = detailIdFrom($as74);
  if ($as75 !== "") {
    $as74 = $as75;
  }
  $as74 = cleanId($as74);
  if ($as74 === "") {
    return null;
  }
  let $as76 = firstNonEmpty(mapString(row, "title"), mapString(row, "name"), mapString(row, "videoTitle"), mapString(row, "video_title"), mapString(row, "videoName"), mapString(row, "video_name"));
  if (titleNeedsRepair($as76, $as74)) {
    return null;
  }
  let $as77 = resolveUrl(pageUrl, Reflect.apply(firstNonEmpty, void 0, Array.from(["cover", "coverUrl", "cover_url", "coverImage", "cover_image", "image", "imageUrl", "thumbnail", "poster", "posterUrl"].map(key => mapString(row, key)))));
  let $as78 = firstNonEmpty(mapString(row, "desc"), mapString(row, "description"), mapString(row, "intro"), mapString(row, "summary"));
  let $as79 = mapEpisodes(row);
  let $as80 = "";
  let $as81 = mapString(row, "is_finished").toLowerCase();
  if ($as81 === "true" || $as81 === "1") {
    $as80 = "finished";
  } else if ($as81 === "false" || $as81 === "0") {
    $as80 = "ongoing";
  }
  let $as82 = firstNonEmpty(mapString(row, "vod_remarks"), mapString(row, "remark"), mapString(row, "remarks"));
  if ($as82 === "" && $as79 !== "") {
    $as82 = $as80 === "finished" ? "\u5168" + $as79 + "\u96C6" : "\u66F4\u65B0\u81F3 " + $as79 + " \u96C6";
  }
  let $as83 = ["views", "view_count", "viewCount", "view_num", "viewNum", "views_text", "view_count_text", "play_count", "playCount", "play_num", "playNum", "play_count_text", "hits", "hit_count", "plays", "play"];
  let $as84 = ["onlineDate", "online_date", "online_time", "onlineTime", "publish_date", "publishDate", "publish_time", "publishTime", "release_date", "releaseDate"];
  let $as85 = {
    id: host.dramaId($as74),
    source: host.source,
    sourceId: $as74,
    title: $as76,
    name: $as76,
    desc: $as78,
    intro: $as78,
    cover: $as77,
    coverUrl: $as77,
    totalEpisode: $as79,
    episodeCount: $as79,
    categoryName: category,
    channelName: $as2,
    remark: $as82,
    score: firstNonEmpty(mapString(row, "score"), mapString(row, "rating")),
    views: normalizeViews(Reflect.apply(firstNonEmpty, void 0, Array.from($as83.map(key => mapString(row, key))))),
    onlineDate: releaseDate(Reflect.apply(firstNonEmpty, void 0, Array.from($as84.map(key => mapString(row, key))))),
    releaseStatus: $as80
  };
  let $as86 = mapStringSlice(row, "tags", "tag", "categories", "category");
  if ($as86.length > 0) {
    $as85.tags = $as86;
  }
  return $as85;
}
function parseCards(value, pageUrl, category) {
  let $as89 = /* @__PURE__ */new Set();
  let $as90 = [];
  let $as91 = node => {
    if (Array.isArray(node)) {
      for (let $as92 of node) {
        $as91($as92);
      }
    } else if (isRecord(node)) {
      let $as93 = dramaFromMap(node, pageUrl, category);
      if ($as93 !== null) {
        if (!$as89.has($as93.sourceId)) {
          $as89.add($as93.sourceId);
          $as90.push($as93);
        }
        return;
      }
      for (let $as94 of Object.values(node)) {
        $as91($as94);
      }
    }
  };
  $as91(value);
  return $as90;
}
function rehost(raw, mirror) {
  let $as95 = parseAddress(raw);
  let $as96 = parseAddress(mirror);
  if (!$as95 || !$as96 || $as96.host === "") {
    return "";
  }
  return $as96.scheme + "://" + $as96.host + raw.slice(($as95.scheme + "://" + $as95.host).length);
}
function generatedMirrors(seed, count) {
  let $as97 = [];
  let $as98 = /* @__PURE__ */new Set();
  for (let $as99 = 0; $as97.length < count && $as99 < count * 4; $as99++) {
    let $as100 = host.hexEncode(host.sha256(host.utf8Encode(seed + ":" + $as99)));
    let $as101 = $as100.slice(0, 6).replace(/^[0-9]+/, "");
    if ($as101.length < 4) {
      $as101 = $as100.slice(6, 12);
    }
    if ($as101.length > 6) {
      $as101 = $as101.slice(0, 6);
    }
    if ($as101.length < 3 || $as98.has($as101)) {
      continue;
    }
    $as98.add($as101);
    $as97.push("https://" + $as101 + "." + $as12[$as97.length % $as12.length]);
  }
  return $as97;
}
function urlCandidates(raw) {
  let $as102 = parseAddress(raw);
  if (!$as102 || $as102.hostname !== "huangguoai.com") {
    return [raw];
  }
  let $as103 = [];
  let $as104 = candidate => {
    if (candidate !== "" && !$as103.includes(candidate)) {
      $as103.push(candidate);
    }
  };
  $as11.forEach((mirror, index) => {
    if (index === 2) {
      for (let $as105 of generatedMirrors(raw, 8)) {
        $as104(rehost(raw, $as105));
      }
    }
    $as104(rehost(raw, mirror));
  });
  return $as103.length === 0 ? [raw] : $as103;
}
function apiReply(text) {
  let $as106;
  try {
    $as106 = JSON.parse(text);
  } catch ($as107) {
    throw new Error("\u9EC4\u679C\u63A5\u53E3\u8FD4\u56DE\u683C\u5F0F\u65E0\u6548\uFF1A" + $as107.message);
  }
  if ($as106 === null) {
    $as106 = {};
  }
  if (!isRecord($as106) || !($as106.status === void 0 || $as106.status === null || Number.isInteger($as106.status)) || !($as106.msg === void 0 || $as106.msg === null || typeof $as106.msg === "string")) {
    throw new Error("\u9EC4\u679C\u63A5\u53E3\u8FD4\u56DE\u683C\u5F0F\u65E0\u6548\uFF1A\u5B57\u6BB5\u7C7B\u578B\u4E0D\u7B26");
  }
  if ($as106.status !== 1) {
    throw new Error("\u9EC4\u679C\u63A5\u53E3\u8FD4\u56DE\u5931\u8D25\uFF1A" + firstNonEmpty($as106.msg || "", "\u672A\u77E5\u9519\u8BEF"));
  }
  return $as106.data === void 0 ? null : $as106.data;
}
function apiPublic(path) {
  let $as108 = $as0 + path;
  let $as109 = firstNonEmpty(host.preferredSite(), "").replace(/\/+$/, "");
  let $as110 = urlCandidates($as108);
  let $as111 = $as109 ? $as109 + path : $as110[0];
  try {
    let $as112 = host.fetchText({
      url: $as111,
      referer: $as0 + "/",
      headers: {
        Accept: "application/json, */*",
        "User-Agent": $as1
      },
      mirrors: $as110
    });
    return apiReply($as112.body);
  } catch ($as113) {
    return edgeCall($as5, "GET", path, "", "");
  }
}
function apiDynamic(path) {
  return edgeCall($as6, "GET", path, "", "");
}
function dataShapeError(message) {
  return new Error("\u9EC4\u679C\u63A5\u53E3\u6570\u636E\u683C\u5F0F\u5DF2\u53D8\u5316\uFF1A" + message);
}
function chapterOf(sourceId, episode, title) {
  let $as114 = "auto-1";
  let $as115 = $as0 + "/video/" + sourceId + "/";
  if (episode > 1) {
    $as114 = "ep-" + episode;
    $as115 += $as114 + "/";
  }
  return {
    id: host.chapterId(sourceId, $as114),
    source: host.source,
    title: firstNonEmpty(title, "\u7B2C" + episode + "\u96C6"),
    pageUrl: $as115,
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
  let $as116 = /* @__PURE__ */new Set();
  return chapters.filter((chapter, index) => {
    let $as117 = chapter.id || chapter.videoUrl || "idx_" + index;
    if ($as116.has($as117)) {
      return false;
    }
    $as116.add($as117);
    return true;
  });
}
function edgePost(base, scope, body) {
  return host.fetch({
    method: "POST",
    url: base + "/api/" + scope + "/request",
    body: goJson(body),
    headers: {
      "Content-Type": "application/json",
      "User-Agent": $as1,
      Origin: base,
      Referer: base + "/",
      "Accept-Language": "zh-CN,zh;q=0.9"
    },
    limit: 2 << 20,
    timeoutMs: 12e3,
    anyStatus: true
  });
}
function originOf(raw, fallback) {
  let $as118 = parseAddress(raw);
  if ($as118 && $as118.scheme && $as118.host) {
    return $as118.scheme + "://" + $as118.host;
  }
  return fallback;
}
function nowSeconds() {
  return Math.floor(Date.now() / 1e3);
}
function stringFields(value, keys) {
  return keys.every(key => value[key] === void 0 || value[key] === null || typeof value[key] === "string");
}
function integerFields(value, keys) {
  return keys.every(key => value[key] === void 0 || value[key] === null || Number.isInteger(value[key]));
}
function openEdgeSession(preferredBase, scope) {
  let $as119 = new Error("\u9EC4\u679C\u4F1A\u8BDD\u63E1\u624B\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
  let $as120 = host.ecdhP256KeyPair();
  let $as121 = "/api/" + scope + "/request";
  let $as122 = $as0 + $as121;
  let $as123 = urlCandidates($as122);
  let $as124 = preferredBase ? preferredBase + $as121 : $as123[0];
  let $as125 = host.fetchText({
    method: "POST",
    url: $as124,
    body: goJson({
      client_pub: base64UrlEncode($as120.publicKey),
      type: "hello",
      v: 1
    }),
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, */*",
      Origin: originOf($as124, $as0),
      "User-Agent": $as1,
      "Accept-Language": "zh-CN,zh;q=0.9"
    },
    referer: $as0 + "/",
    mirrors: $as123,
    limit: 2 << 20,
    timeoutMs: 12e3
  });
  let $as126 = originOf($as125.url || $as124, preferredBase || $as0);
  let $as127;
  try {
    $as127 = JSON.parse($as125.body);
  } catch ($as133) {
    throw $as119;
  }
  if ($as127 === null) {
    $as127 = {};
  }
  if (!isRecord($as127) || !stringFields($as127, ["type", "kid", "sid", "site", "server_pub", "salt"]) || !integerFields($as127, ["server_time", "expires_at"]) || $as127.type !== "hello" || !$as127.kid || !$as127.sid || !$as127.site || ($as127.expires_at || 0) <= ($as127.server_time || 0)) {
    throw $as119;
  }
  let $as128 = base64UrlDecode($as127.server_pub || "");
  let $as129 = base64UrlDecode($as127.salt || "");
  if ($as128 === null || $as129 === null || $as129.length !== 32) {
    throw $as119;
  }
  let $as130;
  try {
    $as130 = host.ecdhP256($as120.privateKey, $as128);
  } catch ($as134) {
    throw $as119;
  }
  let $as131 = [$as4, scope, $as127.site, $as127.kid, $as127.sid].join("\n");
  let $as132 = Math.min($as127.expires_at - ($as127.server_time || 0), $as9);
  return {
    base: $as126,
    scope,
    info: $as131,
    kid: $as127.kid,
    sid: $as127.sid,
    offset: ($as127.server_time || 0) - nowSeconds(),
    expires: Date.now() + $as132 * 1e3,
    sequence: 0,
    requestKey: host.hexEncode(host.hkdfSha256($as130, $as129, $as131 + "\nreq", 32)),
    responseKey: host.hexEncode(host.hkdfSha256($as130, $as129, $as131 + "\nres", 32))
  };
}
function sessionUsable(session, preferredBase, scope) {
  if (session === null || session.scope !== scope || session.sequence >= $as8 || Date.now() + 5e3 >= session.expires) {
    return false;
  }
  return !preferredBase || session.base === preferredBase;
}
function edgeExchange(session, method, path, body, contentType) {
  let $as135 = "edge-session:" + session.scope;
  session.sequence++;
  host.cacheSet($as135, JSON.stringify(session), 0);
  let $as136 = session.sequence;
  let $as137 = nowSeconds() + session.offset;
  let $as138 = new Uint8Array(12);
  $as138[8] = $as136 >>> 24 & 255;
  $as138[9] = $as136 >>> 16 & 255;
  $as138[10] = $as136 >>> 8 & 255;
  $as138[11] = $as136 & 255;
  let $as139 = direction => [session.info, direction, String($as136), String($as137)].join("\n");
  let $as140 = goJson({
    request: {
      body: host.base64Encode(body),
      content_type: contentType,
      method,
      path
    }
  });
  let $as141 = host.aesGcmSeal(host.hexDecode(session.requestKey), $as138, $as140, $as139("req"));
  let $as142 = edgePost(session.base, session.scope, {
    ciphertext: base64UrlEncode($as141),
    kid: session.kid,
    seq: $as136,
    sid: session.sid,
    ts: $as137,
    type: "call",
    v: 1
  });
  let $as143 = new Error($as10);
  $as143.session = true;
  let $as144;
  try {
    $as144 = JSON.parse($as142.body);
  } catch ($as149) {
    throw $as143;
  }
  if ($as144 === null) {
    $as144 = {};
  }
  if ($as142.status !== 200 || !isRecord($as144) || !stringFields($as144, ["type", "sid", "ciphertext"]) || !($as144.seq === void 0 || $as144.seq === null || Number.isInteger($as144.seq) && $as144.seq >= 0 && $as144.seq <= 4294967295) || $as144.type !== "result" || $as144.sid !== session.sid || $as144.seq !== $as136) {
    throw $as143;
  }
  let $as145 = base64UrlDecode($as144.ciphertext || "");
  if ($as145 === null) {
    throw $as143;
  }
  let $as146;
  try {
    $as146 = host.aesGcmOpen(host.hexDecode(session.responseKey), $as138, $as145, $as139("res"));
  } catch ($as150) {
    throw $as143;
  }
  let $as147;
  try {
    $as147 = JSON.parse(host.utf8Decode($as146));
  } catch ($as151) {
    throw new Error("\u9EC4\u679C\u63A5\u53E3\u8FD4\u56DE\u683C\u5F0F\u65E0\u6548\uFF1A" + $as151.message);
  }
  if ($as147 === null) {
    $as147 = {};
  }
  if (!isRecord($as147) || !integerFields($as147, ["status"]) || !stringFields($as147, ["body"])) {
    throw new Error("\u9EC4\u679C\u63A5\u53E3\u8FD4\u56DE\u683C\u5F0F\u65E0\u6548\uFF1A\u5B57\u6BB5\u7C7B\u578B\u4E0D\u7B26");
  }
  let $as148 = $as147.status || 0;
  if ($as148 < 200 || $as148 >= 300) {
    throw new Error("\u9EC4\u679C\u63A5\u53E3\u8FD4\u56DE\u5931\u8D25\uFF1AHTTP " + $as148);
  }
  return host.utf8Decode(host.base64Decode($as147.body || ""));
}
function edgeCall(scope, method, path, body, contentType) {
  let $as152 = firstNonEmpty(host.preferredSite(), "").replace(/\/+$/, "");
  let $as153 = "edge-session:" + scope;
  let $as154 = host.exclusive(() => {
    for (let $as155 = 0;; $as155++) {
      let $as156 = host.cacheGet($as153);
      let $as157 = $as156 === null ? null : JSON.parse($as156);
      if (!sessionUsable($as157, $as152, scope)) {
        $as157 = openEdgeSession($as152, scope);
        host.cacheSet($as153, JSON.stringify($as157), 0);
      }
      try {
        return edgeExchange($as157, method, path, body, contentType);
      } catch ($as158) {
        host.cacheSet($as153, null, 0);
        if (!$as158.session || $as155 > 0) {
          throw $as158;
        }
      }
    }
  });
  return apiReply($as154);
}
function playUrl(sourceId, episode) {
  if (!$as15.test(sourceId) || episode < 1) {
    throw new Error("\u9EC4\u679C\u96C6\u6570\u65E0\u6548");
  }
  let $as159 = edgeCall($as7, "POST", "/api/videos/" + encodeURIComponent(sourceId) + "/episodes/" + episode + "/playback", "{}", "application/json");
  let $as160 = isRecord($as159) ? $as159.streams : null;
  if ($as160 !== void 0 && $as160 !== null && (!isRecord($as160) || !stringFields($as160, ["main", "hevc"]))) {
    throw dataShapeError("\u64AD\u653E\u5730\u5740\u5B57\u6BB5\u7C7B\u578B\u4E0D\u7B26");
  }
  let $as161 = isRecord($as160) ? firstNonEmpty($as160.main || "", $as160.hevc || "") : "";
  return normalizeMediaUrl($as0 + "/", $as161);
}
function rankingMetric(row) {
  let $as162 = mapString(row, "metric_label");
  let $as163 = mapString(row, "metric_value");
  let $as164 = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test($as163) ? Number($as163) : NaN;
  if ($as162 === "" || isNaN($as164)) {
    return "";
  }
  if ($as164 >= 1e4) {
    return $as162 + " " + ($as164 / 1e4).toFixed(1) + "\u4E07";
  }
  return $as162 + " " + String($as164);
}
function parseRanking(rows, pageUrl) {
  let $as165 = new Error("\u9EC4\u679C\u672A\u8FD4\u56DE\u6709\u6548\u699C\u5355");
  if (!Array.isArray(rows) || rows.length === 0 || rows.length > 100) {
    throw $as165;
  }
  let $as166 = [];
  let $as167 = /* @__PURE__ */new Set();
  rows.forEach((row, index) => {
    if (!isRecord(row)) {
      throw $as165;
    }
    row.id = row.video_id === void 0 ? null : row.video_id;
    let $as168 = dramaFromMap(row, pageUrl, mapString(row, "cate_name"));
    if ($as168 === null || !$as15.test($as168.sourceId) || $as167.has($as168.sourceId)) {
      throw $as165;
    }
    $as167.add($as168.sourceId);
    let $as169 = atoi(mapString(row, "rank"));
    if (!($as169 >= 1)) {
      $as169 = index + 1;
    }
    let $as170 = {
      rank: $as169,
      drama: $as168
    };
    let $as171 = rankingMetric(row);
    if ($as171 !== "") {
      $as170.metric = $as171;
    }
    $as166.push($as170);
  });
  return {
    items: $as166,
    totalPages: 1
  };
}
module.exports = {
  validCategory(category) {
    return $as13.some(entry => entry.id === category);
  },
  categories() {
    return $as13.slice();
  },
  catalogPage(page, category) {
    let $as172 = $as13;
    if (category !== "") {
      let $as176 = $as13.find(entry => entry.id === category);
      if ($as176) {
        $as172 = [$as176];
      }
    }
    let $as173 = [];
    let $as174 = [];
    let $as175 = false;
    for (let $as177 of $as172) {
      let $as178 = [];
      try {
        let $as179 = apiPublic("/api/videos/category/" + encodeURIComponent($as177.id) + "?sort=hot&page=" + page + "&size=24");
        $as178 = parseCards($as179, $as0 + "/", $as177.name);
      } catch ($as180) {
        $as174.push($as177.name + ": " + $as180.message);
      }
      $as173 = $as173.concat($as178);
      $as175 = $as175 || $as178.length >= 24;
    }
    return {
      items: $as173,
      hasMore: $as175 || $as174.length > 0,
      warning: $as174.join("\n")
    };
  },
  search(page, query) {
    query = query.trim();
    if (query === "" || byteLength(query) > 256) {
      throw new Error("\u9EC4\u679C\u641C\u7D22\u5173\u952E\u8BCD\u65E0\u6548");
    }
    let $as181 = apiDynamic("/api/search?" + encodeQuery({
      q: query,
      page: String(page),
      size: String($as3)
    }));
    if ($as181 !== null && !isRecord($as181)) {
      throw dataShapeError("\u641C\u7D22\u7ED3\u679C\u7C7B\u578B\u4E0D\u7B26");
    }
    let $as182 = $as181 === null ? null : $as181.pagination;
    if ($as182 !== void 0 && $as182 !== null && (!isRecord($as182) || !integerFields($as182, ["pages"]))) {
      throw dataShapeError("\u5206\u9875\u5B57\u6BB5\u7C7B\u578B\u4E0D\u7B26");
    }
    let $as183 = isRecord($as182) ? $as182.pages || 0 : 0;
    let $as184 = parseCards($as181 === null ? null : $as181.items, $as0 + "/", "");
    return {
      items: $as184,
      hasMore: page < $as183
    };
  },
  detail(sourceId) {
    sourceId = sourceId.trim().replace(/^\/+|\/+$/g, "");
    if (sourceId.startsWith("detail/")) {
      sourceId = sourceId.slice("detail/".length);
    }
    if (!$as15.test(sourceId)) {
      throw new Error("\u65E0\u6548\u7684\u9EC4\u679C\u5267\u96C6 ID");
    }
    let $as185 = apiDynamic("/api/videos/" + encodeURIComponent(sourceId));
    if ($as185 !== null && !isRecord($as185)) {
      throw dataShapeError("\u8BE6\u60C5\u7C7B\u578B\u4E0D\u7B26");
    }
    let $as186 = $as185 === null ? null : dramaFromMap($as185, $as0 + "/", "");
    if ($as186 === null || $as186.sourceId !== sourceId) {
      throw new Error("\u9EC4\u679C\u8BE6\u60C5\u4E0E\u8BF7\u6C42\u5267\u96C6\u4E0D\u7B26");
    }
    let $as187 = Array.isArray($as185.episodes) ? $as185.episodes : [];
    let $as188 = [];
    for (let $as189 of $as187) {
      let $as190 = isRecord($as189) ? $as189 : null;
      let $as191 = atoi(mapString($as190, "ep_num"));
      if (!($as191 >= 1)) {
        continue;
      }
      $as188.push(chapterOf(sourceId, $as191, mapString($as190, "title")));
    }
    if ($as187.length === 0) {
      $as188.push(chapterOf(sourceId, 1, $as186.title.trim() !== "" ? $as186.title : "\u77ED\u5267"));
    }
    $as188 = uniqueChapters(sortChapters($as188));
    return {
      drama: $as186,
      chapters: $as188
    };
  },
  resolveMedia(task) {
    let $as192 = task.dramaId.trim();
    let $as193 = $as192.indexOf(":");
    let $as194 = $as193 < 0 ? "" : $as192.slice($as193 + 1).trim();
    if ($as193 < 0 || $as194 === "") {
      throw new Error("\u9EC4\u679C\u5267\u96C6\u4FE1\u606F\u65E0\u6548");
    }
    let $as195 = playUrl($as194, chapterEpisode(task.chapter, task.index));
    return host.finishMedia({
      url: $as195,
      referer: firstNonEmpty(task.chapter.referer || "", $as0 + "/")
    });
  },
  rankingPage(boardId, page) {
    let $as196 = $as14[boardId];
    if (!$as196) {
      throw new Error("\u672A\u77E5\u7684\u9EC4\u679C\u699C\u5355");
    }
    if (page !== 1) {
      throw new Error("\u8BE5\u699C\u5355\u53EA\u6709\u4E00\u9875");
    }
    let $as197 = apiPublic("/api/ranks/" + $as196.path);
    if ($as197 !== null && !isRecord($as197)) {
      throw dataShapeError("\u699C\u5355\u7C7B\u578B\u4E0D\u7B26");
    }
    let $as198 = $as197 === null || $as197.items === void 0 || $as197.items === null ? [] : $as197.items;
    if (!Array.isArray($as198)) {
      throw dataShapeError("\u699C\u5355\u7C7B\u578B\u4E0D\u7B26");
    }
    try {
      return parseRanking($as198, $as0 + "/");
    } catch ($as199) {
      throw new Error($as196.name + ": " + $as199.message);
    }
  }
};
