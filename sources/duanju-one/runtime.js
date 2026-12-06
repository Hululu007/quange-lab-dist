let $as0 = "https://duanju.one";
let $as1 = "Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36";
let $as2 = "\u77ED\u5267one";
let $as3 = "tags-v1";
let $as4 = 6 * 60 * 60 * 1e3;
let $as5 = [{
  id: "free",
  name: "\u514D\u8D39"
}, {
  id: "vip",
  name: "VIP / \u79EF\u5206"
}, {
  id: "completed",
  name: "\u5DF2\u5B8C\u7ED3"
}];
function trim(value) {
  return String(value == null ? "" : value).replace(/\s+/g, " ").trim();
}
function nodeText(node) {
  if (!node) return "";
  let $as6 = node.text || "";
  let $as7 = node.children || [];
  for (let $as8 of $as7) $as6 += nodeText($as8);
  return $as6;
}
function attr(node, name) {
  if (!node || !node.attrs) return "";
  return node.attrs[name] || "";
}
function hasClass(node, name) {
  return attr(node, "class").split(/\s+/).includes(name);
}
function findAll(root, test) {
  let $as9 = [];
  if (!root) return $as9;
  let $as10 = [root];
  while ($as10.length > 0) {
    let $as11 = $as10.pop();
    if ($as11.tag && test($as11)) $as9.push($as11);
    let $as12 = $as11.children || [];
    for (let $as13 = $as12.length - 1; $as13 >= 0; $as13--) $as10.push($as12[$as13]);
  }
  return $as9;
}
function first(root, test) {
  let $as14 = findAll(root, test);
  return $as14.length > 0 ? $as14[0] : null;
}
function validSlug(value) {
  return /^[A-Za-z0-9_-]{1,160}$/.test(String(value));
}
function fetchDocument(path, query) {
  let $as15 = $as0 + path;
  if (query) $as15 += "?" + query;
  let $as16 = Math.min(Math.max(host.retries(), 1), 3);
  let $as17 = null;
  for (let $as18 = 0; $as18 < $as16; $as18++) {
    try {
      return host.fetch({
        url: $as15,
        headers: {
          "User-Agent": $as1,
          Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
          "Accept-Language": "zh-CN,zh;q=0.9",
          Referer: $as0 + "/"
        },
        timeoutMs: 2e4,
        limit: 4 << 20
      }).body;
    } catch ($as19) {
      if ($as19.backoff || $as19.status >= 400) {
        throw $as19;
      }
      $as17 = $as19;
    }
  }
  throw $as17;
}
function tagSlugFromHref(href) {
  let $as20 = href;
  if (!/^[a-z][a-z0-9+.-]*:/i.test($as20)) {
    $as20 = $as0 + ($as20.startsWith("/") ? "" : "/") + $as20;
  }
  let $as21;
  try {
    $as21 = host.parseUrl($as20);
  } catch ($as23) {
    return "";
  }
  let $as22 = /^\/tag\/([A-Za-z0-9_-]{1,80})\/?$/.exec($as21.path);
  return $as22 ? $as22[1] : "";
}
function loadTagCategories() {
  let $as24 = host.cacheGet($as3);
  if ($as24 && Array.isArray($as24.items)) {
    return $as24.items;
  }
  let $as25 = [];
  try {
    let $as26 = host.parseHtml(fetchDocument("/"));
    let $as27 = first($as26, node => hasClass(node, "tag-strip"));
    if ($as27) {
      for (let $as28 of findAll($as27, node => node.tag === "a")) {
        let $as29 = tagSlugFromHref(attr($as28, "href"));
        if ($as29 === "") continue;
        let $as30 = trim($as28.text);
        if ($as30 === "") {
          $as30 = trim(nodeText($as28)).replace(/\s*\d+$/, "");
        }
        if ($as30 === "" || Array.from($as30).length > 24) continue;
        if (!$as25.some(entry => entry.slug === $as29)) {
          $as25.push({
            slug: $as29,
            name: $as30
          });
        }
      }
    }
  } catch ($as31) {
    host.log("\u8BFB\u53D6" + $as2 + "\u6807\u7B7E\u5931\u8D25\uFF1A" + $as31.message);
  }
  if ($as25.length > 0) {
    host.cacheSet($as3, {
      items: $as25
    }, $as4);
  }
  return $as25;
}
function categories() {
  return $as5.concat(loadTagCategories().map(entry => ({
    id: "tag:" + entry.slug,
    name: entry.name
  })));
}
function validCategory(category) {
  if (category === "") return true;
  if ($as5.some(entry => entry.id === category)) return true;
  return /^tag:[A-Za-z0-9_-]{1,80}$/.test(category);
}
function slugFromHref(href) {
  let $as32 = href;
  if (!/^[a-z][a-z0-9+.-]*:/i.test($as32)) {
    $as32 = $as0 + ($as32.startsWith("/") ? "" : "/") + $as32;
  }
  let $as33;
  try {
    $as33 = host.parseUrl($as32);
  } catch ($as35) {
    return "";
  }
  let $as34 = /^\/drama\/([A-Za-z0-9_-]{1,160})\/?$/.exec($as33.path);
  return $as34 ? $as34[1] : "";
}
function coverAddress(value) {
  let $as36 = trim(value);
  if ($as36 === "") return "";
  let $as37 = $as36;
  if ($as37.startsWith("//")) {
    $as37 = "https:" + $as37;
  } else if ($as37.startsWith("/")) {
    $as37 = $as0 + $as37;
  }
  try {
    let $as38 = host.parseUrl($as37);
    return $as38.scheme === "https" || $as38.scheme === "http" ? $as38.href : "";
  } catch ($as39) {
    return "";
  }
}
function parseCard(card) {
  let $as40 = slugFromHref(attr(card, "href"));
  if (!$as40) return null;
  let $as41 = first(card, node => node.tag === "img");
  let $as42 = first(card, node => node.tag === "h2");
  let $as43 = trim(nodeText($as42));
  if ($as43 === "") $as43 = trim(attr($as41, "alt")).replace(/封面$/, "");
  if ($as43 === "") return null;
  let $as44 = 0;
  let $as45 = first(card, node => hasClass(node, "episode-count"));
  let $as46 = /(\d+)\s*集/.exec(nodeText($as45));
  if ($as46) $as44 = parseInt($as46[1], 10);
  let $as47 = [];
  for (let $as51 of findAll(card, node => node.tag === "span")) {
    if (hasClass($as51, "badge") || hasClass($as51, "episode-count")) continue;
    let $as52 = trim(nodeText($as51));
    if ($as52 !== "" && !$as47.includes($as52)) $as47.push($as52);
  }
  let $as48 = first(card, node => hasClass(node, "badge"));
  let $as49 = coverAddress(attr($as41, "src"));
  let $as50 = $as48 !== null && (hasClass($as48, "paid") || hasClass($as48, "vip"));
  return {
    id: host.dramaId($as40),
    source: host.source,
    sourceId: $as40,
    title: $as43,
    name: $as43,
    cover: $as49,
    coverUrl: $as49,
    totalEpisode: $as44,
    episodeCount: $as44,
    category: $as47.length > 0 ? $as47[0] : "",
    channelName: $as2,
    tags: $as47,
    vip: $as50
  };
}
function parseList(body) {
  let $as53 = host.parseHtml(body);
  let $as54 = first($as53, node => hasClass(node, "drama-grid"));
  if (!$as54) {
    throw new Error($as2 + "\u8FD4\u56DE\u7684\u76EE\u5F55\u9875\u9762\u683C\u5F0F\u65E0\u6548\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
  }
  let $as55 = [];
  let $as56 = /* @__PURE__ */new Set();
  for (let $as59 of findAll($as54, node => node.tag === "a" && hasClass(node, "drama-card"))) {
    let $as60 = parseCard($as59);
    if (!$as60 || $as56.has($as60.sourceId)) continue;
    $as56.add($as60.sourceId);
    $as55.push($as60);
  }
  let $as57 = first($as53, node => hasClass(node, "pagination"));
  let $as58 = $as57 !== null && first($as57, node => node.tag === "a" && attr(node, "rel").split(/\s+/).includes("next")) !== null;
  return {
    items: $as55,
    hasMore: $as58
  };
}
function categoryQuery(page, category) {
  let $as61 = [];
  if (category === "free" || category === "vip" || category === "completed") {
    $as61.push("filter=" + category);
  }
  if (page > 1) $as61.push("page=" + page);
  return $as61.join("&");
}
function parseChapterLinks(root) {
  let $as62 = [];
  let $as63 = /* @__PURE__ */new Set();
  let $as64 = (href, title, vip, order) => {
    let $as66 = /^\/drama\/[A-Za-z0-9_-]+\/ep\/(\d+)\/?$/.exec(href);
    let $as67 = "";
    if ($as66) {
      $as67 = "ep/" + $as66[1];
    } else {
      $as66 = /^\/drama\/[A-Za-z0-9_-]+\/special\/([A-Za-z0-9_-]+)\/?$/.exec(href);
      if (!$as66) return;
      $as67 = "special/" + $as66[1];
    }
    if ($as63.has($as67)) return;
    $as63.add($as67);
    $as62.push({
      key: $as67,
      title,
      vip,
      order
    });
  };
  for (let $as68 of findAll(root, node => node.tag === "section" && hasClass(node, "series-episodes"))) {
    if (hasClass($as68, "specials")) continue;
    for (let $as69 of findAll($as68, node => node.tag === "a" && /\/ep\/\d+\/?$/.test(attr(node, "href")))) {
      let $as70 = trim(nodeText(first($as69, node => node.tag === "b")));
      let $as71 = trim(nodeText(first($as69, node => node.tag === "small")));
      let $as72 = parseInt($as70, 10);
      $as64(attr($as69, "href").replace($as0, ""), "\u7B2C " + ($as72 > 0 ? $as72 : $as70) + " \u96C6", hasClass($as69, "episode-paid") || $as71.includes("\u9700\u6743\u76CA"), $as72 > 0 ? $as72 : $as62.length + 1);
    }
  }
  let $as65 = 0;
  for (let $as73 of $as62) {
    if ($as73.order > $as65) $as65 = $as73.order;
  }
  for (let $as74 of findAll(root, node => node.tag === "section" && hasClass(node, "series-episodes") && hasClass(node, "specials"))) {
    for (let $as75 of findAll($as74, node => node.tag === "a" && attr(node, "href").includes("/special/"))) {
      let $as76 = trim(nodeText(first($as75, node => node.tag === "b")));
      let $as77 = trim(nodeText(first($as75, node => node.tag === "small")));
      $as65 += 1;
      $as64(attr($as75, "href").replace($as0, ""), $as76 !== "" ? $as76 : "\u7279\u8F91 " + $as65, hasClass($as75, "episode-paid") || $as77.includes("\u9700\u6743\u76CA"), $as65);
    }
  }
  return $as62;
}
module.exports = {
  validCategory,
  categories,
  catalogPage(page, category) {
    if (!Number.isInteger(page) || page < 1 || page > 1e3) {
      throw new Error($as2 + "\u76EE\u5F55\u9875\u7801\u65E0\u6548");
    }
    if (!validCategory(category)) {
      throw new Error($as2 + "\u5185\u5BB9\u5206\u7C7B\u65E0\u6548");
    }
    let $as78 = category === "" ? "all" : category;
    if ($as78.startsWith("tag:")) {
      if (page > 1) return {
        items: [],
        hasMore: false
      };
      return parseList(fetchDocument("/tag/" + encodeURIComponent($as78.slice(4))));
    }
    return parseList(fetchDocument("/", categoryQuery(page, $as78)));
  },
  search(page, query) {
    if (!Number.isInteger(page) || page < 1 || page > 1e3) {
      throw new Error($as2 + "\u641C\u7D22\u9875\u7801\u65E0\u6548");
    }
    let $as79 = trim(query);
    if ($as79 === "") return {
      items: [],
      hasMore: false
    };
    if (Array.from($as79).length > 100) {
      throw new Error($as2 + "\u641C\u7D22\u5173\u952E\u8BCD\u8FC7\u957F");
    }
    let $as80 = ["q=" + encodeURIComponent($as79)];
    if (page > 1) $as80.push("page=" + page);
    return parseList(fetchDocument("/", $as80.join("&")));
  },
  detail(sourceId) {
    if (!validSlug(sourceId)) {
      throw new Error($as2 + "\u5267\u96C6 ID \u65E0\u6548");
    }
    let $as81 = host.parseHtml(fetchDocument("/drama/" + encodeURIComponent(sourceId)));
    let $as82 = first($as81, node => hasClass(node, "series-watch-heading"));
    let $as83 = trim(nodeText($as82 ? first($as82, node => node.tag === "h1") : null));
    if ($as83 === "") {
      $as83 = trim(attr(first($as81, node => node.tag === "meta" && attr(node, "property") === "og:title"), "content"));
    }
    if ($as83 === "") {
      throw new Error($as2 + "\u5267\u96C6\u8BE6\u60C5\u683C\u5F0F\u65E0\u6548");
    }
    let $as84 = trim(nodeText(first($as81, node => hasClass(node, "drama-description-content")))).slice(0, 12e3);
    let $as85 = [];
    let $as86 = first($as81, node => hasClass(node, "series-tags"));
    if ($as86) {
      for (let $as90 of findAll($as86, node => node.tag === "a")) {
        let $as91 = trim(nodeText($as90));
        if ($as91 !== "" && !$as85.includes($as91)) $as85.push($as91);
      }
    }
    let $as87 = coverAddress(attr(first($as81, node => node.tag === "video" && attr(node, "poster") !== ""), "poster"));
    if ($as87 === "") {
      $as87 = coverAddress(attr(first($as81, node => node.tag === "meta" && attr(node, "property") === "og:image"), "content"));
    }
    let $as88 = [];
    for (let $as92 of parseChapterLinks($as81)) {
      $as88.push({
        id: host.chapterId(sourceId, $as92.key),
        source: host.source,
        title: $as92.title,
        currentEpisode: $as92.order,
        videoUrl: "duanju-one-play://" + encodeURIComponent($as92.key),
        vip: $as92.vip,
        referer: $as0 + "/"
      });
    }
    if ($as88.length === 0) {
      throw new Error($as2 + "\u672A\u8FD4\u56DE\u53EF\u7528\u7684\u5206\u96C6\u76EE\u5F55");
    }
    $as88.sort((left, right) => left.currentEpisode - right.currentEpisode);
    let $as89 = {
      id: host.dramaId(sourceId),
      source: host.source,
      sourceId,
      title: $as83,
      name: $as83,
      desc: $as84,
      intro: $as84,
      cover: $as87,
      coverUrl: $as87,
      totalEpisode: $as88.length,
      episodeCount: $as88.length,
      category: $as85.length > 0 ? $as85[0] : "",
      channelName: $as2,
      tags: $as85
    };
    return {
      drama: $as89,
      chapters: $as88
    };
  },
  resolveMedia(task) {
    let $as93 = host.source + ":";
    let $as94 = String(task.dramaId || "");
    let $as95 = $as94.startsWith($as93) ? $as94.slice($as93.length).trim() : "";
    if (!validSlug($as95)) {
      throw new Error($as2 + "\u64AD\u653E\u5267\u96C6\u4FE1\u606F\u65E0\u6548\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5");
    }
    let $as96 = host.chapterId($as95, "");
    let $as97 = String(task.chapter && task.chapter.id || "");
    if (!$as97.startsWith($as96)) {
      throw new Error($as2 + "\u64AD\u653E\u5206\u96C6\u4FE1\u606F\u65E0\u6548\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5");
    }
    let $as98 = $as97.slice($as96.length);
    if (!/^(ep\/\d{1,6}|special\/[A-Za-z0-9_-]{1,64})$/.test($as98)) {
      throw new Error($as2 + "\u5206\u96C6\u5730\u5740\u65E0\u6548");
    }
    let $as99 = "/drama/" + encodeURIComponent($as95) + "/" + $as98.split("/").map(part => encodeURIComponent(part)).join("/");
    let $as100 = host.parseHtml(fetchDocument($as99));
    let $as101 = first($as100, node => node.tag === "video" && attr(node, "data-public-media-url") !== "");
    let $as102 = $as101 ? attr($as101, "data-public-media-url").replace(/&amp;/g, "&") : "";
    if ($as102 === "") {
      if (first($as100, node => attr(node, "data-player-can-watch") === "0")) {
        throw new Error($as2 + "\u672C\u96C6\u9700\u8981 VIP \u6216\u79EF\u5206\u89C2\u770B\uFF0C\u6682\u65E0\u53EF\u7528\u7684\u514D\u8D39\u64AD\u653E\u5730\u5740");
      }
      throw new Error($as2 + "\u672C\u96C6\u6682\u65E0\u53EF\u7528\u7684\u64AD\u653E\u5730\u5740\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
    }
    let $as103 = null;
    try {
      $as103 = host.parseUrl($as102);
    } catch ($as105) {
      $as103 = null;
    }
    if (!$as103 || $as103.scheme !== "https" && $as103.scheme !== "http" || !/(^|\.)duanju\.one$/.test($as103.hostname)) {
      throw new Error($as2 + "\u64AD\u653E\u5730\u5740\u65E0\u6548");
    }
    let $as104 = /\.m3u8(?:$|\?)/i.test($as103.path);
    return {
      url: $as103.href,
      format: $as104 ? "hls" : "mp4",
      referer: $as0 + $as99
    };
  }
};
