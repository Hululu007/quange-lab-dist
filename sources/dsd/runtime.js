let $as0 = "https://dsd.skydeadpeng.online";
let $as1 = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
let $as2 = "\u5E1D\u679C";
let $as3 = "categories";
let $as4 = "page-limits";
let $as5 = 3600 * 1e3;
let $as6 = 15 * 60 * 1e3;
let $as7 = /^[1-9][0-9]{0,17}$/;
let $as8 = /url\([\t\n\f\r ]*["']?([^"')]+)/i;
let $as9 = /\bplayer_[a-zA-Z0-9_]+[\t\n\f\r ]*=[\t\n\f\r ]*/g;
let $as10 = /^\/video[0-9]*\//;
let $as11 = /\/1\.(?:jpg|jpeg|png|webp)$/i;
let $as12 = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
let $as13 = /\bvar[\t\n\f\r ]+vPath[\t\n\f\r ]*=[\t\n\f\r ]*["']([^"']+)["']/;
let $as14 = "(\uFF9F\u0414\uFF9F) ['_'] ( (\uFF9F\u0414\uFF9F) ['_']";
let $as15 = "+ (\uFF9F\u0414\uFF9F)[\uFF9Fo\uFF9F]";
let $as16 = "(\uFF9F\u0414\uFF9F)[\uFF9F\u03B5\uFF9F]+";
let $as17 = "(o\uFF9F\uFF70\uFF9Fo)";
let $as18 = "(\uFF9F\u0414\uFF9F).\uFF9F\u0398\uFF9F\uFF89";
let $as19 = [["(c^_^o)", "0"], ["(\uFF9F\u0398\uFF9F)", "1"], ["(o^_^o)", "3"], ["(\uFF9F\uFF70\uFF9F)", "4"]];
let $as20 = "(\uFF9F\u0414\uFF9F)";
function truncate(text, limit) {
  let $as21 = text.trim();
  let $as22 = Array.from($as21);
  return $as22.length <= limit ? $as21 : $as22.slice(0, limit).join("") + "...";
}
function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function present(value) {
  return value !== void 0 && value !== null;
}
function byteLength(text) {
  return host.utf8Encode(text).length;
}
function firstNonEmpty(...values) {
  for (let $as23 of values) {
    if (typeof $as23 === "string" && $as23.trim() !== "") {
      return $as23.trim();
    }
  }
  return "";
}
function mapString(row, ...keys) {
  if (!isRecord(row)) {
    return "";
  }
  for (let $as24 of keys) {
    let $as25 = row[$as24];
    if (typeof $as25 === "string") {
      let $as26 = $as25.trim();
      if ($as26 !== "") {
        return $as26;
      }
    } else if (typeof $as25 === "boolean" || typeof $as25 === "number") {
      return String($as25);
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
    for (let $as27 of value) {
      let $as28 = nativeText($as27);
      if ($as28 !== "") {
        return $as28;
      }
    }
  } else if (isRecord(value)) {
    for (let $as29 of ["url", "src", "cover", "image", "pic"]) {
      let $as30 = nativeText(value[$as29]);
      if ($as30 !== "") {
        return $as30;
      }
    }
  }
  return "";
}
function webInteger(value, maximum) {
  let $as31 = nativeText(value);
  let $as32 = /^[+-]?\d+$/.test($as31);
  let $as33 = $as32 ? parseInt($as31, 10) : 0;
  return {
    value: $as33,
    valid: $as32 && $as33 >= 0 && $as33 <= maximum
  };
}
function parseAddress(raw) {
  try {
    return host.parseUrl(raw);
  } catch ($as34) {
    return null;
  }
}
function httpAddress(raw) {
  let $as35 = parseAddress(String(raw).trim());
  return $as35 !== null && ($as35.scheme === "http" || $as35.scheme === "https") && $as35.hostname !== "" && !$as35.userInfo;
}
function origin(parsed) {
  let $as36 = parsed.scheme.toLowerCase();
  let $as37 = parsed.host.toLowerCase();
  if ($as36 === "https" && parsed.port === "443" || $as36 === "http" && parsed.port === "80") {
    $as37 = $as37.slice(0, $as37.length - parsed.port.length - 1);
  }
  return $as36 + "://" + $as37;
}
function escapedPath(parsed) {
  let $as38 = parsed.href.slice((parsed.scheme + "://" + parsed.host).length);
  let $as39 = $as38.search(/[?#]/);
  return $as39 < 0 ? $as38 : $as38.slice(0, $as39);
}
function htmlUnescape(text) {
  let $as40 = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'",
    nbsp: "\xA0"
  };
  return text.replace(/&(#[xX][0-9a-fA-F]+|#[0-9]+|[a-zA-Z]+);/g, (entity, body) => {
    if (body[0] === "#") {
      let $as41 = body[1] === "x" || body[1] === "X" ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
      return $as41 > 0 && $as41 <= 1114111 ? String.fromCodePoint($as41) : entity;
    }
    return Reflect.apply(Object.prototype.hasOwnProperty, $as40, [body]) ? $as40[body] : entity;
  });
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
  let $as42 = parseAddress(ref);
  if (!$as42) {
    return ref;
  }
  let $as43 = $as42.href;
  if ($as42.scheme === "") {
    try {
      $as43 = host.resolveUrl(base, ref);
    } catch ($as44) {
      return ref;
    }
  }
  return $as43.replace(/^http:/, "https:");
}
function coverAddress(value, pageUrl) {
  if (Array.isArray(value)) {
    for (let $as45 of value) {
      let $as46 = coverAddress($as45, pageUrl);
      if ($as46 !== "") {
        return $as46;
      }
    }
  } else if (isRecord(value)) {
    for (let $as47 of ["url", "contentUrl", "thumbnailUrl"]) {
      let $as48 = coverAddress(value[$as47], pageUrl);
      if ($as48 !== "") {
        return $as48;
      }
    }
  } else if (typeof value === "string" && value.trim() !== "") {
    let $as49;
    try {
      $as49 = host.resolveUrl(pageUrl, value.trim());
    } catch ($as50) {
      return "";
    }
    if (httpAddress($as49)) {
      return $as49;
    }
  }
  return "";
}
function queryEscape(text) {
  return encodeURIComponent(text).replace(/[!'()*]/g, character => "%" + character.charCodeAt(0).toString(16).toUpperCase()).replace(/%20/g, "+");
}
function percentDecode(text, plusIsSpace) {
  if (/%(?![0-9a-fA-F]{2})/.test(text)) {
    return null;
  }
  let $as51 = [];
  for (let $as52 = 0; $as52 < text.length; $as52++) {
    let $as53 = text[$as52];
    if ($as53 === "%") {
      $as51.push(parseInt(text.slice($as52 + 1, $as52 + 3), 16));
      $as52 += 2;
    } else if (plusIsSpace && $as53 === "+") {
      $as51.push(32);
    } else {
      for (let $as54 of host.utf8Encode($as53)) {
        $as51.push($as54);
      }
    }
  }
  return host.utf8Decode($as51);
}
function queryParameters(query) {
  let $as55 = {};
  for (let $as56 of query.split("&")) {
    if ($as56 === "" || $as56.includes(";")) {
      continue;
    }
    let $as57 = $as56.indexOf("=");
    let $as58 = percentDecode($as57 < 0 ? $as56 : $as56.slice(0, $as57), true);
    let $as59 = percentDecode($as57 < 0 ? "" : $as56.slice($as57 + 1), true);
    if ($as58 === null || $as59 === null) {
      continue;
    }
    ($as55[$as58] = $as55[$as58] || []).push($as59);
  }
  return $as55;
}
function routeParameters(pageUrl, reference) {
  let $as60 = parseAddress(pageUrl);
  if (!$as60 || reference === "") {
    return null;
  }
  let $as61;
  try {
    $as61 = host.resolveUrl(pageUrl, reference);
  } catch ($as67) {
    return null;
  }
  let $as62 = parseAddress($as61);
  if (!$as62 || $as62.userInfo || origin($as62) !== origin($as60)) {
    return null;
  }
  let $as63 = $as62.path.startsWith("/index.php") ? $as62.path.slice("/index.php".length) : $as62.path;
  if ($as63.endsWith(".html")) {
    $as63 = $as63.slice(0, -5);
  }
  let $as64 = $as63.replace(/^\/+|\/+$/g, "").split("/");
  if ($as64.length < 2 || $as64[0] !== "vod" || $as64.length % 2 !== 0) {
    return null;
  }
  if (!["type", "show", "search", "play", "detail"].includes($as64[1])) {
    return null;
  }
  let $as65 = {};
  for (let $as68 = 2; $as68 + 1 < $as64.length; $as68 += 2) {
    $as65[$as64[$as68]] = $as64[$as68 + 1];
  }
  let $as66 = queryParameters($as62.query);
  for (let $as69 of Object.keys($as66)) {
    if ($as66[$as69].length === 1 && !$as65[$as69]) {
      $as65[$as69] = $as66[$as69][0];
    }
  }
  return {
    action: $as64[1],
    values: $as65
  };
}
function htmlTree(body) {
  if (body.length > 4 << 20) {
    throw new Error("\u7AD9\u6E90\u9875\u9762\u8FC7\u5927");
  }
  let $as70 = host.parseHtml(body);
  let $as71 = [$as70];
  while ($as71.length > 0) {
    let $as72 = $as71.pop();
    for (let $as73 of $as72.children || []) {
      $as73.parent = $as72;
      $as71.push($as73);
    }
  }
  return $as70;
}
function htmlNodes(root, match) {
  let $as74 = [];
  if (!root) {
    return $as74;
  }
  let $as75 = [root];
  while ($as75.length > 0) {
    let $as76 = $as75.pop();
    if (match($as76)) {
      $as74.push($as76);
    }
    let $as77 = $as76.children || [];
    for (let $as78 = $as77.length - 1; $as78 >= 0; $as78--) {
      $as75.push($as77[$as78]);
    }
  }
  return $as74;
}
function htmlAttr(node, name) {
  return node && node.attrs && typeof node.attrs[name] === "string" ? node.attrs[name] : "";
}
function htmlClass(node, name) {
  return htmlAttr(node, "class").split(/\s+/).includes(name);
}
function htmlFirstClass(root, ...names) {
  for (let $as79 of names) {
    let $as80 = htmlNodes(root, node => htmlClass(node, $as79));
    if ($as80.length > 0) {
      return $as80[0];
    }
  }
  return null;
}
function htmlText(root) {
  let $as81 = [];
  for (let $as82 of htmlNodes(root, node2 => node2.tag === void 0 && typeof node2.text === "string")) {
    if ($as82.parent && ($as82.parent.tag === "script" || $as82.parent.tag === "style")) {
      continue;
    }
    $as81.push($as82.text);
  }
  return $as81.join(" ").split(/\s+/).filter(part => part !== "").join(" ");
}
function tagged(...names) {
  return node => names.includes(node.tag);
}
function fetchPage(address) {
  let $as83 = host.fetchText({
    url: address,
    referer: $as0 + "/",
    userAgent: $as1
  });
  return {
    document: htmlTree($as83.body),
    pageUrl: $as83.url
  };
}
function cacheRead(key) {
  let $as84 = host.cacheGet(key);
  return $as84 === null ? null : JSON.parse($as84);
}
function validCategory(category) {
  return $as7.test(category);
}
function parseCategories(document, pageUrl) {
  let $as85 = [];
  let $as86 = /* @__PURE__ */new Set();
  for (let $as87 of htmlNodes(document, tagged("a"))) {
    let $as88 = routeParameters(pageUrl, htmlAttr($as87, "href"));
    let $as89 = $as88 ? $as88.values.id || "" : "";
    let $as90 = htmlText($as87);
    if (!$as88 || $as88.action !== "type" || !$as7.test($as89) || $as86.has($as89) || $as90 === "" || Array.from($as90).length > 48) {
      continue;
    }
    $as86.add($as89);
    $as85.push({
      id: $as89,
      name: $as90
    });
  }
  if ($as85.length === 0 || $as85.length > 32) {
    throw new Error("\u5E1D\u679C\u672A\u8FD4\u56DE\u6709\u6548\u7684\u5185\u5BB9\u5206\u7C7B");
  }
  return $as85;
}
function fetchCategories(force) {
  let $as91 = cacheRead($as3);
  if ($as91 !== null && !force) {
    return $as91;
  }
  let {
    document: $as92,
    pageUrl: $as93
  } = fetchPage($as0 + "/");
  let $as94 = parseCategories($as92, $as93);
  host.cacheSet($as3, JSON.stringify($as94), $as5);
  if (force) {
    host.cacheSet($as4, null, 0);
  }
  return $as94;
}
function cardCover(card, pageUrl) {
  let $as95 = htmlNodes(card, tagged("img"));
  for (let $as97 of $as95) {
    for (let $as98 of ["data-src", "data-original"]) {
      let $as99 = coverAddress(htmlAttr($as97, $as98), pageUrl);
      if ($as99 !== "") {
        return $as99;
      }
    }
  }
  let $as96 = htmlNodes(card, node => node === card || htmlClass(node, "img-bg") || htmlClass(node, "surface-img") || htmlClass(node, "openVip") || htmlClass(node, "video-before-ad"));
  for (let $as100 of $as96) {
    let $as101 = htmlAttr($as100, "style").match($as8);
    if ($as101) {
      let $as102 = coverAddress($as101[1].trim(), pageUrl);
      if ($as102 !== "") {
        return $as102;
      }
    }
  }
  for (let $as103 of $as95) {
    let $as104 = htmlAttr($as103, "src");
    if ($as104.startsWith("/video") || $as104.includes("/upload")) {
      let $as105 = coverAddress($as104, pageUrl);
      if ($as105 !== "") {
        return $as105;
      }
    }
  }
  return "";
}
function parseCards(document, pageUrl, categoryName) {
  let $as106 = [];
  let $as107 = /* @__PURE__ */new Set();
  for (let $as108 of htmlNodes(document, node => node.tag === "a" && (htmlClass(node, "video-item") || htmlClass(node, "video-surface")))) {
    let $as109 = routeParameters(pageUrl, htmlAttr($as108, "href"));
    let $as110 = $as109 ? $as109.values.id || "" : "";
    if (!$as109 || $as109.action !== "play" && $as109.action !== "detail" || !$as7.test($as110) || $as107.has($as110)) {
      continue;
    }
    let $as111 = firstNonEmpty(htmlText(htmlFirstClass($as108, "video-desc", "surface-title", "video-title", "title")), htmlAttr($as108, "title"));
    if ($as111 === "") {
      for (let $as115 of htmlNodes($as108, tagged("img"))) {
        $as111 = htmlAttr($as115, "alt").trim();
        if ($as111 !== "") {
          break;
        }
      }
    }
    if ($as111 === "") {
      throw new Error("\u5E1D\u679C\u76EE\u5F55\u7F3A\u5C11\u89C6\u9891\u540D\u79F0");
    }
    $as107.add($as110);
    let $as112 = cardCover($as108, pageUrl);
    let $as113 = htmlText(htmlFirstClass($as108, "video-item-tag-hits", "counts"));
    if ($as113.endsWith("\u6B21")) {
      $as113 = $as113.slice(0, -1);
    }
    let $as114 = {
      id: host.dramaId($as110),
      source: host.source,
      sourceId: $as110,
      title: truncate($as111, 1024),
      name: truncate($as111, 1024),
      cover: $as112,
      coverUrl: $as112,
      categoryName: firstNonEmpty(categoryName, "\u89C6\u9891"),
      channelName: $as2,
      views: $as113
    };
    if (htmlFirstClass($as108, "video-item-tag-is-vip", "vip-tag") !== null) {
      $as114.vip = true;
    }
    $as106.push($as114);
    if ($as106.length > 500) {
      throw new Error("\u5E1D\u679C\u76EE\u5F55\u6761\u76EE\u8FC7\u591A");
    }
  }
  return $as106;
}
function pagination(document, pageUrl, category, query, page) {
  let $as116 = htmlFirstClass(document, "el-pagination", "pagination", "mac_pages");
  if ($as116 === null) {
    if (page !== 1) {
      throw new Error("\u5E1D\u679C\u672A\u8FD4\u56DE\u8BF7\u6C42\u9875\u7801\uFF0C\u8BF7\u91CD\u8BD5");
    }
    return 1;
  }
  let $as117 = 0;
  for (let $as119 of htmlNodes($as116, node2 => htmlClass(node2, "active") && htmlClass(node2, "number") || htmlClass(node2, "page-current"))) {
    let $as120 = webInteger(htmlText($as119), 1e6);
    if ($as120.valid) {
      $as117 = $as120.value;
      break;
    }
  }
  if ($as117 !== page) {
    throw new Error("\u5E1D\u679C\u8FD4\u56DE\u7684\u9875\u7801\u4E0E\u8BF7\u6C42\u4E0D\u7B26");
  }
  let $as118 = page;
  for (let $as121 of htmlNodes($as116, tagged("a"))) {
    let $as122 = routeParameters(pageUrl, htmlAttr($as121, "href"));
    if (!$as122) {
      continue;
    }
    if (query !== "") {
      if ($as122.action !== "search" || ($as122.values.wd || "") !== query) {
        continue;
      }
    } else if ($as122.action !== "type" && $as122.action !== "show" || ($as122.values.id || "") !== category) {
      continue;
    }
    let $as123 = webInteger($as122.values.page, 1e6);
    if ($as123.valid) {
      $as118 = Math.max($as118, $as123.value);
    }
  }
  return $as118;
}
function pageLimit(category) {
  let $as124 = cacheRead($as4) || {};
  let $as125 = $as124[category];
  return $as125 && Date.now() - $as125.at < $as6 ? $as125.pages : null;
}
function rememberLimit(category, pages) {
  host.exclusive(() => {
    let $as126 = cacheRead($as4) || {};
    $as126[category] = {
      pages,
      at: Date.now()
    };
    host.cacheSet($as4, JSON.stringify($as126), 0);
  });
}
function fetchListPage(page, category, query) {
  if (query === "" && page > 1) {
    let $as132 = pageLimit(category.id);
    if ($as132 === null) {
      fetchListPage(1, category, "");
      $as132 = pageLimit(category.id);
    }
    if ($as132 !== null && page > $as132) {
      return {
        items: [],
        hasMore: false
      };
    }
  }
  let $as127 = $as0 + "/index.php/vod/type/id/" + category.id + "/page/" + page + ".html";
  if (query !== "") {
    $as127 = $as0 + "/index.php/vod/search.html?page=" + page + "&wd=" + queryEscape(query);
  }
  let {
    document: $as128,
    pageUrl: $as129
  } = fetchPage($as127);
  let $as130 = parseCards($as128, $as129, category.name);
  if ($as130.length === 0 && htmlFirstClass($as128, "video-contaner", "nvyou-wrap", "van-list", "search-page", "lists") === null) {
    throw new Error("\u5E1D\u679C\u672A\u8FD4\u56DE\u5185\u5BB9\u5217\u8868\uFF0C\u9875\u9762\u53EF\u80FD\u5DF2\u53D8\u5316");
  }
  let $as131 = pagination($as128, $as129, category.id, query, page);
  if ($as130.length === 0 && $as131 > page) {
    throw new Error("\u5E1D\u679C\u672A\u8FD4\u56DE\u5E94\u6709\u7684\u89C6\u9891\u6761\u76EE\uFF0C\u8BF7\u91CD\u8BD5");
  }
  if (query === "") {
    rememberLimit(category.id, $as131);
  }
  return {
    items: $as130,
    hasMore: $as131 > page
  };
}
function fetchCatalogPage(page, category, query) {
  if (page < 1 || page > 1e6 || byteLength(query) > 1024 || category !== "" && !$as7.test(category)) {
    throw new Error("\u5E1D\u679C\u76EE\u5F55\u67E5\u8BE2\u53C2\u6570\u65E0\u6548");
  }
  if (query !== "") {
    return fetchListPage(page, {
      id: "",
      name: ""
    }, query);
  }
  let $as133 = fetchCategories(false);
  if (category !== "") {
    let $as140 = $as133.find(item => item.id === category);
    if (!$as140) {
      throw new Error("\u5E1D\u679C\u5206\u7C7B\u5DF2\u53D8\u5316\uFF0C\u8BF7\u5237\u65B0\u5206\u7C7B");
    }
    return fetchListPage(page, $as140, "");
  }
  let $as134 = $as133.map(item => {
    try {
      return Object.assign({
        error: null
      }, fetchListPage(page, item, ""));
    } catch ($as141) {
      return {
        items: [],
        hasMore: false,
        error: $as141
      };
    }
  });
  let $as135 = false;
  let $as136 = 0;
  let $as137 = [];
  $as134.forEach((result, index) => {
    $as135 = $as135 || result.hasMore || result.error !== null;
    $as136 = Math.max($as136, result.items.length);
    if (result.error !== null) {
      $as137.push($as133[index].name + "\uFF1A" + result.error.message);
    }
  });
  let $as138 = [];
  let $as139 = /* @__PURE__ */new Set();
  for (let $as142 = 0; $as142 < $as136; $as142++) {
    for (let $as143 of $as134) {
      let $as144 = $as143.items[$as142];
      if ($as144 && !$as139.has($as144.id)) {
        $as139.add($as144.id);
        $as138.push($as144);
      }
    }
  }
  return $as137.length > 0 ? {
    items: $as138,
    hasMore: $as135,
    warning: $as137.join("\n")
  } : {
    items: $as138,
    hasMore: $as135
  };
}
function leadingObject(text) {
  let $as145 = text.search(/[^\t\n\r ]/);
  if ($as145 < 0 || text[$as145] !== "{") {
    return null;
  }
  let $as146 = 0;
  let $as147 = false;
  let $as148 = false;
  for (let $as149 = $as145; $as149 < text.length; $as149++) {
    let $as150 = text[$as149];
    if ($as147) {
      if ($as148) {
        $as148 = false;
      } else if ($as150 === "\\") {
        $as148 = true;
      } else if ($as150 === '"') {
        $as147 = false;
      }
      continue;
    }
    if ($as150 === '"') {
      $as147 = true;
    } else if ($as150 === "{" || $as150 === "[") {
      $as146++;
    } else if ($as150 === "}" || $as150 === "]") {
      $as146--;
      if ($as146 === 0) {
        try {
          let $as151 = JSON.parse(host.preserveIntegers(text.slice($as145, $as149 + 1)));
          return isRecord($as151) ? $as151 : null;
        } catch ($as152) {
          return null;
        }
      }
    }
  }
  return null;
}
function parsePlayer(document) {
  for (let $as153 of htmlNodes(document, tagged("script"))) {
    let $as154 = ($as153.children || [])[0];
    if (!$as154) {
      continue;
    }
    let $as155 = $as154.tag === void 0 ? $as154.text : "";
    let $as156 = 0;
    for (let $as157 of $as155.matchAll($as9)) {
      if (++$as156 > 8) {
        break;
      }
      let $as158 = leadingObject($as155.slice($as157.index + $as157[0].length));
      if ($as158 === null) {
        throw new Error("\u5E1D\u679C\u64AD\u653E\u5668\u53C2\u6570\u683C\u5F0F\u65E0\u6548");
      }
      if (present($as158.id) && present($as158.url)) {
        return {
          player: $as158,
          found: true
        };
      }
    }
  }
  return {
    player: null,
    found: false
  };
}
function playerIdentity(player, sourceId) {
  let $as159 = webInteger(player.sid, 1e6);
  let $as160 = webInteger(player.nid, 1e6);
  if (mapString(player, "id") !== sourceId || !$as159.valid || $as159.value < 1 || !$as160.valid || $as160.value < 1) {
    throw new Error("\u5E1D\u679C\u64AD\u653E\u5668\u4E0E\u8BF7\u6C42\u89C6\u9891\u4E0D\u7B26");
  }
  return {
    line: $as159.value,
    episode: $as160.value
  };
}
function episodePage(sourceId, line, episode) {
  return $as0 + "/index.php/vod/play/id/" + sourceId + "/sid/" + line + "/nid/" + episode + ".html";
}
function chapterOf(sourceId, line, episode, title, vip) {
  let $as161 = {
    id: host.chapterId(sourceId, line + "-" + episode),
    source: host.source,
    title: truncate(firstNonEmpty(title, "\u7B2C " + episode + " \u96C6"), 256),
    currentEpisode: episode,
    pageUrl: episodePage(sourceId, line, episode),
    referer: $as0 + "/"
  };
  if (vip) {
    $as161.vip = true;
  }
  return $as161;
}
function detailIdentity(document, sourceId, player, found) {
  if (found) {
    playerIdentity(player, sourceId);
    return;
  }
  let $as162 = htmlFirstClass(document, "video-info");
  for (let $as163 of htmlNodes($as162, node2 => htmlAttr(node2, "data-id") === sourceId)) {
    if (htmlClass($as163, "btn-favs")) {
      return;
    }
  }
  throw new Error("\u5E1D\u679C\u672A\u8FD4\u56DE\u6240\u8BF7\u6C42\u89C6\u9891\u7684\u8BE6\u60C5");
}
function parseDetail(document, pageUrl, sourceId) {
  let {
    player: $as164,
    found: $as165
  } = parsePlayer(document);
  detailIdentity(document, sourceId, $as164, $as165);
  let $as166 = 1;
  let $as167 = 1;
  if ($as165) {
    ({
      line: $as166,
      episode: $as167
    } = playerIdentity($as164, sourceId));
  }
  let $as168 = htmlFirstClass(document, "video-info");
  let $as169 = htmlFirstClass(document, "video-box");
  let $as170 = $as164 !== null && isRecord($as164.vod_data) ? $as164.vod_data : null;
  let $as171 = mapString($as170, "vod_name");
  if ($as171 === "") {
    for (let $as180 of htmlNodes($as168, tagged("h1", "h2", "h3"))) {
      $as171 = htmlText($as180);
      if ($as171 !== "") {
        break;
      }
    }
  }
  if ($as171 === "") {
    throw new Error("\u5E1D\u679C\u8BE6\u60C5\u7F3A\u5C11\u89C6\u9891\u540D\u79F0");
  }
  let $as172 = firstNonEmpty(coverAddress($as164 !== null ? $as164.poster : void 0, pageUrl), cardCover($as169, pageUrl));
  let $as173 = truncate(htmlText(htmlFirstClass($as168, "desc")), 12e3);
  let $as174 = {
    id: host.dramaId(sourceId),
    source: host.source,
    sourceId,
    title: truncate($as171, 1024),
    name: truncate($as171, 1024),
    desc: $as173,
    intro: $as173,
    cover: $as172,
    coverUrl: $as172,
    channelName: $as2,
    tags: []
  };
  let $as175 = false;
  let $as176 = tag => {
    tag = tag.trim();
    if (tag !== "" && Array.from(tag).length <= 48 && $as174.tags.length < 32 && !$as174.tags.includes(tag)) {
      $as174.tags.push(tag);
    }
  };
  mapString($as170, "vod_class").split(",").forEach($as176);
  for (let $as181 of htmlNodes(htmlFirstClass($as168, "labels"), tagged("a"))) {
    $as176(htmlText($as181));
  }
  let $as177 = [chapterOf(sourceId, $as166, $as167, "", $as175)];
  let $as178 = /* @__PURE__ */new Set([$as167]);
  let $as179 = (reference, title2) => {
    let $as182 = routeParameters(pageUrl, reference);
    let $as183 = $as182 ? $as182.values : {};
    let $as184 = webInteger($as183.sid, 1e6);
    let $as185 = webInteger($as183.nid, 1e6);
    if (!$as182 || $as182.action !== "play" || $as183.id !== sourceId || !$as184.valid || $as184.value !== $as166 || !$as185.valid || $as185.value < 1 || $as178.has($as185.value)) {
      return;
    }
    $as178.add($as185.value);
    $as177.push(chapterOf(sourceId, $as166, $as185.value, title2, $as175));
  };
  for (let $as186 of htmlNodes(document, tagged("a"))) {
    $as179(htmlAttr($as186, "href"), htmlText($as186));
  }
  $as179(mapString($as164, "link_pre"), "");
  $as179(mapString($as164, "link_next"), "");
  if ($as177.length > 1e4) {
    throw new Error("\u5E1D\u679C\u5206\u96C6\u76EE\u5F55\u8FC7\u5927");
  }
  $as177.sort((left, right) => left.currentEpisode - right.currentEpisode);
  if ($as177.length === 1) {
    $as177[0].title = "\u6B63\u7247";
  }
  $as174.totalEpisode = $as177.length;
  $as174.episodeCount = $as177.length;
  return {
    drama: $as174,
    chapters: $as177
  };
}
function issuedMedia(player, pageUrl) {
  let $as187 = mapString(player, "url");
  if ($as187 === "") {
    return "";
  }
  let $as188 = mapString(player, "encrypt");
  if ($as188 === "1" || $as188 === "2") {
    let $as191 = $as187;
    if ($as188 === "2") {
      try {
        $as191 = host.utf8Decode(host.base64Decode($as187));
      } catch ($as193) {
        throw new Error("\u5E1D\u679C\u64AD\u653E\u5730\u5740\u7F16\u7801\u65E0\u6548");
      }
    }
    let $as192 = percentDecode($as191, false);
    if ($as192 === null) {
      throw new Error("\u5E1D\u679C\u64AD\u653E\u5730\u5740\u7F16\u7801\u65E0\u6548");
    }
    $as187 = $as192;
  } else if ($as188 !== "" && $as188 !== "0") {
    throw new Error("\u5E1D\u679C\u64AD\u653E\u5730\u5740\u7F16\u7801\u5DF2\u53D8\u5316");
  }
  $as187 = resolveUrl(pageUrl, $as187);
  let $as189 = parseAddress($as187);
  if (!$as189 || !httpAddress($as187)) {
    throw new Error("\u5E1D\u679C\u64AD\u653E\u5730\u5740\u65E0\u6548");
  }
  let $as190 = $as189.path.toLowerCase();
  if (!$as190.endsWith(".m3u8") && !$as190.endsWith(".mp4")) {
    throw new Error("\u5E1D\u679C\u6682\u672A\u63D0\u4F9B\u53EF\u76F4\u63A5\u64AD\u653E\u7684\u5A92\u4F53");
  }
  return $as187;
}
function splitTopLevel(value) {
  let $as194 = [];
  let $as195 = 0;
  let $as196 = 0;
  for (let $as198 = 0; $as198 < value.length; $as198++) {
    let $as199 = value[$as198];
    if ($as199 === "(") {
      $as195++;
    } else if ($as199 === ")") {
      if ($as195 > 0) {
        $as195--;
      }
    } else if ($as199 === "+" && $as195 === 0) {
      let $as200 = value.slice($as196, $as198).trim();
      if ($as200 !== "") {
        $as194.push($as200);
      }
      $as196 = $as198 + 1;
    }
  }
  let $as197 = value.slice($as196).trim();
  if ($as197 !== "") {
    $as194.push($as197);
  }
  return $as194;
}
function evaluateDigits(text) {
  if (byteLength(text) > 4096 || /[^0-9()+\-*/% \t\r\n]/.test(text)) {
    return null;
  }
  let $as201 = 0;
  let $as202 = 0;
  let $as203 = () => {
    while ($as201 < text.length && " 	\r\n".includes(text[$as201])) {
      $as201++;
    }
  };
  let $as204;
  let $as205 = () => {
    $as203();
    let $as208 = 1;
    while ($as201 < text.length && (text[$as201] === "+" || text[$as201] === "-")) {
      if (text[$as201] === "-") {
        $as208 = -$as208;
      }
      $as201++;
      $as203();
    }
    if ($as201 >= text.length) {
      return null;
    }
    if (text[$as201] === "(") {
      if ($as202 >= 32) {
        return null;
      }
      $as202++;
      $as201++;
      let $as210 = $as204();
      $as202--;
      $as203();
      if ($as210 === null || $as201 >= text.length || text[$as201] !== ")") {
        return null;
      }
      $as201++;
      return $as208 * $as210;
    }
    let $as209 = $as201;
    while ($as201 < text.length && text[$as201] >= "0" && text[$as201] <= "9") {
      $as201++;
    }
    if ($as209 === $as201 || $as201 - $as209 > 18) {
      return null;
    }
    return $as208 * parseInt(text.slice($as209, $as201), 10);
  };
  let $as206 = () => {
    let $as211 = $as205();
    if ($as211 === null) {
      return null;
    }
    for (;;) {
      $as203();
      if ($as201 >= text.length || !"*/%".includes(text[$as201])) {
        return $as211;
      }
      let $as212 = text[$as201++];
      let $as213 = $as205();
      if ($as213 === null || $as213 === 0 && $as212 !== "*") {
        return null;
      }
      if ($as212 === "*") {
        $as211 *= $as213;
      } else if ($as212 === "/") {
        if ($as211 % $as213 !== 0) {
          return null;
        }
        $as211 = $as211 / $as213;
      } else {
        $as211 %= $as213;
      }
    }
  };
  $as204 = () => {
    let $as214 = $as206();
    if ($as214 === null) {
      return null;
    }
    for (;;) {
      $as203();
      if ($as201 >= text.length || text[$as201] !== "+" && text[$as201] !== "-") {
        return $as214;
      }
      let $as215 = text[$as201++];
      let $as216 = $as206();
      if ($as216 === null) {
        return null;
      }
      $as214 = $as215 === "+" ? $as214 + $as216 : $as214 - $as216;
    }
  };
  let $as207 = $as204();
  $as203();
  return $as207 !== null && $as201 === text.length ? $as207 : null;
}
function aaDigit(part) {
  part = part.trim();
  if (part === "") {
    return null;
  }
  if (part.includes($as17)) {
    return "u";
  }
  if (part.includes($as18)) {
    return "b";
  }
  for (let [$as218, $as219] of $as19) {
    part = part.split($as218).join($as219);
  }
  let $as217 = evaluateDigits(part);
  return $as217 === null ? null : String($as217 === 0 ? 0 : $as217);
}
function runeText(code) {
  return code >= 0 && code <= 1114111 && (code < 55296 || code > 57343) ? String.fromCodePoint(code) : "\uFFFD";
}
function decodeAaencode(raw) {
  if (raw.length > (1 << 20) / 3 && byteLength(raw) > 1 << 20) {
    return null;
  }
  let $as220 = raw.indexOf($as14);
  if ($as220 < 0) {
    return null;
  }
  let $as221 = raw.slice($as220);
  let $as222 = $as221.lastIndexOf($as15);
  if ($as222 < 0) {
    return null;
  }
  let $as223 = $as221.slice(0, $as222).split($as16);
  let $as224 = "";
  let $as225 = 0;
  for (let $as226 of $as223.slice(1)) {
    if ($as225 > 64 << 10) {
      return null;
    }
    let $as227 = "";
    for (let $as229 of splitTopLevel($as226)) {
      let $as230 = aaDigit($as229);
      if ($as230 === null) {
        return null;
      }
      $as227 += $as230;
    }
    let $as228 = null;
    if ($as227.startsWith("u") && $as227.length === 5) {
      if (!/^[+-]?[0-9a-fA-F]+$/.test($as227.slice(1))) {
        return null;
      }
      $as228 = parseInt($as227.slice(1), 16);
    } else if ($as227 !== "" && /^[0-7]+$/.test($as227)) {
      $as228 = parseInt($as227, 8);
      if ($as228 > 2147483647) {
        return null;
      }
    }
    if ($as228 !== null) {
      let $as231 = runeText($as228);
      $as224 += $as231;
      $as225 += byteLength($as231);
    }
  }
  return $as224;
}
function signedPathFromVplayer(body) {
  for (let $as232 of body.matchAll($as12)) {
    if (!$as232[1].includes($as20)) {
      continue;
    }
    let $as233 = decodeAaencode($as232[1]);
    if ($as233 === null) {
      continue;
    }
    let $as234 = $as233.match($as13);
    if ($as234) {
      return $as234[1].trim();
    }
  }
  return "";
}
function vplayerMediaPath(address) {
  let $as235 = parseAddress(address);
  if ($as235 && $as235.scheme !== "") {
    let $as236 = escapedPath($as235) || "/";
    if ($as235.query !== "") {
      $as236 += "?" + $as235.query;
    }
    return $as236;
  }
  return address;
}
function vplayerReferer() {
  return $as0.replace(/\/+$/, "") + "/addons/vplayer/";
}
function signMedia(address, pageUrl) {
  if (address.includes("sign=")) {
    return {
      address,
      signed: false
    };
  }
  let $as237 = $as0.replace(/\/+$/, "") + "/addons/vplayer/?url=" + queryEscape(vplayerMediaPath(address)) + "&jump=";
  let $as238 = host.fetchText({
    url: $as237,
    referer: $as0 + "/",
    userAgent: $as1
  }).body;
  let $as239 = signedPathFromVplayer($as238);
  if ($as239 === "") {
    return {
      address,
      signed: false
    };
  }
  let $as240 = resolveUrl(vplayerReferer(), $as239);
  let $as241 = parseAddress($as240);
  if (!$as241 || !httpAddress($as240)) {
    throw new Error("\u5E1D\u679C\u64AD\u653E\u7B7E\u540D\u5730\u5740\u65E0\u6548");
  }
  let $as242 = $as241.path.toLowerCase();
  if (!$as242.endsWith(".m3u8") && !$as242.endsWith(".mp4")) {
    throw new Error("\u5E1D\u679C\u7B7E\u540D\u540E\u672A\u8FD4\u56DE\u53EF\u64AD\u653E\u5A92\u4F53");
  }
  if (origin($as241) === "" || pageUrl === "") {
    throw new Error("\u5E1D\u679C\u64AD\u653E\u7B7E\u540D\u7F3A\u5C11\u6765\u6E90\u4FE1\u606F");
  }
  return {
    address: $as240,
    signed: true
  };
}
function mediaFromPagePath(cover, pageUrl) {
  let $as243 = parseAddress(cover);
  let $as244 = parseAddress(pageUrl);
  if (!$as243 || !$as244 || !httpAddress(cover) || origin($as243) !== origin($as244) || !$as10.test($as243.path) || !$as11.test($as243.path)) {
    return "";
  }
  return $as243.scheme + "://" + $as243.host + escapedPath($as243).replace($as11, "/1000k/index.m3u8");
}
module.exports = {
  validCategory,
  categories(force) {
    return fetchCategories(force);
  },
  catalogPage(page, category) {
    return fetchCatalogPage(page, category, "");
  },
  search(page, query) {
    return fetchCatalogPage(page, "", query);
  },
  detail(sourceId) {
    if (!$as7.test(sourceId)) {
      throw new Error("\u5E1D\u679C\u89C6\u9891 ID \u65E0\u6548");
    }
    let {
      document: $as245,
      pageUrl: $as246
    } = fetchPage(episodePage(sourceId, 1, 1));
    return parseDetail($as245, $as246, sourceId);
  },
  resolveMedia(task) {
    let $as247 = host.source + ":";
    let $as248 = task.dramaId.startsWith($as247) ? task.dramaId.slice($as247.length).trim() : "";
    let $as249 = host.chapterId($as248, "");
    if (!$as7.test($as248) || !task.chapter.id.startsWith($as249)) {
      throw new Error("\u5E1D\u679C\u64AD\u653E\u4FE1\u606F\u65E0\u6548\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5");
    }
    let $as250 = task.chapter.id.slice($as249.length).split("-");
    if ($as250.length !== 2) {
      throw new Error("\u5E1D\u679C\u64AD\u653E\u5206\u96C6\u65E0\u6548");
    }
    let $as251 = webInteger($as250[0], 1e6);
    let $as252 = webInteger($as250[1], 1e6);
    if (!$as251.valid || $as251.value < 1 || !$as252.valid || $as252.value < 1) {
      throw new Error("\u5E1D\u679C\u64AD\u653E\u5206\u96C6\u65E0\u6548");
    }
    let {
      document: $as253,
      pageUrl: $as254
    } = fetchPage(episodePage($as248, $as251.value, $as252.value));
    let {
      player: $as255,
      found: $as256
    } = parsePlayer($as253);
    detailIdentity($as253, $as248, $as255, $as256);
    let $as257 = "";
    if ($as256) {
      let $as262 = playerIdentity($as255, $as248);
      if ($as251.value !== $as262.line || $as252.value !== $as262.episode) {
        throw new Error("\u5E1D\u679C\u8FD4\u56DE\u7684\u64AD\u653E\u5730\u5740\u4E0E\u8BF7\u6C42\u5206\u96C6\u4E0D\u7B26");
      }
      let $as263 = webInteger($as255.trysee, 86400);
      if ($as263.valid && $as263.value > 0) {
        throw new Error("\u5E1D\u679C\u4EC5\u63D0\u4F9B\u8BD5\u770B\uFF0C\u6682\u672A\u53D6\u5F97\u6B63\u7247\u64AD\u653E\u5730\u5740");
      }
      $as257 = issuedMedia($as255, $as254);
    }
    if ($as257 === "") {
      if ($as251.value !== 1 || $as252.value !== 1) {
        throw new Error("\u5E1D\u679C\u672A\u63D0\u4F9B\u8BE5\u5206\u96C6\u7684\u64AD\u653E\u5730\u5740");
      }
      let $as264 = htmlFirstClass($as253, "video-box");
      let $as265 = firstNonEmpty(coverAddress($as255 !== null ? $as255.poster : void 0, $as254), cardCover($as264, $as254));
      $as257 = mediaFromPagePath($as265, $as254);
    }
    if ($as257 === "") {
      throw new Error("\u5E1D\u679C\u672A\u63D0\u4F9B\u64AD\u653E\u5730\u5740\uFF0C\u8BF7\u91CD\u8BD5\u6216\u786E\u8BA4\u7AD9\u6E90\u6743\u9650");
    }
    let $as258 = signMedia($as257, $as254);
    $as257 = $as258.address;
    let $as259 = $as258.signed || $as257.includes("sign=") ? vplayerReferer() : $as254;
    let $as260 = parseAddress($as257);
    let $as261 = {
      url: $as257,
      referer: $as259,
      credentials: {
        origin: $as260 ? origin($as260) : "",
        referer: $as259,
        userAgent: $as1
      }
    };
    return host.prepareWebMedia($as261, $as2);
  }
};
