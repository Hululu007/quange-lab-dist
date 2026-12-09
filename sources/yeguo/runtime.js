let $as0 = "https://attract.gfbyhxcr.cc";
let $as1 = "https://ygdj32.com";
let $as2 = ["https://attract.mwfygywc.cc", "https://as.gfbyhxcr.cc", "https://as.mwfygywc.cc", "https://anyway.mwfygywc.cc", "https://analyze.mwfygywc.cc", "https://attract.wgssxzmb.cc", "https://as.wgssxzmb.cc", "https://anyway.wgssxzmb.cc", "https://analyze.wgssxzmb.cc", "https://attract.ztjhlfwt.cc", "https://attract.ozfhbaep.cc", "https://as.ozfhbaep.cc", "https://anyway.ozfhbaep.cc", "https://attract.vgbyziuz.cc", "https://as.vgbyziuz.cc", "https://analyze.buxefaex.cc"];
let $as3 = ["yeguo", "attract.gfbyhxcr.cc", "www.gfbyhxcr.cc", "ygdj33.com", "attract.mwfygywc.cc", "as.mwfygywc.cc", "anyway.mwfygywc.cc", "analyze.mwfygywc.cc", "attract.wgssxzmb.cc", "as.wgssxzmb.cc", "anyway.wgssxzmb.cc", "analyze.wgssxzmb.cc", "yeguodj.com", "www.yeguodj.com", "ygdj32.com", "ygdj7.com", "www.ygdj7.com", "ygdj15.com", "www.ygdj15.com", "delta.ygrwdsgt.cc", "attract.ztjhlfwt.cc"];
let $as4 = [".gfbyhxcr.cc", ".mwfygywc.cc", ".wgssxzmb.cc", ".ukbitjmg.cc", ".ztjhlfwt.cc", ".ocdjlxow.cc", ".ubqrbeyu.cc", ".ozfhbaep.cc", ".buxefaex.cc", ".fzchosdi.cc", ".lwblvxvy.cc", ".vgbyziuz.cc"];
let $as5 = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.6 Mobile/15E148 Safari/604.1";
let $as6 = ["theme", "setting", "background", "time", "recommend"];
let $as7 = 12 * 60 * 60 * 1e3;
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
  if ($as126 === "" && $as128 !== "") {
    $as126 = validApiBase($as128 + "/api.php").base;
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
function storedAccess() {
  let $as147;
  try {
    $as147 = host.loadState("access");
  } catch ($as148) {
    return null;
  }
  if (typeof $as147 !== "string" || $as147 === "") {
    return null;
  }
  try {
    let $as149 = JSON.parse($as147);
    if (!isRecord($as149) || typeof $as149.savedAt !== "number" || !isRecord($as149.access)) {
      return null;
    }
    let $as150 = Date.now() - $as149.savedAt;
    return $as150 < 0 || $as150 >= $as7 ? null : $as149.access;
  } catch ($as151) {
    return null;
  }
}
function rememberAccess(access) {
  host.cacheSet("access", JSON.stringify(access), $as7);
  try {
    host.saveState("access", JSON.stringify({
      savedAt: Date.now(),
      access
    }));
  } catch ($as152) {
    return;
  }
}
function configuration() {
  let $as153 = host.cacheGet("access");
  if ($as153 !== null) {
    return JSON.parse($as153);
  }
  let $as154 = storedAccess();
  if ($as154 !== null) {
    host.cacheSet("access", JSON.stringify($as154), $as7);
    return $as154;
  }
  return host.exclusive(() => {
    let $as155 = host.cacheGet("access");
    if ($as155 !== null) {
      return JSON.parse($as155);
    }
    let $as156 = discoverConfiguration();
    rememberAccess($as156);
    return $as156;
  });
}
function siteUrl() {
  let $as157 = host.cacheGet("access");
  if ($as157 !== null) {
    let $as159 = JSON.parse($as157);
    return $as159 !== null && $as159.site !== "" ? $as159.site : $as0;
  }
  let $as158 = storedAccess();
  return $as158 !== null && $as158.site !== "" ? $as158.site : $as0;
}
function decodeObject(text) {
  let $as160;
  try {
    $as160 = JSON.parse(host.preserveIntegers(text));
  } catch ($as161) {
    return null;
  }
  return isRecord($as160) ? $as160 : null;
}
function responseSignature(envelope, signKey) {
  let $as162 = [];
  for (let $as165 of Object.keys(envelope).sort()) {
    let $as166 = envelope[$as165];
    if ($as165 === "sign" || $as165 === "_ver" || $as166 === null) {
      continue;
    }
    let $as167;
    if (typeof $as166 === "string") {
      $as167 = $as166;
    } else if (typeof $as166 === "number" || typeof $as166 === "boolean") {
      $as167 = String($as166);
    } else {
      return null;
    }
    if ($as165 === "data") {
      $as167 = $as167.replace(/ /g, "+");
    }
    $as162.push($as165 + "=" + $as167);
  }
  let $as163 = host.utf8Encode($as162.join("&"));
  let $as164 = new Uint8Array($as163.length + signKey.length);
  $as164.set($as163, 0);
  $as164.set(signKey, $as163.length);
  return host.hexEncode(host.md5(host.hexEncode(host.sha256($as164))));
}
function unpad(data) {
  let $as168 = data.length > 0 ? data[data.length - 1] : 0;
  if (data.length === 0 || data.length % 16 !== 0 || $as168 === 0 || $as168 > 16) {
    return null;
  }
  for (let $as169 = data.length - $as168; $as169 < data.length; $as169++) {
    if (data[$as169] !== $as168) {
      return null;
    }
  }
  return data.subarray(0, data.length - $as168);
}
function decodeResponse(body, access) {
  let $as170 = decodeObject(body);
  if ($as170 === null) {
    return null;
  }
  let $as171 = mapString($as170, "sign");
  if ($as171 !== "" && responseSignature($as170, host.hexDecode(access.signKey)) !== $as171.toLowerCase()) {
    return null;
  }
  if (typeof $as170.data !== "string") {
    return $as170;
  }
  let $as172;
  try {
    $as172 = host.base64Decode($as170.data.trim().replace(/ /g, "+"));
  } catch ($as174) {
    return null;
  }
  if ($as172.length === 0 || $as172.length % 16 !== 0) {
    return null;
  }
  let $as173 = unpad(host.aesCbcDecrypt(host.hexDecode(access.key), host.hexDecode(access.iv), $as172));
  return $as173 === null ? null : decodeObject(host.utf8Decode($as173));
}
function call(route, parameters) {
  for (let $as175 = 0; $as175 < 2; $as175++) {
    let $as176 = configuration();
    let $as177 = {
      bundleId: "com.pwa.mater",
      version: "1.3.2",
      oauth_type: "web",
      language: "zh",
      via: "pwa",
      oauth_id: $as176.identifier,
      trace_id: $as176.identifier,
      token: ""
    };
    Object.assign($as177, parameters);
    let $as178 = route === "/api/home/contentOptions" ? "GET" : "POST";
    let $as179 = $as176.base + route;
    let $as180 = firstNonEmpty($as176.site, $as0);
    let $as181 = {
      "User-Agent": $as5,
      Accept: "application/json, text/plain, */*",
      Origin: $as180,
      Referer: $as180 + "/"
    };
    let $as182 = {
      method: $as178,
      url: $as179,
      headers: $as181,
      limit: 8 << 20,
      timeoutMs: 3e4,
      direct: true,
      followRedirects: true
    };
    if ($as178 === "GET") {
      $as182.url = $as179 + "?" + encodeQuery($as177);
    } else {
      $as181["Content-Type"] = "application/x-www-form-urlencoded";
      $as182.body = encodeQuery($as177);
    }
    let $as183 = host.fetch($as182);
    let $as184 = decodeResponse($as183.body, $as176);
    if ($as184 === null) {
      if ($as175 === 0) {
        if (host.cacheGet("access") === JSON.stringify($as176)) {
          host.cacheSet("access", null, 0);
          try {
            host.saveState("access", "");
          } catch ($as186) {}
        }
        continue;
      }
      throw new Error($as9);
    }
    let $as185 = mapString($as184, "status");
    if ($as185 !== "1") {
      if ($as185 === "-1") {
        throw new Error("\u91CE\u679C\u5F53\u524D\u5185\u5BB9\u9700\u8981\u7AD9\u6E90\u6388\u6743");
      }
      throw new Error("\u91CE\u679C\u8BF7\u6C42\u672A\u5B8C\u6210\uFF1A" + (truncate(cleanText(mapString($as184, "msg")), 180) || "\u8BF7\u7A0D\u540E\u91CD\u8BD5"));
    }
    if (!isRecord($as184.data)) {
      throw new Error("\u91CE\u679C\u8FD4\u56DE\u7684\u6570\u636E\u683C\u5F0F\u65E0\u6548");
    }
    return $as184.data;
  }
  throw new Error($as9);
}
function dramaFromRow(row, site) {
  let $as187 = mapString(row, "video_id", "id");
  let $as188 = mapString(row, "title");
  if (!$as10.test($as187) || $as188 === "") {
    throw new Error("\u91CE\u679C\u5267\u96C6\u8D44\u6599\u4E0D\u5B8C\u6574");
  }
  let $as189 = 0;
  for (let $as196 of ["episode_count", "episodes", "total_serial"]) {
    let $as197 = webInteger(row[$as196], 1e5);
    if ($as197.valid) {
      $as189 = Math.max($as189, $as197.value);
    }
  }
  let $as190 = mapString(row, "serialize_status");
  let $as191 = [];
  if (Array.isArray(row.tags)) {
    for (let $as198 of row.tags) {
      if (typeof $as198 === "string" && $as191.length < 32) {
        let $as199 = $as198.trim();
        if ($as199 !== "" && Array.from($as199).length <= 48 && !$as191.includes($as199)) {
          $as191.push($as199);
        }
      }
    }
  }
  let $as192 = coverAddress(row.cover, site + "/");
  let $as193 = truncate(mapString(row, "description"), 12e3);
  let $as194 = {
    id: host.dramaId($as187),
    source: host.source,
    sourceId: $as187,
    title: truncate($as188, 512),
    name: truncate($as188, 512),
    desc: $as193,
    intro: $as193,
    cover: $as192,
    coverUrl: $as192,
    episodeCount: $as189,
    totalEpisode: $as189,
    categoryName: "\u77ED\u5267",
    channelName: $as8,
    views: normalizeViews(mapString(row, "play_count", "play_count_text")),
    onlineDate: releaseDate(mapString(row, "published_at", "created_at"))
  };
  if ($as191.length > 0) {
    $as194.tags = $as191;
  }
  if ($as190 === "1") {
    $as194.releaseStatus = "ongoing";
  } else if ($as190 === "2") {
    $as194.releaseStatus = "finished";
  }
  let $as195 = flagOf(row.is_vip);
  if ($as195.known) {
    $as194.vip = $as195.value;
  }
  return $as194;
}
function fetchCatalogPage(page, category, query) {
  if (page < 1 || page > 1e6 || byteLength(query) > 1024 || category !== "" && !validCategory(category)) {
    throw new Error("\u91CE\u679C\u76EE\u5F55\u67E5\u8BE2\u53C2\u6570\u65E0\u6548");
  }
  let $as200 = "/api/theater/exploreList";
  let $as201 = {
    page: String(page),
    limit: "20"
  };
  if (query !== "") {
    $as200 = "/api/search/result";
    $as201.keyword = query;
    $as201.tab = "video";
  } else if (category !== "") {
    let $as213 = category.indexOf(":");
    $as201[category.slice(0, $as213)] = category.slice($as213 + 1);
  }
  let $as202 = call($as200, $as201);
  let $as203 = $as202.list;
  if (!Array.isArray($as203) || $as203.length > 500) {
    throw new Error("\u91CE\u679C\u76EE\u5F55\u683C\u5F0F\u65E0\u6548");
  }
  let $as204 = webInteger(firstPresent($as202, "page", "page_num", "pageNum", "current_page", "currentPage"), 1e6);
  if ($as204.valid && $as204.value !== page) {
    throw new Error("\u91CE\u679C\u5206\u9875\u4FE1\u606F\u65E0\u6548\uFF0C\u8BF7\u91CD\u8BD5");
  }
  let $as205 = webInteger(firstPresent($as202, "limit", "page_size", "pageSize", "per_page", "perPage"), 500);
  let $as206 = $as205.value;
  if (!$as205.valid || $as206 < 1 || $as206 < $as203.length) {
    $as206 = $as203.length;
  }
  let $as207 = webInteger(firstPresent($as202, "total", "total_count", "totalCount"), 1e8);
  let $as208 = $as207.valid && $as207.value >= $as203.length;
  let $as209 = $as206 > 0 && $as203.length >= $as206;
  if ($as208 && $as206 > 0) {
    $as209 = page < Math.ceil($as207.value / $as206);
  }
  if ($as202.has_more !== void 0 && $as202.has_more !== null) {
    let $as214 = flagOf($as202.has_more);
    if (!$as214.known) {
      throw new Error("\u91CE\u679C\u5206\u9875\u4FE1\u606F\u65E0\u6548\uFF0C\u8BF7\u91CD\u8BD5");
    }
    $as209 = $as214.value;
  }
  if ($as209 && $as203.length === 0) {
    throw new Error("\u91CE\u679C\u672A\u8FD4\u56DE\u5E94\u6709\u7684\u76EE\u5F55\u9875\uFF0C\u8BF7\u91CD\u8BD5");
  }
  let $as210 = siteUrl();
  let $as211 = [];
  let $as212 = /* @__PURE__ */new Set();
  for (let $as215 of $as203) {
    let $as216 = dramaFromRow(isRecord($as215) ? $as215 : {}, $as210);
    if ($as212.has($as216.id)) {
      throw new Error("\u91CE\u679C\u76EE\u5F55\u5305\u542B\u91CD\u590D\u5267\u96C6");
    }
    $as212.add($as216.id);
    $as211.push($as216);
  }
  return {
    items: $as211,
    hasMore: $as209
  };
}
function episodePage(site, id, episode) {
  let $as217 = site + "/drama/video/" + id + "/";
  if (episode > 1) {
    $as217 += "ep-" + episode + "/";
  }
  return $as217;
}
function mediaQuality(resolution) {
  let $as218 = resolution.toLowerCase().split("x");
  if ($as218.length !== 2) {
    return 0;
  }
  let $as219 = webInteger($as218[0], 16384);
  let $as220 = webInteger($as218[1], 16384);
  if (!$as219.valid || !$as220.valid || $as219.value < 1 || $as220.value < 1) {
    return 0;
  }
  return Math.min($as219.value, $as220.value);
}
module.exports = {
  validCategory,
  categories() {
    let $as221 = call("/api/home/contentOptions", {});
    let $as222 = $as221.video_filter;
    if (!isRecord($as222)) {
      throw new Error("\u91CE\u679C\u5206\u7C7B\u6570\u636E\u683C\u5F0F\u65E0\u6548");
    }
    let $as223 = [];
    let $as224 = /* @__PURE__ */new Set();
    for (let $as225 of $as6) {
      let $as226 = $as222[$as225];
      let $as227 = isRecord($as226) && Array.isArray($as226.list) ? $as226.list : [];
      if ($as227.length > 300) {
        throw new Error("\u91CE\u679C\u5206\u7C7B\u6761\u76EE\u8FC7\u591A");
      }
      for (let $as228 of $as227) {
        let $as229 = isRecord($as228) ? $as228 : {};
        let $as230 = mapString($as229, "value");
        let $as231 = mapString($as229, "name");
        if ($as230 === "0") {
          continue;
        }
        let $as232 = $as225 + ":" + $as230;
        if (!validCategory($as232) || $as231 === "" || Array.from($as231).length > 48 || $as224.has($as232)) {
          throw new Error("\u91CE\u679C\u5206\u7C7B\u6570\u636E\u5305\u542B\u65E0\u6548\u6216\u91CD\u590D\u6761\u76EE");
        }
        $as224.add($as232);
        $as223.push({
          id: $as232,
          name: $as231
        });
      }
    }
    if ($as223.length === 0) {
      throw new Error("\u91CE\u679C\u6682\u672A\u8FD4\u56DE\u5206\u7C7B");
    }
    return $as223;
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
    let $as233 = call("/api/playlet/detail", {
      video_id: sourceId,
      id: sourceId,
      episode_id: "0",
      related_limit: "0"
    });
    let $as234 = siteUrl();
    let $as235 = dramaFromRow($as233, $as234);
    if ($as235.sourceId !== sourceId) {
      throw new Error("\u91CE\u679C\u8BE6\u60C5\u4E0E\u8BF7\u6C42\u5267\u96C6\u4E0D\u7B26");
    }
    let $as236 = $as233.episodes;
    if (!Array.isArray($as236) || $as236.length > 1e4) {
      throw new Error("\u91CE\u679C\u5206\u96C6\u76EE\u5F55\u683C\u5F0F\u65E0\u6548");
    }
    let $as237 = [];
    let $as238 = /* @__PURE__ */new Set();
    let $as239 = /* @__PURE__ */new Set();
    for (let $as240 of $as236) {
      let $as241 = isRecord($as240) ? $as240 : {};
      if (flagOf($as241.is_adv).value) {
        continue;
      }
      let $as242 = mapString($as241, "id");
      let $as243 = webInteger($as241.sort, 1e5);
      if (!$as10.test($as242) || !$as243.valid || $as243.value < 1 || $as238.has($as242) || $as239.has($as243.value)) {
        throw new Error("\u91CE\u679C\u5206\u96C6\u7F16\u53F7\u65E0\u6548\u6216\u91CD\u590D\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5");
      }
      $as238.add($as242);
      $as239.add($as243.value);
      $as237.push({
        id: host.chapterId(sourceId, $as242),
        source: host.source,
        title: truncate(firstNonEmpty(mapString($as241, "title"), "\u7B2C " + $as243.value + " \u96C6"), 256),
        currentEpisode: $as243.value,
        videoUrl: "yeguo-play://" + $as242,
        pageUrl: episodePage($as234, sourceId, $as243.value),
        referer: $as234 + "/"
      });
    }
    $as237.sort((left, right) => left.currentEpisode - right.currentEpisode);
    return {
      drama: $as235,
      chapters: $as237
    };
  },
  resolveMedia(task) {
    let $as244 = "\u91CE\u679C\u64AD\u653E\u5206\u96C6\u4FE1\u606F\u65E0\u6548\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5";
    let $as245 = task.dramaId.trim();
    let $as246 = $as245.indexOf(":");
    let $as247 = $as246 < 0 ? "" : $as245.slice($as246 + 1).trim();
    let $as248 = host.chapterId($as247, "");
    if ($as246 < 0 || $as245.slice(0, $as246).trim().toLowerCase() !== host.source || !$as10.test($as247) || !task.chapter.id.startsWith($as248)) {
      throw new Error($as244);
    }
    let $as249 = task.chapter.id.slice($as248.length);
    if (!$as10.test($as249)) {
      throw new Error("\u91CE\u679C\u64AD\u653E\u5206\u96C6 ID \u65E0\u6548");
    }
    let $as250 = call("/api/playlet/play", {
      playlet_id: $as247,
      video_id: $as247,
      episode_id: $as249
    });
    if (mapString($as250, "playlet_id") !== $as247 || mapString($as250, "id") !== $as249) {
      throw new Error("\u91CE\u679C\u8FD4\u56DE\u7684\u64AD\u653E\u5730\u5740\u4E0E\u8BF7\u6C42\u5206\u96C6\u4E0D\u7B26");
    }
    if (flagOf($as250.is_adv).value) {
      throw new Error("\u91CE\u679C\u672A\u8FD4\u56DE\u8BE5\u96C6\u6B63\u7247\uFF0C\u8BF7\u91CD\u8BD5");
    }
    let $as251 = webInteger($as250.episode_sort, 1e5);
    if (!$as251.valid || $as251.value < 1) {
      throw new Error("\u91CE\u679C\u64AD\u653E\u5206\u96C6\u7F16\u53F7\u65E0\u6548");
    }
    let $as252 = episodePage(siteUrl(), $as247, $as251.value);
    let $as253 = mediaQuality(mapString($as250, "resolution"));
    let $as254 = mapString($as250, "episode_duration");
    let $as255 = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test($as254) ? Number($as254) : NaN;
    let $as256 = [];
    for (let $as258 of ["video_url", "video_url_h265"]) {
      let $as259 = mapString($as250, $as258);
      if ($as259 === "") {
        continue;
      }
      let $as260 = resolveUrl($as252, $as259);
      if (!httpAddress($as260) || $as256.some(option => option.url === $as260)) {
        continue;
      }
      let $as261 = {
        url: $as260,
        referer: $as252,
        quality: $as253
      };
      if ($as255 > 0 && $as255 <= 604800) {
        $as261.durationMs = Math.floor($as255 * 1e3);
      }
      $as256.push($as261);
    }
    if ($as256.length === 0) {
      throw new Error("\u91CE\u679C\u672A\u63D0\u4F9B\u8BE5\u96C6\u64AD\u653E\u5730\u5740\uFF0C\u8BF7\u91CD\u8BD5\u6216\u786E\u8BA4\u7AD9\u6E90\u6743\u9650");
    }
    let $as257 = Object.assign({}, $as256[0], {
      variants: $as256
    });
    return host.prepareWebMedia($as257, $as8);
  }
};
