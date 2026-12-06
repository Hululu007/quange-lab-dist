let $as0 = "https://www.sorani.net";
let $as1 = "https://api.sorani.cc/sorani-cms/api";
let $as2 = "Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36";
let $as3 = "\u9752\u7A7A\u6B21\u5143";
let $as4 = "anime_jp_m3u8";
let $as5 = 24;
let $as6 = "session";
let $as7 = "login";
let $as8 = "register";
let $as9 = 5 * 60 * 1e3;
let $as10 = /^[A-Za-z0-9_-]{1,128}$/;
let $as11 = "\u9752\u7A7A\u9700\u8981\u767B\u5F55\u540E\u624D\u80FD\u64AD\u653E\uFF0C\u8BF7\u5728\u672C\u5267\u8BE6\u60C5\u9875\u70B9\u300C\u767B\u5F55\u9752\u7A7A\u300D";
let $as12 = "\u9752\u7A7A\u767B\u5F55\u5DF2\u5931\u6548\uFF0C\u8BF7\u5728\u672C\u5267\u8BE6\u60C5\u9875\u91CD\u65B0\u767B\u5F55";
let $as13 = [{
  id: "1",
  name: "TV\u756A\u5267"
}, {
  id: "2",
  name: "\u5267\u573A\u52A8\u753B"
}, {
  id: "5",
  name: "\u7279\u6444\u5267\u573A"
}, {
  id: "7",
  name: "\u56FD\u6F2B"
}];
function loginError(message) {
  let $as14 = new Error(message);
  $as14.loginRequired = true;
  return $as14;
}
function apiError(code, message) {
  let $as15 = new Error("\u9752\u7A7A\u6B21\u5143\u63A5\u53E3\u9519\u8BEF\uFF1A" + message);
  $as15.apiCode = code;
  $as15.apiMessage = message;
  return $as15;
}
function accountError(code, message) {
  let $as16 = new Error(message);
  $as16.sourceCode = code;
  return $as16;
}
function truncate(text2, limit) {
  let $as17 = text2.trim();
  let $as18 = Array.from($as17);
  return $as18.length <= limit ? $as17 : $as18.slice(0, limit).join("") + "...";
}
function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function text(value) {
  if (typeof value === "string") {
    return value.trim();
  }
  if (typeof value === "number") {
    return String(Math.trunc(value));
  }
  if (Array.isArray(value)) {
    for (let $as19 of value) {
      let $as20 = text($as19);
      if ($as20 !== "") {
        return $as20;
      }
    }
  } else if (isRecord(value)) {
    for (let $as21 of ["url", "src", "cover", "image", "pic"]) {
      let $as22 = text(value[$as21]);
      if ($as22 !== "") {
        return $as22;
      }
    }
  }
  return "";
}
function mapString(row, ...keys) {
  if (!isRecord(row)) {
    return "";
  }
  for (let $as23 of keys) {
    let $as24 = row[$as23];
    if (typeof $as24 === "string") {
      if ($as24.trim() !== "") {
        return $as24.trim();
      }
    } else if (typeof $as24 === "boolean" || typeof $as24 === "number") {
      return String($as24);
    }
  }
  return "";
}
function mapStringList(row, ...keys) {
  let $as25 = [];
  let $as26 = value => {
    value = value.trim();
    if (value !== "" && !$as25.includes(value)) {
      $as25.push(value);
    }
  };
  for (let $as27 of keys) {
    let $as28 = row[$as27];
    if (typeof $as28 === "string") {
      $as28.split(/[,/，、]/).forEach($as26);
    } else if (Array.isArray($as28)) {
      for (let $as29 of $as28) {
        if (isRecord($as29)) {
          $as26(mapString($as29, "name", "title", "label", "tag"));
        } else {
          $as26(String($as29));
        }
      }
    }
  }
  return $as25;
}
function wholeNumber(value) {
  let $as30 = text(value);
  return /^[+-]?\d+$/.test($as30) ? parseInt($as30, 10) : NaN;
}
function numericId(value) {
  let $as31 = String(value).trim();
  return $as31.length <= 64 && /^[+-]?\d+$/.test($as31) && parseInt($as31, 10) > 0;
}
function validCategory(category) {
  if (category === "") {
    return true;
  }
  return category.length <= 128 && !/[|/\\\x00\r\n]/.test(category) && $as13.some(entry => entry.id === category);
}
function httpUrl(raw) {
  let $as32;
  try {
    $as32 = host.parseUrl(raw);
  } catch ($as34) {
    return null;
  }
  let $as33 = $as32.scheme === "https" || $as32.scheme === "http";
  return $as33 && $as32.hostname !== "" && !$as32.userInfo ? $as32 : null;
}
function coverAddress(value) {
  if (Array.isArray(value)) {
    for (let $as37 of value) {
      let $as38 = coverAddress($as37);
      if ($as38 !== "") {
        return $as38;
      }
    }
    return "";
  }
  if (isRecord(value)) {
    for (let $as39 of ["url", "contentUrl", "thumbnailUrl"]) {
      let $as40 = coverAddress(value[$as39]);
      if ($as40 !== "") {
        return $as40;
      }
    }
    return "";
  }
  if (typeof value !== "string" || value.trim() === "") {
    return "";
  }
  let $as35 = value.trim();
  if ($as35.startsWith("//")) {
    $as35 = "https:" + $as35;
  } else if ($as35.startsWith("/")) {
    $as35 = $as0 + $as35;
  } else if (!/^[a-z][a-z0-9+.-]*:/i.test($as35)) {
    $as35 = $as0 + "/" + $as35;
  }
  let $as36 = httpUrl($as35);
  return $as36 ? $as36.href : "";
}
function firstValue(row, ...keys) {
  for (let $as41 of keys) {
    if ($as41 in row && text(row[$as41]) !== "") {
      return row[$as41];
    }
  }
  return null;
}
function leadingYear(value) {
  let $as42 = value.trim().slice(0, 4);
  if (!/^\d{4}$/.test($as42)) {
    return "";
  }
  let $as43 = parseInt($as42, 10);
  return $as43 >= 1900 && $as43 <= 2200 ? $as42 : "";
}
function queryString(values) {
  return Object.keys(values).sort().map(key => encodeURIComponent(key) + "=" + encodeURIComponent(values[key]).replace(/%20/g, "+")).join("&");
}
function call(method, route, query, body, bearer, limit) {
  let $as44 = $as1 + route;
  if (query && Object.keys(query).length > 0) {
    $as44 += "?" + queryString(query);
  }
  let $as45 = {
    "User-Agent": $as2,
    Accept: "application/json, text/plain, */*",
    "Accept-Language": "zh-CN,zh;q=0.9",
    Referer: $as0 + "/",
    Origin: $as0
  };
  let $as46 = {
    method,
    url: $as44,
    headers: $as45,
    limit: limit || 4 << 20,
    timeoutMs: 15e3,
    acceptStatus: [400, 401, 403, 409]
  };
  if (body !== null && body !== void 0) {
    $as46.body = JSON.stringify(body);
    $as45["Content-Type"] = "application/json";
  }
  if (bearer) {
    $as45.Authorization = "Bearer " + bearer;
  }
  let $as47 = host.fetch($as46);
  let $as48;
  try {
    $as48 = JSON.parse($as47.body);
  } catch ($as49) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u8FD4\u56DE\u7684\u6570\u636E\u683C\u5F0F\u65E0\u6548");
  }
  if (isRecord($as48)) {
    let $as50 = text($as48.code);
    if ($as50 !== "" && $as50 !== "200") {
      throw apiError($as50, truncate(mapString($as48, "message", "msg") || "\u4E0A\u6E38\u8FD4\u56DE\u9519\u8BEF\u7801 " + $as50, 120));
    }
    if ($as47.status >= 400) {
      let $as51 = String($as47.status);
      throw apiError($as51, truncate(mapString($as48, "message", "msg") || "\u4E0A\u6E38\u8FD4\u56DE\u9519\u8BEF\u7801 " + $as51, 120));
    }
  } else if ($as47.status >= 400) {
    let $as52 = String($as47.status);
    throw apiError($as52, "\u4E0A\u6E38\u8FD4\u56DE\u9519\u8BEF\u7801 " + $as52);
  }
  return $as48;
}
function payloadOf(value) {
  return isRecord(value) && "data" in value ? value.data : value;
}
function recordList(payload) {
  if (Array.isArray(payload)) {
    return payload;
  }
  if (isRecord(payload)) {
    for (let $as53 of ["records", "list", "items", "rows"]) {
      if (Array.isArray(payload[$as53])) {
        return payload[$as53];
      }
    }
  }
  return null;
}
function dramaFromRow(row) {
  if (!isRecord(row)) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u8FD4\u56DE\u7684\u5267\u96C6\u4FE1\u606F\u4E0D\u5B8C\u6574");
  }
  let $as54 = mapString(row, "id", "videoId");
  let $as55 = mapString(row, "title", "name", "videoTitle");
  if (!numericId($as54) || $as55 === "") {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u8FD4\u56DE\u7684\u5267\u96C6\u4FE1\u606F\u4E0D\u5B8C\u6574");
  }
  let $as56 = truncate(mapString(row, "summary", "description", "intro", "desc"), 12e3);
  let $as57 = coverAddress(firstValue(row, "cover", "coverLarge", "coverSmall", "coverThumb", "backgroundImage"));
  let $as58 = 0;
  for (let $as64 of ["episodeCount", "totalEpisode", "episodes", "total"]) {
    let $as65 = wholeNumber(row[$as64]);
    if ($as65 > $as58 && $as65 <= 1e5) {
      $as58 = $as65;
    }
  }
  let $as59 = mapString(row, "categoryName", "category");
  let $as60 = [];
  let $as61 = value => {
    value = value.trim();
    if (value !== "" && !$as60.includes(value) && Array.from(value).length <= 48 && $as60.length < 16) {
      $as60.push(value);
    }
  };
  mapStringList(row, "tags", "tagList", "categoryTags").forEach($as61);
  $as61(truncate(mapString(row, "alias"), 48));
  $as61(truncate(mapString(row, "area"), 48));
  let $as62 = leadingYear(mapString(row, "year", "publishDate"));
  if ($as62 !== "") {
    $as61($as62 + "\u5E74");
  }
  let $as63 = mapString(row, "actors", "actor");
  if ($as63 !== "") {
    $as61("\u58F0\u4F18 " + truncate($as63, 32));
  }
  return {
    id: host.dramaId($as54),
    source: host.source,
    sourceId: $as54,
    title: truncate($as55, 256),
    name: truncate($as55, 256),
    desc: $as56,
    intro: $as56,
    cover: $as57,
    coverUrl: $as57,
    totalEpisode: $as58,
    episodeCount: $as58,
    category: $as59 || "\u756A\u5267",
    channelName: $as3,
    tags: $as60,
    score: mapString(row, "bangumiRating", "score")
  };
}
function page(pageNumber, category, query) {
  if (pageNumber < 1 || pageNumber > 1e5) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u76EE\u5F55\u9875\u7801\u65E0\u6548");
  }
  if (!validCategory(category)) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u5185\u5BB9\u5206\u7C7B\u65E0\u6548");
  }
  if (query.length > 256) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u641C\u7D22\u5173\u952E\u8BCD\u8FC7\u957F");
  }
  let $as66 = {
    page: String(pageNumber),
    size: String($as5)
  };
  let $as67 = "/video";
  if (query !== "") {
    $as67 = "/video/search";
    $as66.keyword = query;
  } else if (category !== "") {
    $as66.categoryId = category;
  }
  let $as68 = payloadOf(call("GET", $as67, $as66, null, "", 4 << 20));
  let $as69 = recordList($as68);
  if (!$as69 || $as69.length > 500) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u76EE\u5F55\u6570\u636E\u683C\u5F0F\u65E0\u6548");
  }
  let $as70 = $as69.length >= $as5;
  if (isRecord($as68)) {
    let $as72 = wholeNumber($as68.total);
    if ($as72 >= 0 && $as72 <= 1e8) {
      $as70 = pageNumber * $as5 < $as72;
    }
  }
  if ($as70 && $as69.length === 0) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u672A\u8FD4\u56DE\u5E94\u6709\u7684\u76EE\u5F55\u9875\uFF0C\u8BF7\u91CD\u8BD5");
  }
  let $as71 = $as69.map(dramaFromRow);
  if (new Set($as71.map(drama => drama.id)).size !== $as71.length) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u76EE\u5F55\u5305\u542B\u91CD\u590D\u5267\u96C6\uFF0C\u8BF7\u91CD\u8BD5");
  }
  return {
    items: $as71,
    hasMore: $as70
  };
}
function base64UrlText(encoded) {
  let $as73 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  let $as74 = 0;
  let $as75 = 0;
  let $as76 = "";
  for (let $as77 of encoded) {
    let $as78 = $as73.indexOf($as77);
    if ($as78 < 0) {
      throw new Error("invalid base64url");
    }
    $as74 = $as74 << 6 | $as78;
    $as75 += 6;
    if ($as75 >= 8) {
      $as75 -= 8;
      $as76 += "%" + ($as74 >> $as75 & 255).toString(16).padStart(2, "0");
    }
  }
  return decodeURIComponent($as76);
}
function tokenExpiryMs(token) {
  let $as79 = String(token || "").split(".");
  if (token.length > 4096 || $as79.length !== 3 || $as79[2] === "") {
    return 0;
  }
  try {
    let $as80 = JSON.parse(base64UrlText($as79[1]));
    return typeof $as80.exp === "number" && $as80.exp > 0 ? $as80.exp * 1e3 : 0;
  } catch ($as81) {
    return 0;
  }
}
function loadSession() {
  let $as82 = {
    version: 1,
    accessToken: "",
    refreshToken: "",
    name: ""
  };
  let $as83 = host.loadState($as6);
  if ($as83 === "" || $as83.length > 32 * 1024) {
    return $as82;
  }
  let $as84;
  try {
    $as84 = JSON.parse($as83);
  } catch ($as86) {
    return $as82;
  }
  let $as85 = isRecord($as84) && $as84.version === 1 && tokenExpiryMs($as84.accessToken) > 0 && Date.now() < tokenExpiryMs($as84.refreshToken);
  return $as85 ? $as84 : $as82;
}
function saveSession(session) {
  host.saveState($as6, session.refreshToken ? JSON.stringify(session) : "");
}
function sessionFromLogin(value, name) {
  let $as87 = payloadOf(value);
  let $as88 = mapString($as87, "token");
  let $as89 = mapString($as87, "refreshToken");
  if (tokenExpiryMs($as88) === 0 || tokenExpiryMs($as89) === 0) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u672A\u8FD4\u56DE\u6709\u6548\u7684\u767B\u5F55\u51ED\u8BC1");
  }
  if (isRecord($as87.user)) {
    name = mapString($as87.user, "displayName", "username") || name;
  }
  return {
    version: 1,
    accessToken: $as88,
    refreshToken: $as89,
    name: truncate(name, 64)
  };
}
function refresh(session) {
  let $as90;
  try {
    $as90 = call("POST", "/auth/refresh", null, {}, session.refreshToken, 256 << 10);
  } catch ($as92) {
    if ($as92.apiCode === "401" || $as92.apiCode === "403") {
      saveSession({
        refreshToken: ""
      });
      throw loginError($as12);
    }
    throw $as92;
  }
  let $as91 = sessionFromLogin($as90, session.name);
  saveSession($as91);
  return $as91.accessToken;
}
function accessToken() {
  return host.exclusive(() => {
    let $as93 = loadSession();
    if ($as93.refreshToken === "") {
      return "";
    }
    return tokenExpiryMs($as93.accessToken) - Date.now() > $as9 ? $as93.accessToken : refresh($as93);
  });
}
function renew(rejected) {
  return host.exclusive(() => {
    let $as94 = loadSession();
    if ($as94.refreshToken === "") {
      throw loginError($as12);
    }
    return $as94.accessToken !== rejected ? $as94.accessToken : refresh($as94);
  });
}
function accountStatus() {
  let $as95 = host.exclusive(loadSession);
  return {
    loggedIn: $as95.refreshToken !== "",
    name: $as95.name,
    captcha: "slider",
    guest: true,
    registerUrl: $as0 + "/"
  };
}
function captcha(scene) {
  let $as96 = scene === $as8 ? $as8 : $as7;
  let $as97 = payloadOf(call("POST", "/auth/behavior-captcha/generate", {
    scene: $as96
  }, {}, "", 2 << 20));
  let $as98 = mapString($as97, "type");
  if ($as98 !== "SLIDER") {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u8FD4\u56DE\u4E86\u6682\u4E0D\u652F\u6301\u7684\u9A8C\u8BC1\u65B9\u5F0F\uFF08" + truncate($as98, 32) + "\uFF09\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
  }
  let $as99 = key => {
    let $as102 = wholeNumber($as97[key]);
    return $as102 > 0 && $as102 <= 4e3 ? $as102 : 0;
  };
  let $as100 = {
    id: mapString($as97, "id"),
    backgroundImage: mapString($as97, "backgroundImage"),
    templateImage: mapString($as97, "templateImage"),
    backgroundWidth: $as99("backgroundImageWidth"),
    backgroundHeight: $as99("backgroundImageHeight"),
    templateWidth: $as99("templateImageWidth"),
    templateHeight: $as99("templateImageHeight")
  };
  let $as101 = $as10.test($as100.id) && $as100.backgroundImage.startsWith("data:image/") && $as100.templateImage.startsWith("data:image/") && $as100.backgroundWidth > 0 && $as100.backgroundHeight > 0 && $as100.templateWidth > 0 && $as100.templateHeight > 0;
  if (!$as101) {
    throw new Error("\u9752\u7A7A\u6B21\u5143\u9A8C\u8BC1\u7801\u6570\u636E\u65E0\u6548\uFF0C\u8BF7\u91CD\u8BD5");
  }
  return $as100;
}
function validTrack(track) {
  let $as103 = value => Number.isInteger(value) && value > 0 && value <= 4e3;
  if (!isRecord(track) || !Array.isArray(track.trackList)) {
    return false;
  }
  let $as104 = $as103(track.bgImageWidth) && $as103(track.bgImageHeight) && $as103(track.templateImageWidth) && $as103(track.templateImageHeight);
  if (!$as104 || !(track.startTime > 0) || !(track.stopTime >= track.startTime) || track.trackList.length < 2 || track.trackList.length > 5e3) {
    return false;
  }
  return track.trackList.every(point => isRecord(point) && ["down", "move", "up"].includes(point.type) && point.t >= 0);
}
function verifiedCaptcha(input, scene) {
  if (!$as10.test(String(input.captchaId || "")) || !validTrack(input.track)) {
    throw accountError("ACCOUNT_CAPTCHA", "\u5B89\u5168\u9A8C\u8BC1\u6570\u636E\u65E0\u6548\uFF0C\u8BF7\u91CD\u65B0\u62D6\u52A8\u6ED1\u5757");
  }
  let $as105 = scene === "register" ? "register" : captchaScene;
  let $as106;
  try {
    $as106 = call("POST", "/auth/behavior-captcha/verify", {
      scene
    }, {
      id: input.captchaId,
      data: input.track
    }, "", 64 << 10);
  } catch ($as108) {
    if ($as108.apiCode) {
      throw accountError("ACCOUNT_CAPTCHA", "\u5B89\u5168\u9A8C\u8BC1\u672A\u901A\u8FC7\uFF0C\u8BF7\u91CD\u65B0\u62D6\u52A8\u6ED1\u5757");
    }
    throw $as108;
  }
  let $as107 = mapString(payloadOf($as106), "token");
  if ($as107 === "" || $as107.length > 4096) {
    throw accountError("ACCOUNT_CAPTCHA", "\u5B89\u5168\u9A8C\u8BC1\u672A\u901A\u8FC7\uFF0C\u8BF7\u91CD\u65B0\u62D6\u52A8\u6ED1\u5757");
  }
  return $as107;
}
function login(input) {
  let $as109 = String(input.identifier || "").trim();
  let $as110 = String(input.password || "");
  if ($as109 === "" || $as109.length > 128) {
    throw accountError("ACCOUNT_INPUT", "\u8BF7\u8F93\u5165\u9752\u7A7A\u6B21\u5143\u7528\u6237\u540D\u6216\u90AE\u7BB1");
  }
  if ($as110 === "" || $as110.length > 128) {
    throw accountError("ACCOUNT_INPUT", "\u8BF7\u8F93\u5165\u9752\u7A7A\u6B21\u5143\u5BC6\u7801");
  }
  let $as111 = verifyCaptcha(input, captchaScene);
  let $as112;
  try {
    $as112 = call("POST", "/auth/login", null, {
      identifier: $as109,
      password: $as110,
      captchaToken: $as111
    }, "", 256 << 10);
  } catch ($as113) {
    if ($as113.apiCode === "401" || $as113.apiCode === "403") {
      throw accountError("ACCOUNT_DENIED", "\u8D26\u53F7\u6216\u5BC6\u7801\u4E0D\u6B63\u786E\uFF0C\u8BF7\u6838\u5BF9\u540E\u91CD\u8BD5");
    }
    let $as114 = String($as113.apiMessage || "");
    if (/验证码|验证/.test($as114)) {
      throw accountError("ACCOUNT_CAPTCHA", "\u5B89\u5168\u9A8C\u8BC1\u672A\u901A\u8FC7\uFF0C\u8BF7\u91CD\u65B0\u62D6\u52A8\u6ED1\u5757");
    }
    if (/邮箱|email/.test($as114.toLowerCase())) {
      throw accountError("ACCOUNT_EMAIL_VERIFY", "\u8BE5\u8D26\u53F7\u9700\u8981\u90AE\u7BB1\u9A8C\u8BC1\uFF0C\u8BF7\u524D\u5F80\u9752\u7A7A\u5B98\u7F51\u5B8C\u6210");
    }
    throw accountError("ACCOUNT_FAILED", "\u767B\u5F55\u672A\u5B8C\u6210\uFF0C\u8BF7\u6838\u5BF9\u8D26\u53F7\u5BC6\u7801\u4E0E\u5B89\u5168\u9A8C\u8BC1\u540E\u91CD\u8BD5");
  }
  return $as111;
}
function login(input) {
  let $as115 = String(input.identifier || "").trim();
  let $as116 = String(input.password || "");
  if ($as115 === "" || $as115.length > 128) {
    throw accountError("ACCOUNT_INPUT", "\u8BF7\u8F93\u5165\u9752\u7A7A\u6B21\u5143\u7528\u6237\u540D\u6216\u90AE\u7BB1");
  }
  if ($as116 === "" || $as116.length > 128) {
    throw accountError("ACCOUNT_INPUT", "\u8BF7\u8F93\u5165\u9752\u7A7A\u6B21\u5143\u5BC6\u7801");
  }
  let $as117 = verifiedCaptcha(input, $as7);
  let $as118 = call("POST", "/auth/login", null, {
    identifier: $as115,
    password: $as116,
    captchaToken: $as117
  }, "", 256 << 10);
  let $as119 = sessionFromLogin($as118, $as115);
  host.exclusive(() => saveSession($as119));
  return {
    loggedIn: true,
    name: $as119.name
  };
}
function register(input) {
  let $as120 = String(input.identifier || input.username || "").trim();
  let $as121 = String(input.password || "");
  let $as122 = String(input.confirmPassword || "");
  if (!/^[A-Za-z0-9_.-]{3,50}$/.test($as120)) {
    throw accountError("ACCOUNT_USERNAME", "\u6E38\u5BA2\u8D26\u53F7\u6807\u8BC6\u9700\u4E3A 3\u201350 \u4F4D\u5B57\u6BCD\u3001\u6570\u5B57\u6216 _.-");
  }
  if ($as121.length < 6 || $as121.length > 100 || !/[A-Za-z]/.test($as121) || !/\d/.test($as121)) {
    throw accountError("ACCOUNT_PASSWORD", "\u5BC6\u7801\u9700\u81F3\u5C11 6 \u4F4D\uFF0C\u4E14\u5305\u542B\u5B57\u6BCD\u548C\u6570\u5B57");
  }
  if ($as122 !== "" && $as122 !== $as121) {
    throw accountError("ACCOUNT_PASSWORD", "\u4E24\u6B21\u8F93\u5165\u7684\u5BC6\u7801\u4E0D\u4E00\u81F4");
  }
  let $as123 = verifiedCaptcha(input, $as8);
  let $as124;
  try {
    $as124 = call("POST", "/auth/register", null, {
      username: $as120,
      email: $as120 + "@qq.com",
      password: $as121,
      confirmPassword: $as121,
      captchaToken: $as123
    }, "", 256 << 10);
  } catch ($as126) {
    let $as127 = String($as126.apiMessage || "");
    if (/已存在|已注册|重复|exist|registered/i.test($as127)) throw accountError("ACCOUNT_EXISTS", "\u8BE5\u8D26\u53F7\u5DF2\u6CE8\u518C\uFF0C\u8BF7\u76F4\u63A5\u767B\u5F55");
    if (/邮箱|email/.test($as127.toLowerCase())) throw accountError("ACCOUNT_EMAIL", "\u90AE\u7BB1\u672A\u88AB\u63A5\u53D7\uFF0C\u8BF7\u66F4\u6362\u6807\u8BC6\u540E\u91CD\u8BD5");
    if (/用户名|昵称|username|nickname/i.test($as127.toLowerCase())) throw accountError("ACCOUNT_USERNAME", "\u6807\u8BC6\u672A\u88AB\u63A5\u53D7\uFF0C\u8BF7\u66F4\u6362\u540E\u91CD\u8BD5");
    if (/验证码|验证/.test($as127)) throw accountError("ACCOUNT_CAPTCHA", "\u5B89\u5168\u9A8C\u8BC1\u672A\u901A\u8FC7\uFF0C\u8BF7\u91CD\u65B0\u62D6\u52A8\u6ED1\u5757");
    throw accountError("ACCOUNT_FAILED", "\u6CE8\u518C\u672A\u5B8C\u6210\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u6216\u524D\u5F80\u9752\u7A7A\u5B98\u7F51\u6CE8\u518C");
  }
  let $as125 = payloadOf($as124);
  if (isRecord($as125) && tokenExpiryMs(mapString($as125, "token")) > 0 && tokenExpiryMs(mapString($as125, "refreshToken")) > 0) {
    let $as128 = sessionFromLogin($as124, $as120);
    host.exclusive(() => saveSession($as128));
    return {
      registered: true,
      loggedIn: true,
      name: $as128.name
    };
  }
  return {
    registered: true,
    loggedIn: false,
    name: $as120
  };
}
function logout() {
  let $as129 = host.exclusive(() => {
    let $as130 = loadSession();
    saveSession({
      refreshToken: ""
    });
    return $as130.accessToken;
  });
  if ($as129 !== "") {
    try {
      call("POST", "/auth/logout", null, {}, $as129, 64 << 10);
    } catch ($as131) {
      host.log("\u9000\u51FA\u767B\u5F55\u8BF7\u6C42\u5931\u8D25\uFF1A" + $as131.message);
    }
  }
  return {
    loggedIn: false,
    name: ""
  };
}
function play(episodeId, token) {
  let $as132 = "/video/episode/" + encodeURIComponent(episodeId) + "/play";
  let $as133 = payloadOf(call("GET", $as132, {
    lineCode: $as4
  }, null, token, 64 << 10));
  return isRecord($as133) ? $as133 : {};
}
function loginRejected(row) {
  return row.canPlay === false && mapString(row, "message").includes("\u767B\u5F55");
}
module.exports = {
  validCategory,
  categories() {
    return $as13;
  },
  catalogPage(pageNumber, category) {
    return page(pageNumber, category, "");
  },
  search(pageNumber, query) {
    return page(pageNumber, "", query);
  },
  detail(sourceId) {
    if (!numericId(sourceId)) {
      throw new Error("\u9752\u7A7A\u6B21\u5143\u5267\u96C6 ID \u65E0\u6548");
    }
    let $as134 = payloadOf(call("GET", "/video/" + encodeURIComponent(sourceId), null, null, "", 8 << 20));
    if (!isRecord($as134)) {
      throw new Error("\u9752\u7A7A\u6B21\u5143\u8BE6\u60C5\u6570\u636E\u683C\u5F0F\u65E0\u6548");
    }
    let $as135 = dramaFromRow($as134);
    if ($as135.sourceId !== sourceId) {
      throw new Error("\u9752\u7A7A\u6B21\u5143\u8BE6\u60C5\u4E0E\u8BF7\u6C42\u5267\u96C6\u4E0D\u7B26");
    }
    if (!Array.isArray($as134.episodes) || $as134.episodes.length > 1e4) {
      throw new Error("\u9752\u7A7A\u6B21\u5143\u5206\u96C6\u76EE\u5F55\u683C\u5F0F\u65E0\u6548");
    }
    let $as136 = [];
    let $as137 = /* @__PURE__ */new Set();
    let $as138 = /* @__PURE__ */new Set();
    $as134.episodes.forEach((episode, index) => {
      if (!isRecord(episode) || episode.enabled === false) {
        return;
      }
      let $as139 = mapString(episode, "episodeId", "id");
      if (!numericId($as139) || $as137.has($as139)) {
        throw new Error("\u9752\u7A7A\u6B21\u5143\u5206\u96C6\u76EE\u5F55\u5305\u542B\u65E0\u6548\u6216\u91CD\u590D\u5206\u96C6");
      }
      let $as140 = wholeNumber(episode.episodeOrder);
      let $as141 = $as140 > 0 && $as140 <= 1e5 ? $as140 : index + 1;
      if ($as138.has($as141)) {
        throw new Error("\u9752\u7A7A\u6B21\u5143\u5206\u96C6\u7F16\u53F7\u91CD\u590D\uFF0C\u8BF7\u5237\u65B0\u76EE\u5F55");
      }
      $as137.add($as139);
      $as138.add($as141);
      let $as142 = mapString(episode, "episodeLabel", "title", "displayTitle") || "\u7B2C " + $as141 + " \u96C6";
      $as136.push({
        id: host.chapterId(sourceId, $as139),
        source: host.source,
        title: truncate($as142, 128),
        currentEpisode: $as141,
        videoUrl: "sorani-play://" + encodeURIComponent($as139),
        referer: $as0 + "/"
      });
    });
    $as136.sort((left, right) => left.currentEpisode - right.currentEpisode);
    return {
      drama: $as135,
      chapters: $as136
    };
  },
  resolveMedia(task) {
    let $as143 = host.source + ":";
    let $as144 = task.dramaId.startsWith($as143) ? task.dramaId.slice($as143.length).trim() : "";
    let $as145 = host.chapterId($as144, "");
    if (!numericId($as144) || !task.chapter.id.startsWith($as145)) {
      throw new Error("\u9752\u7A7A\u6B21\u5143\u64AD\u653E\u5206\u96C6\u4FE1\u606F\u65E0\u6548\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5");
    }
    let $as146 = task.chapter.id.slice($as145.length);
    if (!numericId($as146)) {
      throw new Error("\u9752\u7A7A\u6B21\u5143\u5206\u96C6 ID \u65E0\u6548");
    }
    let $as147 = accessToken();
    let $as148 = play($as146, $as147);
    if ($as147 !== "" && loginRejected($as148)) {
      $as147 = renew($as147);
      $as148 = play($as146, $as147);
    }
    if ($as148.canPlay === false) {
      if (loginRejected($as148)) {
        throw loginError($as147 === "" ? $as11 : $as12);
      }
      let $as155 = mapString($as148, "message");
      throw new Error($as155 !== "" ? "\u9752\u7A7A\u6B21\u5143\uFF1A" + truncate($as155, 120) : "\u9752\u7A7A\u6B21\u5143\u8BE5\u5206\u96C6\u6682\u4E0D\u53EF\u64AD\u653E");
    }
    let $as149 = $as148.hls;
    let $as150 = mapString($as148, "playUrl", "url");
    let $as151 = false;
    if ($as150 === "" && typeof $as149 === "string" && $as149.trim() !== "") {
      $as150 = $as149.trim();
      $as151 = true;
    }
    if ($as150 === "") {
      let $as156 = mapString($as148, "advertisingIncompleteMessage");
      throw new Error($as156 !== "" ? "\u9752\u7A7A\u6B21\u5143\uFF1A" + truncate($as156, 120) : "\u9752\u7A7A\u6B21\u5143\u8BE5\u5206\u96C6\u6682\u65E0\u53EF\u7528\u64AD\u653E\u5730\u5740\uFF08\u7EBF\u8DEF " + $as4 + "\uFF09");
    }
    let $as152 = httpUrl($as150);
    if (!$as152) {
      throw new Error("\u9752\u7A7A\u6B21\u5143\u64AD\u653E\u5730\u5740\u65E0\u6548");
    }
    let $as153 = {
      url: $as150,
      referer: $as0 + "/"
    };
    let $as154 = $as149 === true || $as151 || /\.(m3u8|hls)$/i.test($as152.path);
    if ($as154) {
      let $as157;
      try {
        $as157 = host.fetchPlaylist({
          url: $as153.url,
          referer: $as153.referer
        });
      } catch ($as158) {
        throw new Error("\u83B7\u53D6\u9752\u7A7A\u6B21\u5143\u64AD\u653E\u5217\u8868\u5931\u8D25\uFF1A" + $as158.message);
      }
      if (!$as157.playlist.replace(/^﻿/, "").trim().startsWith("#EXTM3U")) {
        throw new Error("\u9752\u7A7A\u6B21\u5143\u672A\u8FD4\u56DE\u6709\u6548 M3U8\uFF0C\u94FE\u63A5\u53EF\u80FD\u5DF2\u5931\u6548");
      }
      $as153.playlist = $as157.playlist;
      $as153.url = $as157.url;
      $as153.durationMs = $as157.durationMs;
    }
    return $as153;
  },
  account(command, input) {
    switch (command) {
      case "":
        return accountStatus();
      case "captcha":
        return captcha(isRecord(input) && input.scene === $as8 ? $as8 : $as7);
      case "register":
        return register(isRecord(input) ? input : {});
      case "login":
        return login(isRecord(input) ? input : {});
      case "register":
        return register(isRecord(input) ? input : {});
      case "logout":
        return logout();
    }
    throw new Error("\u4E0D\u652F\u6301\u7684\u5E94\u7528\u64CD\u4F5C");
  }
};
