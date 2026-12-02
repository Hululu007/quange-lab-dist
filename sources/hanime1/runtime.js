let $as0 = "https://hanime1.me";
let $as1 = "Hanime1";
let $as2 = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
function attr(node, name) {
  return node && node.attrs ? node.attrs[name] || "" : "";
}
function hasClass(node, name) {
  return attr(node, "class").split(/\s+/).includes(name);
}
function select(root, matches) {
  let $as3 = [];
  let $as4 = root ? [root] : [];
  while ($as4.length > 0) {
    let $as5 = $as4.pop();
    if (matches($as5)) {
      $as3.push($as5);
    }
    let $as6 = $as5.children || [];
    for (let $as7 = $as6.length - 1; $as7 >= 0; $as7--) {
      $as4.push($as6[$as7]);
    }
  }
  return $as3;
}
function text(node) {
  if (!node || node.tag === "script" || node.tag === "style") {
    return "";
  }
  return (node.text || "") + (node.children || []).map(text).join("");
}
function clean(value) {
  return String(value || "").replace(/\s+/g, " ").trim();
}
function httpUrl(raw, base) {
  if (typeof raw !== "string" || raw.trim() === "" || raw.length > 8192) {
    return null;
  }
  try {
    let $as8 = host.parseUrl(host.resolveUrl(base || $as0 + "/", raw.trim()));
    return ($as8.scheme === "https" || $as8.scheme === "http") && $as8.hostname && !$as8.userInfo ? $as8 : null;
  } catch ($as9) {
    return null;
  }
}
function siteUrl(raw, base) {
  let $as10 = httpUrl(raw, base);
  return $as10 && $as10.scheme === "https" && (!$as10.port || $as10.port === "443") && ["hanime1.me", "www.hanime1.me"].includes($as10.hostname.toLowerCase()) ? $as10 : null;
}
function queryValue(query, name) {
  for (let $as11 of String(query || "").split("&")) {
    let $as12 = $as11.indexOf("=");
    try {
      let $as13 = decodeURIComponent(($as12 < 0 ? $as11 : $as11.slice(0, $as12)).replace(/\+/g, " "));
      if ($as13 === name) {
        return decodeURIComponent(($as12 < 0 ? "" : $as11.slice($as12 + 1)).replace(/\+/g, " "));
      }
    } catch ($as14) {
      return "";
    }
  }
  return "";
}
function numericId(value) {
  return typeof value === "string" && /^[1-9][0-9]{0,19}$/.test(value);
}
function videoId(raw) {
  let $as15 = siteUrl(raw);
  let $as16 = $as15 && $as15.path === "/watch" ? queryValue($as15.query, "v") : "";
  return numericId($as16) ? $as16 : "";
}
function watchUrl(id) {
  if (!numericId(id)) {
    throw new Error("Hanime1 \u89C6\u9891 ID \u65E0\u6548");
  }
  return $as0 + "/watch?v=" + id;
}
function genreValue(category) {
  if (typeof category !== "string" || !category.startsWith("genre:") || category.length > 800) {
    return "";
  }
  try {
    let $as17 = decodeURIComponent(category.slice(6));
    return $as17.length > 0 && $as17.length <= 80 && !/[\x00-\x1f\x7f]/.test($as17) && "genre:" + encodeURIComponent($as17) === category ? $as17 : "";
  } catch ($as18) {
    return "";
  }
}
function validCategory(category) {
  return category === "" || genreValue(category) !== "";
}
function fetchPage(address, noCache) {
  let $as19 = host.fetchText({
    url: address,
    referer: $as0 + "/",
    userAgent: $as2,
    noCache: noCache === true
  });
  let $as20 = siteUrl(address);
  let $as21 = siteUrl($as19.url || address);
  if (!$as21 || $as21.path !== $as20.path) {
    throw new Error("Hanime1 \u9875\u9762\u53D1\u751F\u8DF3\u8F6C\uFF0C\u8BF7\u5728\u7AD9\u70B9\u786E\u8BA4\u8BBF\u95EE\u6743\u9650");
  }
  for (let $as22 of ["v", "query", "genre", "page"]) {
    let $as23 = queryValue($as20.query, $as22) || ($as22 === "page" ? "1" : "");
    let $as24 = queryValue($as21.query, $as22) || ($as22 === "page" ? "1" : "");
    if ($as23 !== $as24) {
      throw new Error("Hanime1 \u8FD4\u56DE\u7684\u9875\u9762\u4E0E\u8BF7\u6C42\u4E0D\u4E00\u81F4");
    }
  }
  return host.parseHtml($as19.body);
}
function categories(force) {
  let $as25 = fetchPage($as0 + "/search", force);
  let $as26 = [];
  let $as27 = /* @__PURE__ */new Set();
  for (let $as28 of select($as25, node => node.tag === "a" && (hasClass(node, "nav-desktop-items") || hasClass(node, "home-genre-tabs")))) {
    let $as29 = siteUrl(attr($as28, "href"));
    let $as30 = $as29 && $as29.path === "/search" ? queryValue($as29.query, "genre") : "";
    let $as31 = "genre:" + encodeURIComponent($as30);
    if (genreValue($as31) === "" || $as27.has($as31)) {
      continue;
    }
    $as27.add($as31);
    $as26.push({
      id: $as31,
      name: $as30
    });
  }
  if ($as26.length === 0) {
    throw new Error("Hanime1 \u672A\u8FD4\u56DE\u53EF\u8BC6\u522B\u7684\u5206\u7C7B\uFF0C\u8BF7\u786E\u8BA4\u9875\u9762\u7ED3\u6784\u6216\u8BBF\u95EE\u6743\u9650");
  }
  return $as26;
}
function drama(id, title, cover, intro) {
  return {
    id: host.dramaId(id),
    source: host.source,
    sourceId: id,
    title,
    name: title,
    cover,
    coverUrl: cover,
    intro: intro || "",
    desc: intro || "",
    channelName: $as1,
    totalEpisode: 1,
    episodeCount: 1
  };
}
function coverUrl(raw) {
  let $as32 = httpUrl(raw);
  return $as32 ? $as32.href : "";
}
function listing(page, params) {
  if (!Number.isInteger(page) || page < 1 || page > 1e5) {
    throw new Error("Hanime1 \u9875\u7801\u65E0\u6548");
  }
  let $as33 = Object.assign({}, params, {
    page: String(page)
  });
  let $as34 = $as0 + "/search?" + Object.keys($as33).map(key => encodeURIComponent(key) + "=" + encodeURIComponent($as33[key])).join("&");
  let $as35 = fetchPage($as34, false);
  let $as36 = select($as35, node => attr(node, "id") === "home-rows-wrapper" && hasClass(node, "search-rows-wrapper"))[0];
  if (!$as36) {
    throw new Error("Hanime1 \u672A\u8FD4\u56DE\u641C\u7D22\u5217\u8868\uFF0C\u8BF7\u786E\u8BA4\u9875\u9762\u7ED3\u6784\u6216\u8BBF\u95EE\u6743\u9650");
  }
  let $as37 = [];
  let $as38 = /* @__PURE__ */new Set();
  let $as39 = select($as36, node => hasClass(node, "video-item-container") || node.tag === "a" && (node.children || []).some(child => hasClass(child, "home-rows-videos-div") && hasClass(child, "search-videos")));
  for (let $as41 of $as39) {
    let $as42 = $as41.tag === "a";
    let $as43 = $as42 ? $as41 : select($as41, node => node.tag === "a" && hasClass(node, "video-link") && videoId(attr(node, "href")) !== "")[0];
    let $as44 = videoId(attr($as43, "href"));
    if ($as44 === "" || $as38.has($as44)) {
      continue;
    }
    let $as45 = select($as43, node => hasClass(node, $as42 ? "home-rows-videos-title" : "title"))[0];
    let $as46 = clean(text($as45)) || clean(attr($as41, "title"));
    if (!$as46) {
      throw new Error("Hanime1 \u89C6\u9891\u5361\u7247\u7F3A\u5C11\u6807\u9898\uFF0C\u8BF7\u786E\u8BA4\u9875\u9762\u7ED3\u6784");
    }
    let $as47 = select($as43, node => node.tag === "img" && ($as42 || hasClass(node, "main-thumb")))[0];
    let $as48 = coverUrl(attr($as47, "data-src")) || coverUrl(attr($as47, "data-original")) || coverUrl(attr($as47, "src"));
    $as38.add($as44);
    $as37.push(drama($as44, $as46, $as48));
  }
  let $as40 = false;
  for (let $as49 of select($as35, node => node.tag === "a" && hasClass(node, "page-link"))) {
    let $as50 = siteUrl(attr($as49, "href"), $as34);
    if (!$as50 || $as50.path !== "/search" || queryValue($as50.query, "query") !== (params.query || "") || queryValue($as50.query, "genre") !== (params.genre || "")) {
      continue;
    }
    let $as51 = queryValue($as50.query, "page");
    if (/^[1-9][0-9]{0,5}$/.test($as51) && Number($as51) > page) {
      $as40 = true;
    }
  }
  if ($as37.length === 0 && ($as40 || select($as36, node => node.tag === "a" && videoId(attr(node, "href")) !== "").length > 0)) {
    throw new Error("Hanime1 \u5217\u8868\u4E2D\u5B58\u5728\u89C6\u9891\u6216\u4E0B\u4E00\u9875\uFF0C\u4F46\u672A\u89E3\u6790\u5230\u6709\u6548\u5361\u7247");
  }
  return {
    items: $as37,
    hasMore: $as40
  };
}
function catalogPage(page, category) {
  if (!validCategory(category)) {
    throw new Error("Hanime1 \u5206\u7C7B\u65E0\u6548");
  }
  return listing(page, category === "" ? {} : {
    genre: genreValue(category)
  });
}
function search(page, query) {
  let $as52 = clean(query);
  if (!$as52) {
    return {
      items: [],
      hasMore: false
    };
  }
  if ($as52.length > 200 || /[\x00-\x1f\x7f]/.test($as52)) {
    throw new Error("Hanime1 \u641C\u7D22\u8BCD\u65E0\u6548");
  }
  return listing(page, {
    query: $as52
  });
}
function detailPage(id) {
  let $as53 = fetchPage(watchUrl(id), true);
  let $as54 = {};
  for (let $as58 of select($as53, entry => entry.tag === "meta")) {
    let $as59 = attr($as58, "property") || attr($as58, "name");
    if ($as59.startsWith("og:")) {
      $as54[$as59] = attr($as58, "content");
    }
  }
  if (videoId($as54["og:url"]) !== id) {
    throw new Error("Hanime1 \u8BE6\u60C5\u4E0E\u8BF7\u6C42\u7684\u89C6\u9891 ID \u4E0D\u4E00\u81F4");
  }
  let $as55 = select($as53, node => node.tag === "video" && attr(node, "id") === "player")[0];
  let $as56 = select($as53, node => attr(node, "id") === "shareBtn-title")[0];
  let $as57 = clean(text($as56)) || clean($as54["og:title"]);
  if (!$as55 || !$as57) {
    throw new Error("Hanime1 \u8BE6\u60C5\u7F3A\u5C11\u64AD\u653E\u5668\u6216\u6807\u9898\uFF0C\u8BF7\u5728\u7AD9\u70B9\u786E\u8BA4\u8BBF\u95EE\u6743\u9650");
  }
  return {
    player: $as55,
    metadata: $as54,
    title: $as57
  };
}
function detail(sourceId) {
  let $as60 = detailPage(sourceId);
  let $as61 = coverUrl($as60.metadata["og:image"]) || coverUrl(attr($as60.player, "poster"));
  return {
    drama: drama(sourceId, $as60.title, $as61, clean($as60.metadata["og:description"])),
    chapters: [{
      id: host.chapterId(sourceId, "1"),
      source: host.source,
      title: "\u6B63\u7247",
      currentEpisode: 1,
      videoUrl: watchUrl(sourceId),
      referer: $as0 + "/"
    }]
  };
}
function resolveMedia(task) {
  let $as62 = host.source + ":";
  let $as63 = typeof task.dramaId === "string" && task.dramaId.startsWith($as62) ? task.dramaId.slice($as62.length) : "";
  if (!numericId($as63) || !task.chapter || videoId(task.chapter.videoUrl) !== $as63) {
    throw new Error("Hanime1 \u64AD\u653E\u4EFB\u52A1\u4E0E\u89C6\u9891 ID \u4E0D\u4E00\u81F4\uFF0C\u8BF7\u91CD\u65B0\u83B7\u53D6\u8BE6\u60C5");
  }
  let $as64 = detailPage($as63);
  let $as65 = Number($as64.metadata["og:video:duration"]);
  let $as66 = Number.isFinite($as65) && $as65 > 0 && $as65 <= 86400 ? Math.round($as65 * 1e3) : 0;
  let $as67 = [];
  let $as68 = /* @__PURE__ */new Set();
  for (let $as69 of select($as64.player, node => node.tag === "source")) {
    let $as70 = httpUrl(attr($as69, "src"));
    if (!$as70 || $as70.scheme !== "https" || $as70.hostname.toLowerCase() !== "vdownload.hembed.com" || $as70.port && $as70.port !== "443" || attr($as69, "type").toLowerCase() !== "video/mp4" || !/\.mp4$/i.test($as70.path) || $as68.has($as70.href)) {
      continue;
    }
    let $as71 = attr($as69, "size");
    let $as72 = /^[1-9][0-9]{1,3}$/.test($as71) ? Number($as71) : 0;
    $as68.add($as70.href);
    $as67.push({
      url: $as70.href,
      referer: $as0 + "/",
      quality: $as72,
      durationMs: $as66
    });
  }
  if ($as67.length === 0) {
    throw new Error("Hanime1 \u672A\u8FD4\u56DE\u652F\u6301\u7684 MP4 \u5730\u5740\uFF0C\u8BF7\u786E\u8BA4\u8BBF\u95EE\u6743\u9650\u6216\u5A92\u4F53\u57DF\u540D\u662F\u5426\u53D8\u5316");
  }
  $as67.sort((left, right) => right.quality - left.quality);
  return Object.assign({}, $as67[0], {
    variants: $as67
  });
}
module.exports = {
  validCategory,
  categories,
  catalogPage,
  search,
  detail,
  resolveMedia
};
