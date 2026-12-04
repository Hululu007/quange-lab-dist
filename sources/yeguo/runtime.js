let $as0 = "https://attract.ztjhlfwt.cc";
let $as1 = "https://ygdj15.com";
let $as2 = ["https://attract.ozfhbaep.cc", "https://as.ozfhbaep.cc", "https://anyway.ozfhbaep.cc", "https://attract.vgbyziuz.cc", "https://as.vgbyziuz.cc", "https://analyze.buxefaex.cc"];
let $as3 = ["yeguo", "ygdj7.com", "www.ygdj7.com", "ygdj15.com", "www.ygdj15.com", "attract.ozfhbaep.cc", "analyze.buxefaex.cc", "attract.vgbyziuz.cc", "delta.ygrwdsgt.cc", "yeguodj.com", "www.yeguodj.com"];
let $as4 = [".ozfhbaep.cc", ".buxefaex.cc", ".fzchosdi.cc", ".lwblvxvy.cc", ".vgbyziuz.cc", ".ztjhlfwt.cc", ".ocdjlxow.cc", ".ubqrbeyu.cc"];
let $as5 = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.6 Mobile/15E148 Safari/604.1";
let $as6 = ["theme", "setting", "background", "time", "recommend"];
let $as7 = 60 * 60 * 1e3;
let $as8 = "\u91CE\u679C";
let $as9 = "\u91CE\u679C\u63A5\u53E3\u54CD\u5E94\u6821\u9A8C\u6216\u89E3\u7801\u5931\u8D25";
let $as10 = /^[1-9][0-9]{0,17}$/;
let $as11 = /import\s*\{([^{};]+)\}\s*from\s*["'`]([^"'`]+)["'`]/g;
let $as12 = /baseURL:([a-zA-Z_$][a-zA-Z0-9_$]*)\([a-zA-Z_$]?[a-zA-Z0-9_$]*\)/g;
let $as13 = /\b(version|mode|padding|key|iv|sign_key)\s*:\s*(?:[a-zA-Z_$][a-zA-Z0-9_$]*\(\s*)?["'`]([^"'`\\\r\n]{1,512})["'`]/g;
let $as14 = /Base64\.decode\(["']([A-Za-z0-9+/=]{128,})["']\)/g;
let $as15 = /\+\s*["']\.([a-z0-9-]+(?:\.[a-z0-9-]+)+)["']/gi;
let $as16 = /\bwords\s*=\s*["']([^"']+)["']\s*\.split\(["'],["']\)/;
let $as17 = /https?:\/\/[a-z0-9-]+(?:\.[a-z0-9-]+)+\/?/g;
let $as18 = /^[a-z0-9][a-z0-9-]{0,62}$/;
function truncate(text, limit) {
  let $as19 = text.trim();
  let $as20 = Array.from($as19);
  return $as20.length <= limit ? $as19 : $as20.slice(0, limit).join("") + "...";
}
function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function byteLength(text) {
  return host.utf8Encode(text).length;
}
function firstNonEmpty(...values) {
  for (let $as21 of values) {
    if (typeof $as21 === "string" && $as21.trim() !== "") {
      return $as21.trim();
    }
  }
  return "";
}
function mapString(row, ...keys) {
  if (!isRecord(row)) {
    return "";
  }
  for (let $as22 of keys) {
    let $as23 = row[$as22];
    if (typeof $as23 === "string") {
      let $as24 = $as23.trim();
      if ($as24 !== "") {
        return $as24;
      }
    } else if (typeof $as23 === "boolean" || typeof $as23 === "number") {
      return String($as23);
    }
  }
  return "";
}
function nativeText(value) {
  if (typeof value === "string") {
    return value.trim();
  }
  if (typeof value === "number") {
    return String(value);
  }
  if (Array.isArray(value)) {
    for (let $as25 of value) {
      let $as26 = nativeText($as25);
      if ($as26 !== "") {
        return $as26;
      }
    }
  } else if (isRecord(value)) {
    for (let $as27 of ["url", "src", "cover", "image", "pic"]) {
      let $as28 = nativeText(value[$as27]);
      if ($as28 !== "") {
        return $as28;
      }
    }
  }
  return "";
}
function webInteger(value, maximum) {
  let $as29 = nativeText(value);
  let $as30 = /^[+-]?\d+$/.test($as29);
  let $as31 = $as30 ? parseInt($as29, 10) : 0;
  return {
    value: $as31,
    valid: $as30 && $as31 >= 0 && $as31 <= maximum
  };
}
function firstPresent(values, ...keys) {
  for (let $as32 of keys) {
    let $as33 = values[$as32];
    if ($as33 !== void 0 && $as33 !== null && nativeText($as33) !== "") {
      return $as33;
    }
  }
  return null;
}
function flagOf(value) {
  if (typeof value === "boolean") {
    return {
      value,
      known: true
    };
  }
  let $as34 = nativeText(value);
  if ($as34 === "0" || $as34 === "false") {
    return {
      value: false,
      known: true
    };
  }
  if ($as34 === "1" || $as34 === "true") {
    return {
      value: true,
      known: true
    };
  }
  return {
    value: false,
    known: false
  };
}
function htmlUnescape(text) {
  let $as35 = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'",
    nbsp: "\xA0"
  };
  return text.replace(/&(#[xX][0-9a-fA-F]+|#[0-9]+|[a-zA-Z]+);/g, (entity, body) => {
    if (body[0] === "#") {
      let $as36 = body[1] === "x" || body[1] === "X" ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
      return $as36 > 0 && $as36 <= 1114111 ? String.fromCodePoint($as36) : entity;
    }
    return Reflect.apply(Object.prototype.hasOwnProperty, $as35, [body]) ? $as35[body] : entity;
  });
}
function cleanText(text) {
  text = text.replace(/<script\b[\s\S]*?<\/script>/gi, " ").replace(/<style\b[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ");
  return htmlUnescape(text).replace(/[\t\n\f\r ]+/g, " ").trim();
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
  let $as37 = Number(text);
  return $as37 <= 0 ? "" : String($as37) + "\u6B21\u64AD\u653E";
}
function pad2(value) {
  return value < 10 ? "0" + value : String(value);
}
function normalizeDate(text) {
  let $as38 = String(text).trim().match(/\d{4}-\d{1,2}-\d{1,2}/g) || [];
  for (let $as39 of $as38) {
    let [$as40, $as41, $as42] = $as39.split("-").map(part => parseInt(part, 10));
    if ($as40 >= 2e3 && $as40 <= 2100 && $as41 >= 1 && $as41 <= 12 && $as42 >= 1 && $as42 <= 31) {
      return $as40 + "-" + pad2($as41) + "-" + pad2($as42);
    }
  }
  return "";
}
function validDate(date) {
  let [$as43, $as44, $as45] = date.split("-").map(part => parseInt(part, 10));
  let $as46 = new Date(Date.UTC($as43, $as44 - 1, $as45));
  return $as46.getUTCFullYear() === $as43 && $as46.getUTCMonth() === $as44 - 1 && $as46.getUTCDate() === $as45;
}
function releaseDate(value) {
  value = String(value || "").trim();
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(value)) {
    let $as48 = Date.parse(value.replace(/(\.\d{3})\d+/, "$1"));
    if (!isNaN($as48)) {
      let $as49 = new Date($as48 + 8 * 3600 * 1e3);
      value = $as49.getUTCFullYear() + "-" + pad2($as49.getUTCMonth() + 1) + "-" + pad2($as49.getUTCDate());
    }
  }
  let $as47 = normalizeDate(value);
  return $as47 !== "" && validDate($as47) ? $as47 : "";
}
function parseAddress(raw) {
  try {
    return host.parseUrl(raw);
  } catch ($as50) {
    return null;
  }
}
function httpAddress(raw) {
  let $as51 = parseAddress(String(raw).trim());
  return $as51 !== null && ($as51.scheme === "http" || $as51.scheme === "https") && $as51.hostname !== "" && !$as51.userInfo;
}
function origin(parsed) {
  let $as52 = parsed.scheme.toLowerCase();
  let $as53 = parsed.host.toLowerCase();
  if ($as52 === "https" && parsed.port === "443" || $as52 === "http" && parsed.port === "80") {
    $as53 = $as53.slice(0, $as53.length - parsed.port.length - 1);
  }
  return $as52 + "://" + $as53;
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
  let $as54 = parseAddress(ref);
  if (!$as54) {
    return ref;
  }
  let $as55 = $as54.href;
  if ($as54.scheme === "") {
    try {
      $as55 = host.resolveUrl(base, ref);
    } catch ($as56) {
      return ref;
    }
  }
  return $as55.replace(/^http:/, "https:");
}
function coverAddress(value, pageUrl) {
  if (Array.isArray(value)) {
    for (let $as57 of value) {
      let $as58 = coverAddress($as57, pageUrl);
      if ($as58 !== "") {
        return $as58;
      }
    }
  } else if (isRecord(value)) {
    for (let $as59 of ["url", "contentUrl", "thumbnailUrl"]) {
      let $as60 = coverAddress(value[$as59], pageUrl);
      if ($as60 !== "") {
        return $as60;
      }
    }
  } else if (typeof value === "string" && value.trim() !== "") {
    let $as61;
    try {
      $as61 = host.resolveUrl(pageUrl, value.trim());
    } catch ($as62) {
      return "";
    }
    if (httpAddress($as61)) {
      return $as61;
    }
  }
  return "";
}
function queryEscape(text) {
  return encodeURIComponent(text).replace(/[!'()*]/g, character => "%" + character.charCodeAt(0).toString(16).toUpperCase()).replace(/%20/g, "+");
}
function encodeQuery(params) {
  return Object.keys(params).sort().map(key => queryEscape(key) + "=" + queryEscape(String(params[key]))).join("&");
}
function quoteMeta(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function allMatches(pattern, text, limit) {
  let $as63 = [];
  pattern.lastIndex = 0;
  let $as64;
  while ($as63.length < limit && ($as64 = pattern.exec(text)) !== null) {
    $as63.push($as64);
    if ($as64[0] === "") {
      pattern.lastIndex++;
    }
  }
  return $as63;
}
function joinedError(message, cause) {
  return new Error(cause ? message + "\n" + cause.message : message);
}
function htmlNodes(root, match) {
  let $as65 = [];
  let $as66 = [root];
  while ($as66.length > 0) {
    let $as67 = $as66.pop();
    if (match($as67)) {
      $as65.push($as67);
    }
    let $as68 = $as67.children || [];
    for (let $as69 = $as68.length - 1; $as69 >= 0; $as69--) {
      $as66.push($as68[$as69]);
    }
  }
  return $as65;
}
function htmlAttr(node, name) {
  return node && node.attrs && typeof node.attrs[name] === "string" ? node.attrs[name] : "";
}
function validCategory(category) {
  let $as70 = category.indexOf(":");
  if ($as70 < 0 || !$as10.test(category.slice($as70 + 1))) {
    return false;
  }
  return $as6.includes(category.slice(0, $as70));
}
function knownHost(hostname) {
  hostname = hostname.toLowerCase();
  return $as3.includes(hostname) || $as4.some(suffix => hostname.endsWith(suffix));
}
function validSite(raw) {
  let $as71 = parseAddress(String(raw).trim());
  if (!$as71 || !httpAddress(raw) || $as71.userInfo || $as71.query !== "" || $as71.fragment !== "" || $as71.host === "") {
    return "";
  }
  if (!knownHost($as71.hostname) || $as71.path.replace(/\/+$/, "") !== "") {
    return "";
  }
  return $as71.scheme + "://" + $as71.host;
}
function activeSite(raw) {
  let $as72 = parseAddress(raw);
  if (!$as72) {
    return false;
  }
  let $as73 = $as72.hostname.toLowerCase();
  return $as73 === "analyze.buxefaex.cc" || $as4.some(suffix => $as73.endsWith(suffix));
}
function transitDecodedText(body) {
  let $as74 = [body];
  for (let $as75 of allMatches($as14, body, 4)) {
    try {
      $as74.push(host.utf8Decode(host.base64Decode($as75[1])));
    } catch ($as76) {
      continue;
    }
  }
  return $as74.join("\n");
}
function transitSeedWords(text) {
  let $as77 = [];
  let $as78 = word => {
    word = word.trim().toLowerCase();
    if ($as18.test(word) && !$as77.includes(word) && $as77.length < 4) {
      $as77.push(word);
    }
  };
  let $as79 = [];
  let $as80 = text.match($as16);
  if ($as80) {
    if ($as80[1].length > 2e4) {
      return ["analyze"];
    }
    for (let $as81 of $as80[1].split(",")) {
      let $as82 = $as81.trim().toLowerCase();
      if ($as18.test($as82)) {
        $as79.push($as82);
      }
    }
  }
  for (let $as83 of ["analyze", "ability", "abandon"]) {
    if ($as79.length === 0 || $as79.includes($as83)) {
      $as78($as83);
    }
  }
  for (let $as84 of $as79) {
    $as78($as84);
  }
  return $as77.length === 0 ? ["analyze"] : $as77;
}
function transitSites(body) {
  let $as85 = transitDecodedText(body);
  let $as86 = [];
  let $as87 = site => {
    site = validSite(site);
    if (site !== "" && site !== $as1 && !$as86.includes(site)) {
      $as86.push(site);
    }
  };
  for (let $as89 of allMatches($as17, $as85, 32)) {
    let $as90 = parseAddress($as89[0]);
    if ($as90 && $as4.some(suffix => $as90.hostname.toLowerCase().endsWith(suffix))) {
      $as87($as89[0]);
    }
  }
  let $as88 = transitSeedWords($as85);
  for (let $as91 of allMatches($as15, $as85, 8)) {
    let $as92 = $as91[1].toLowerCase().replace(/^\.+|\.+$/g, "");
    if ($as92 === "") {
      continue;
    }
    for (let $as93 of $as88) {
      $as87("https://" + $as93 + "." + $as92);
    }
  }
  return $as86;
}
function discoverTransitSites() {
  try {
    return transitSites(host.fetchText({
      url: $as1 + "/",
      referer: $as1 + "/",
      noCache: true
    }).body);
  } catch ($as94) {
    return [];
  }
}
function validApiBase(base) {
  let $as95 = parseAddress(base);
  if (!$as95 || !httpAddress(base) || $as95.userInfo || $as95.query !== "" || $as95.fragment !== "") {
    return {
      base: "",
      error: new Error("\u91CE\u679C\u9875\u9762\u672A\u63D0\u4F9B\u6709\u6548\u7684\u63A5\u53E3\u5165\u53E3")
    };
  }
  return {
    base: base.replace(/\/+$/, ""),
    error: null
  };
}
function scriptText(node) {
  let $as96 = (node.children || [])[0];
  return $as96 ? $as96.text || "" : null;
}
function documentApiBase(document) {
  let $as97 = "";
  for (let $as98 of htmlNodes(document, node2 => node2.tag === "script" && htmlAttr(node2, "id") === "__NUXT_DATA__")) {
    let $as99 = scriptText($as98);
    if ($as99 === null) {
      continue;
    }
    let $as100;
    try {
      $as100 = JSON.parse($as99);
    } catch ($as101) {
      continue;
    }
    if (!Array.isArray($as100) || $as100.length > 1e5) {
      continue;
    }
    for (let $as102 of $as100) {
      if (!isRecord($as102) || !Reflect.apply(Object.prototype.hasOwnProperty, $as102, ["apiBaseURL"])) {
        continue;
      }
      let $as103 = $as102.apiBaseURL;
      if (Number.isInteger($as103) && $as103 >= 0 && $as103 < $as100.length && typeof $as100[$as103] === "string") {
        $as97 = $as100[$as103];
      }
      if ($as97 !== "") {
        break;
      }
    }
  }
  return validApiBase($as97);
}
function scriptApiBase(script, siteOrigin) {
  for (let $as104 of allMatches($as12, script, 16)) {
    let $as105 = "(?:^|[^a-zA-Z0-9_$.])" + quoteMeta($as104[1]) + "=";
    let $as106 = script.match(new RegExp($as105 + "\\(\\)=>[\"'`](https?://[^\"'`\\s]{1,512})[\"'`]"));
    if ($as106) {
      let $as108 = validApiBase($as106[1]);
      if ($as108.error === null) {
        return $as108.base;
      }
    }
    if (siteOrigin === "") {
      continue;
    }
    let $as107 = script.match(new RegExp($as105 + "\\([^()]{0,40}\\)=>\\{[\\s\\S]{0,400}?origin:([a-zA-Z_$][a-zA-Z0-9_$]*)[\\s\\S]{0,400}?`\\$\\{([a-zA-Z_$][a-zA-Z0-9_$]*)\\}/api\\.php`"));
    if ($as107 && $as107[1] === $as107[2]) {
      let $as109 = validApiBase(siteOrigin + "/api.php");
      if ($as109.error === null) {
        return $as109.base;
      }
    }
  }
  return "";
}
function scriptUrl(base, reference) {
  let $as110 = parseAddress(base);
  if (!$as110) {
    return "";
  }
  let $as111;
  try {
    $as111 = host.resolveUrl(base, reference);
  } catch ($as114) {
    return "";
  }
  let $as112 = parseAddress($as111);
  if (!$as112 || $as112.userInfo || origin($as112) !== origin($as110) || !$as112.path.startsWith("/_nuxt/") || !$as112.path.endsWith(".js")) {
    return "";
  }
  let $as113 = $as111.indexOf("#");
  return $as113 < 0 ? $as111 : $as111.slice(0, $as113);
}
function publicBytes(value) {
  if (!value.includes("_")) {
    return host.utf8Encode(value);
  }
  let $as115 = [];
  for (let $as116 of value.split("_")) {
    if (!/^\d+$/.test($as116) || parseInt($as116, 10) > 255) {
      return null;
    }
    $as115.push(parseInt($as116, 10));
  }
  return new Uint8Array($as115);
}
function publicConfiguration(script) {
  let $as117 = {};
  for (let $as121 of allMatches($as13, script, 32)) {
    $as117[$as121[1]] = $as121[2];
  }
  if ($as117.version !== "v0" || $as117.mode !== "CBC" || $as117.padding !== "Pkcs7") {
    return null;
  }
  let $as118 = publicBytes($as117.key || "");
  let $as119 = publicBytes($as117.iv || "");
  let $as120 = publicBytes($as117.sign_key || "");
  if ($as118 === null || $as119 === null || $as120 === null || ![16, 24, 32].includes($as118.length) || $as119.length !== 16 || $as120.length === 0 || $as120.length > 128) {
    return null;
  }
  return {
    key: host.hexEncode($as118),
    iv: host.hexEncode($as119),
    signKey: host.hexEncode($as120)
  };
}
function fetchDocument(site) {
  let $as122 = host.fetchText({
    url: site + "/",
    referer: site + "/"
  });
  if ($as122.body.length > 4 << 20) {
    throw new Error("\u7AD9\u6E90\u9875\u9762\u8FC7\u5927");
  }
  return {
    document: host.parseHtml($as122.body),
    pageUrl: $as122.url
  };
}
function discoverConfigurationAt(site) {
  let {
    document: $as123,
    pageUrl: $as124
  } = fetchDocument(site);
  let $as125 = documentApiBase($as123);
  let $as126 = $as125.base;
  let $as127 = parseAddress($as124);
  let $as128 = $as127 ? origin($as127) : "";
  let $as129 = "";
  for (let $as135 of htmlNodes($as123, node => node.tag === "script" && htmlAttr(node, "type") === "module")) {
    $as129 = scriptUrl($as124, htmlAttr($as135, "src"));
    if ($as129 !== "") {
      break;
    }
  }
  if ($as129 === "") {
    throw new Error("\u91CE\u679C\u9875\u9762\u672A\u63D0\u4F9B\u63A5\u53E3\u914D\u7F6E\u811A\u672C");
  }
  let $as130 = host.fetchText({
    url: $as129,
    referer: $as124
  }).body;
  if ($as126 === "") {
    $as126 = scriptApiBase($as130, $as128);
  }
  let $as131 = allMatches($as11, $as130, 64).map((match, index) => ({
    match,
    index
  })).sort((left, right) => (left.match[1].includes(",") ? 1 : 0) - (right.match[1].includes(",") ? 1 : 0) || left.index - right.index).map(entry2 => entry2.match);
  let $as132 = /* @__PURE__ */new Set();
  let $as133 = null;
  let $as134 = null;
  for (let $as136 of $as131) {
    if ($as134 !== null && $as126 !== "") {
      break;
    }
    if ($as136[1].length > 2400) {
      continue;
    }
    let $as137 = scriptUrl($as129, $as136[2]);
    if ($as137 === "" || $as132.has($as137)) {
      continue;
    }
    if ($as132.size >= 20) {
      break;
    }
    $as132.add($as137);
    let $as138;
    try {
      $as138 = host.fetchText({
        url: $as137,
        referer: $as124
      }).body;
    } catch ($as139) {
      $as133 = $as139;
      if ($as139.backoff) {
        throw $as139;
      }
      continue;
    }
    if ($as126 === "") {
      $as126 = scriptApiBase($as138, $as128);
    }
    if ($as134 === null) {
      $as134 = publicConfiguration($as138);
    }
  }
  if ($as134 === null) {
    throw joinedError("\u91CE\u679C\u63A5\u53E3\u914D\u7F6E\u5DF2\u53D8\u5316\uFF0C\u6682\u65F6\u65E0\u6CD5\u89E3\u7801\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5", $as133);
  }
  if ($as126 === "") {
    throw $as125.error;
  }
  $as134.base = $as126;
  $as134.site = site;
  $as134.identifier = host.hexEncode(host.randomBytes(16));
  return $as134;
}
function discoverConfiguration() {
  let $as140 = [];
  let $as141 = site => {
    site = validSite(site);
    if (site !== "" && activeSite(site) && !$as140.includes(site)) {
      $as140.push(site);
    }
  };
  $as141($as0);
  for (let $as143 of $as2) {
    $as141($as143);
  }
  let $as142 = null;
  for (let $as144 = 0; $as144 < $as140.length; $as144++) {
    try {
      return discoverConfigurationAt($as140[$as144]);
    } catch ($as145) {
      $as142 = $as145;
    }
    if ($as144 === 0) {
      for (let $as146 of discoverTransitSites()) {
        $as141($as146);
      }
    }
  }
  throw joinedError("\u91CE\u679C\u7EBF\u8DEF\u6682\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5", $as142);
}
function configuration() {
  let $as147 = host.cacheGet("access");
  if ($as147 !== null) {
    return JSON.parse($as147);
  }
  return host.exclusive(() => {
    let $as148 = host.cacheGet("access");
    if ($as148 !== null) {
      return JSON.parse($as148);
    }
    let $as149 = discoverConfiguration();
    host.cacheSet("access", JSON.stringify($as149), $as7);
    return $as149;
  });
}
function siteUrl() {
  let $as150 = host.cacheGet("access");
  let $as151 = $as150 === null ? null : JSON.parse($as150);
  return $as151 !== null && $as151.site !== "" ? $as151.site : $as0;
}
function decodeObject(text) {
  let $as152;
  try {
    $as152 = JSON.parse(host.preserveIntegers(text));
  } catch ($as153) {
    return null;
  }
  return isRecord($as152) ? $as152 : null;
}
function responseSignature(envelope, signKey) {
  let $as154 = [];
  for (let $as157 of Object.keys(envelope).sort()) {
    let $as158 = envelope[$as157];
    if ($as157 === "sign" || $as157 === "_ver" || $as158 === null) {
      continue;
    }
    let $as159;
    if (typeof $as158 === "string") {
      $as159 = $as158;
    } else if (typeof $as158 === "number" || typeof $as158 === "boolean") {
      $as159 = String($as158);
    } else {
      return null;
    }
    if ($as157 === "data") {
      $as159 = $as159.replace(/ /g, "+");
    }
    $as154.push($as157 + "=" + $as159);
  }
  let $as155 = host.utf8Encode($as154.join("&"));
  let $as156 = new Uint8Array($as155.length + signKey.length);
  $as156.set($as155, 0);
  $as156.set(signKey, $as155.length);
  return host.hexEncode(host.md5(host.hexEncode(host.sha256($as156))));
}
function unpad(data) {
  let $as160 = data.length > 0 ? data[data.length - 1] : 0;
  if (data.length === 0 || data.length % 16 !== 0 || $as160 === 0 || $as160 > 16) {
    return null;
  }
  for (let $as161 = data.length - $as160; $as161 < data.length; $as161++) {
    if (data[$as161] !== $as160) {
      return null;
    }
  }
  return data.subarray(0, data.length - $as160);
}
function decodeResponse(body, access) {
  let $as162 = decodeObject(body);
  if ($as162 === null) {
    return null;
  }
  let $as163 = mapString($as162, "sign");
  if ($as163 !== "" && responseSignature($as162, host.hexDecode(access.signKey)) !== $as163.toLowerCase()) {
    return null;
  }
  if (typeof $as162.data !== "string") {
    return $as162;
  }
  let $as164;
  try {
    $as164 = host.base64Decode($as162.data.trim().replace(/ /g, "+"));
  } catch ($as166) {
    return null;
  }
  if ($as164.length === 0 || $as164.length % 16 !== 0) {
    return null;
  }
  let $as165 = unpad(host.aesCbcDecrypt(host.hexDecode(access.key), host.hexDecode(access.iv), $as164));
  return $as165 === null ? null : decodeObject(host.utf8Decode($as165));
}
function call(route, parameters) {
  for (let $as167 = 0; $as167 < 2; $as167++) {
    let $as168 = configuration();
    let $as169 = {
      bundleId: "com.pwa.mater",
      version: "1.3.2",
      oauth_type: "web",
      language: "zh",
      via: "pwa",
      oauth_id: $as168.identifier,
      trace_id: $as168.identifier,
      token: ""
    };
    Object.assign($as169, parameters);
    let $as170 = route === "/api/home/contentOptions" ? "GET" : "POST";
    let $as171 = $as168.base + route;
    let $as172 = firstNonEmpty($as168.site, $as0);
    let $as173 = {
      "User-Agent": $as5,
      Accept: "application/json, text/plain, */*",
      Origin: $as172,
      Referer: $as172 + "/"
    };
    let $as174 = {
      method: $as170,
      url: $as171,
      headers: $as173,
      limit: 8 << 20,
      timeoutMs: 3e4,
      direct: true,
      followRedirects: true
    };
    if ($as170 === "GET") {
      $as174.url = $as171 + "?" + encodeQuery($as169);
    } else {
      $as173["Content-Type"] = "application/x-www-form-urlencoded";
      $as174.body = encodeQuery($as169);
    }
    let $as175 = host.fetch($as174);
    let $as176 = decodeResponse($as175.body, $as168);
    if ($as176 === null) {
      if ($as167 === 0) {
        if (host.cacheGet("access") === JSON.stringify($as168)) {
          host.cacheSet("access", null, 0);
        }
        continue;
      }
      throw new Error($as9);
    }
    let $as177 = mapString($as176, "status");
    if ($as177 !== "1") {
      if ($as177 === "-1") {
        throw new Error("\u91CE\u679C\u5F53\u524D\u5185\u5BB9\u9700\u8981\u7AD9\u6E90\u6388\u6743");
      }
      throw new Error("\u91CE\u679C\u8BF7\u6C42\u672A\u5B8C\u6210\uFF1A" + (truncate(cleanText(mapString($as176, "msg")), 180) || "\u8BF7\u7A0D\u540E\u91CD\u8BD5"));
    }
    if (!isRecord($as176.data)) {
      throw new Error("\u91CE\u679C\u8FD4\u56DE\u7684\u6570\u636E\u683C\u5F0F\u65E0\u6548");
    }
    return $as176.data;
  }
  throw new Error($as9);
}
function dramaFromRow(row, site) {
  let $as178 = mapString(row, "video_id", "id");
  let $as179 = mapString(row, "title");
  if (!$as10.test($as178) || $as179 === "") {
    throw new Error("\u91CE\u679C\u5267\u96C6\u8D44\u6599\u4E0D\u5B8C\u6574");
  }
  let $as180 = 0;
  for (let $as187 of ["episode_count", "episodes", "total_serial"]) {
    let $as188 = webInteger(row[$as187], 1e5);
    if ($as188.valid) {
      $as180 = Math.max($as180, $as188.value);
    }
  }
  let $as181 = mapString(row, "serialize_status");
  let $as182 = [];
  if (Array.isArray(row.tags)) {
    for (let $as189 of row.tags) {
      if (typeof $as189 === "string" && $as182.length < 32) {
        let $as190 = $as189.trim();
        if ($as190 !== "" && Array.from($as190).length <= 48 && !$as182.includes($as190)) {
          $as182.push($as190);
        }
      }
    }
  }
  let $as183 = coverAddress(row.cover, site + "/");
  let $as184 = truncate(mapString(row, "description"), 12e3);
  let $as185 = {
    id: host.dramaId($as178),
    source: host.source,
    sourceId: $as178,
    title: truncate($as179, 512),
    name: truncate($as179, 512),
    desc: $as184,
    intro: $as184,
    cover: $as183,
    coverUrl: $as183,
    episodeCount: $as180,
    totalEpisode: $as180,
    categoryName: "\u77ED\u5267",
    channelName: $as8,
    views: normalizeViews(mapString(row, "play_count", "play_count_text")),
    onlineDate: releaseDate(mapString(row, "published_at", "created_at"))
  };
  if ($as182.length > 0) {
    $as185.tags = $as182;
  }
  if ($as181 === "1") {
    $as185.releaseStatus = "ongoing";
  } else if ($as181 === "2") {
    $as185.releaseStatus = "finished";
  }
  let $as186 = flagOf(row.is_vip);
  if ($as186.known) {
    $as185.vip = $as186.value;
  }
  return $as185;
}
function fetchCatalogPage(page, category, query) {
  if (page < 1 || page > 1e6 || byteLength(query) > 1024 || category !== "" && !validCategory(category)) {
    throw new Error("\u91CE\u679C\u76EE\u5F55\u67E5\u8BE2\u53C2\u6570\u65E0\u6548");
  }
  let $as191 = "/api/theater/exploreList";
  let $as192 = {
    page: String(page),
    limit: "20"
  };
  if (query !== "") {
    $as191 = "/api/search/result";
    $as192.keyword = query;
    $as192.tab = "video";
  } else if (category !== "") {
    let $as204 = category.indexOf(":");
    $as192[category.slice(0, $as204)] = category.slice($as204 + 1);
  }
  let $as193 = call($as191, $as192);
  let $as194 = $as193.list;
  if (!Array.isArray($as194) || $as194.length > 500) {
    throw new Error("\u91CE\u679C\u76EE\u5F55\u683C\u5F0F\u65E0\u6548");
  }
  let $as195 = webInteger(firstPresent($as193, "page", "page_num", "pageNum", "current_page", "currentPage"), 1e6);
  if ($as195.valid && $as195.value !== page) {
    throw new Error("\u91CE\u679C\u5206\u9875\u4FE1\u606F\u65E0\u6548\uFF0C\u8BF7\u91CD\u8BD5");
  }
  let $as196 = webInteger(firstPresent($as193, "limit", "page_size", "pageSize", "per_page", "perPage"), 500);
  let $as197 = $as196.value;
  if (!$as196.valid || $as197 < 1 || $as197 < $as194.length) {
    $as197 = $as194.length;
  }
  let $as198 = webInteger(firstPresent($as193, "total", "total_count", "totalCount"), 1e8);
  let $as199 = $as198.valid && $as198.value >= $as194.length;
  let $as200 = $as197 > 0 && $as194.length >= $as197;
  if ($as199 && $as197 > 0) {
    $as200 = page < Math.ceil($as198.value / $as197);
  }
  if ($as193.has_more !== void 0 && $as193.has_more !== null) {
    let $as205 = flagOf($as193.has_more);
    if (!$as205.known) {
      throw new Error("\u91CE\u679C\u5206\u9875\u4FE1\u606F\u65E0\u6548\uFF0C\u8BF7\u91CD\u8BD5");
    }
    $as200 = $as205.value;
  }
  if ($as200 && $as194.length === 0) {
    throw new Error("\u91CE\u679C\u672A\u8FD4\u56DE\u5E94\u6709\u7684\u76EE\u5F55\u9875\uFF0C\u8BF7\u91CD\u8BD5");
  }
  let $as201 = siteUrl();
  let $as202 = [];
  let $as203 = /* @__PURE__ */new Set();
  for (let $as206 of $as194) {
    let $as207 = dramaFromRow(isRecord($as206) ? $as206 : {}, $as201);
    if ($as203.has($as207.id)) {
      throw new Error("\u91CE\u679C\u76EE\u5F55\u5305\u542B\u91CD\u590D\u5267\u96C6");
    }
    $as203.add($as207.id);
    $as202.push($as207);
  }
  return {
    items: $as202,
    hasMore: $as200
  };
}
function episodePage(site, id, episode) {
  let $as208 = site + "/drama/video/" + id + "/";
  if (episode > 1) {
    $as208 += "ep-" + episode + "/";
  }
  return $as208;
}
function mediaQuality(resolution) {
  let $as209 = resolution.toLowerCase().split("x");
  if ($as209.length !== 2) {
    return 0;
  }
  let $as210 = webInteger($as209[0], 16384);
  let $as211 = webInteger($as209[1], 16384);
  if (!$as210.valid || !$as211.valid || $as210.value < 1 || $as211.value < 1) {
    return 0;
  }
  return Math.min($as210.value, $as211.value);
}
module.exports = {
  validCategory,
  categories() {
    let $as212 = call("/api/home/contentOptions", {});
    let $as213 = $as212.video_filter;
    if (!isRecord($as213)) {
      throw new Error("\u91CE\u679C\u5206\u7C7B\u6570\u636E\u683C\u5F0F\u65E0\u6548");
    }
    let $as214 = [];
    let $as215 = /* @__PURE__ */new Set();
    for (let $as216 of $as6) {
      let $as217 = $as213[$as216];
      let $as218 = isRecord($as217) && Array.isArray($as217.list) ? $as217.list : [];
      if ($as218.length > 300) {
        throw new Error("\u91CE\u679C\u5206\u7C7B\u6761\u76EE\u8FC7\u591A");
      }
      for (let $as219 of $as218) {
        let $as220 = isRecord($as219) ? $as219 : {};
        let $as221 = mapString($as220, "value");
        let $as222 = mapString($as220, "name");
        if ($as221 === "0") {
          continue;
        }
        let $as223 = $as216 + ":" + $as221;
        if (!validCategory($as223) || $as222 === "" || Array.from($as222).length > 48 || $as215.has($as223)) {
          throw new Error("\u91CE\u679C\u5206\u7C7B\u6570\u636E\u5305\u542B\u65E0\u6548\u6216\u91CD\u590D\u6761\u76EE");
        }
        $as215.add($as223);
        $as214.push({
          id: $as223,
          name: $as222
        });
      }
    }
    if ($as214.length === 0) {
      throw new Error("\u91CE\u679C\u6682\u672A\u8FD4\u56DE\u5206\u7C7B");
    }
    return $as214;
  },
  catalogPage(page, category) {
    return fetchCatalogPage(page, category, "");
  },
  search(page, query) {
    return fetchCatalogPage(page, "", query);
  },
  detail(sourceId) {
    if (!$as10.test(sourceId)) {
      throw new Error("\u91CE\u679C\u5267\u96C6 ID \u65E0\u6548");
    }
    let $as224 = call("/api/playlet/detail", {
      video_id: sourceId,
      id: sourceId,
      episode_id: "0",
      related_limit: "0"
    });
    let $as225 = siteUrl();
    let $as226 = dramaFromRow($as224, $as225);
    if ($as226.sourceId !== sourceId) {
      throw new Error("\u91CE\u679C\u8BE6\u60C5\u4E0E\u8BF7\u6C42\u5267\u96C6\u4E0D\u7B26");
    }
    let $as227 = $as224.episodes;
    if (!Array.isArray($as227) || $as227.length > 1e4) {
      throw new Error("\u91CE\u679C\u5206\u96C6\u76EE\u5F55\u683C\u5F0F\u65E0\u6548");
    }
    let $as228 = [];
    let $as229 = /* @__PURE__ */new Set();
    let $as230 = /* @__PURE__ */new Set();
    for (let $as231 of $as227) {
      let $as232 = isRecord($as231) ? $as231 : {};
      if (flagOf($as232.is_adv).value) {
        continue;
      }
      let $as233 = mapString($as232, "id");
      let $as234 = webInteger($as232.sort, 1e5);
      if (!$as10.test($as233) || !$as234.valid || $as234.value < 1 || $as229.has($as233) || $as230.has($as234.value)) {
        throw new Error("\u91CE\u679C\u5206\u96C6\u7F16\u53F7\u65E0\u6548\u6216\u91CD\u590D\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5");
      }
      $as229.add($as233);
      $as230.add($as234.value);
      $as228.push({
        id: host.chapterId(sourceId, $as233),
        source: host.source,
        title: truncate(firstNonEmpty(mapString($as232, "title"), "\u7B2C " + $as234.value + " \u96C6"), 256),
        currentEpisode: $as234.value,
        videoUrl: "yeguo-play://" + $as233,
        pageUrl: episodePage($as225, sourceId, $as234.value),
        referer: $as225 + "/"
      });
    }
    $as228.sort((left, right) => left.currentEpisode - right.currentEpisode);
    return {
      drama: $as226,
      chapters: $as228
    };
  },
  resolveMedia(task) {
    let $as235 = "\u91CE\u679C\u64AD\u653E\u5206\u96C6\u4FE1\u606F\u65E0\u6548\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5";
    let $as236 = task.dramaId.trim();
    let $as237 = $as236.indexOf(":");
    let $as238 = $as237 < 0 ? "" : $as236.slice($as237 + 1).trim();
    let $as239 = host.chapterId($as238, "");
    if ($as237 < 0 || $as236.slice(0, $as237).trim().toLowerCase() !== host.source || !$as10.test($as238) || !task.chapter.id.startsWith($as239)) {
      throw new Error($as235);
    }
    let $as240 = task.chapter.id.slice($as239.length);
    if (!$as10.test($as240)) {
      throw new Error("\u91CE\u679C\u64AD\u653E\u5206\u96C6 ID \u65E0\u6548");
    }
    let $as241 = call("/api/playlet/play", {
      playlet_id: $as238,
      video_id: $as238,
      episode_id: $as240
    });
    if (mapString($as241, "playlet_id") !== $as238 || mapString($as241, "id") !== $as240) {
      throw new Error("\u91CE\u679C\u8FD4\u56DE\u7684\u64AD\u653E\u5730\u5740\u4E0E\u8BF7\u6C42\u5206\u96C6\u4E0D\u7B26");
    }
    if (flagOf($as241.is_adv).value) {
      throw new Error("\u91CE\u679C\u672A\u8FD4\u56DE\u8BE5\u96C6\u6B63\u7247\uFF0C\u8BF7\u91CD\u8BD5");
    }
    let $as242 = webInteger($as241.episode_sort, 1e5);
    if (!$as242.valid || $as242.value < 1) {
      throw new Error("\u91CE\u679C\u64AD\u653E\u5206\u96C6\u7F16\u53F7\u65E0\u6548");
    }
    let $as243 = episodePage(siteUrl(), $as238, $as242.value);
    let $as244 = mediaQuality(mapString($as241, "resolution"));
    let $as245 = mapString($as241, "episode_duration");
    let $as246 = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test($as245) ? Number($as245) : NaN;
    let $as247 = [];
    for (let $as249 of ["video_url", "video_url_h265"]) {
      let $as250 = mapString($as241, $as249);
      if ($as250 === "") {
        continue;
      }
      let $as251 = resolveUrl($as243, $as250);
      if (!httpAddress($as251) || $as247.some(option => option.url === $as251)) {
        continue;
      }
      let $as252 = {
        url: $as251,
        referer: $as243,
        quality: $as244
      };
      if ($as246 > 0 && $as246 <= 604800) {
        $as252.durationMs = Math.floor($as246 * 1e3);
      }
      $as247.push($as252);
    }
    if ($as247.length === 0) {
      throw new Error("\u91CE\u679C\u672A\u63D0\u4F9B\u8BE5\u96C6\u64AD\u653E\u5730\u5740\uFF0C\u8BF7\u91CD\u8BD5\u6216\u786E\u8BA4\u7AD9\u6E90\u6743\u9650");
    }
    let $as248 = Object.assign({}, $as247[0], {
      variants: $as247
    });
    return host.prepareWebMedia($as248, $as8);
  }
};
