let $as0 = "https://www2.ikanbot.com";
let $as1 = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";
let $as2 = 36;
let $as3 = 40;
let $as4 = 10 * 60 * 1e3;
let $as5 = [{
  id: "movie-\u70ED\u95E8",
  name: "\u70ED\u95E8\u7535\u5F71"
}, {
  id: "tv-\u70ED\u95E8",
  name: "\u70ED\u95E8\u5267\u96C6"
}, {
  id: "tv-\u56FD\u4EA7\u5267",
  name: "\u56FD\u4EA7\u5267"
}, {
  id: "tv-\u65E5\u5267",
  name: "\u65E5\u5267"
}, {
  id: "tv-\u97E9\u5267",
  name: "\u97E9\u5267"
}, {
  id: "tv-\u7F8E\u5267",
  name: "\u7F8E\u5267"
}, {
  id: "tv-\u82F1\u5267",
  name: "\u82F1\u5267"
}, {
  id: "tv-\u6E2F\u5267",
  name: "\u6E2F\u5267"
}, {
  id: "tv-\u65E5\u672C\u52A8\u753B",
  name: "\u65E5\u672C\u52A8\u753B"
}, {
  id: "tv-\u7EFC\u827A",
  name: "\u7EFC\u827A"
}, {
  id: "tv-\u7EAA\u5F55\u7247",
  name: "\u7EAA\u5F55\u7247"
}];
function trim(value) {
  return String(value == null ? "" : value).replace(/\s+/g, " ").trim();
}
function nodeText(node) {
  if (!node) return "";
  var out = node.text || "";
  var children = node.children || [];
  for (var i = 0; i < children.length; i++) out += nodeText(children[i]);
  return out;
}
function attr(node, name) {
  if (!node || !node.attrs) return "";
  return node.attrs[name] || "";
}
function hasClass(node, name) {
  var value = attr(node, "class");
  if (!value) return false;
  var parts = value.split(/\s+/);
  for (var i = 0; i < parts.length; i++) {
    if (parts[i] === name) return true;
  }
  return false;
}
function findAll(root, test) {
  var found = [];
  if (!root) return found;
  var stack = [root];
  while (stack.length > 0) {
    var node = stack.pop();
    if (node.tag && test(node)) found.push(node);
    var children = node.children || [];
    for (var i = children.length - 1; i >= 0; i--) stack.push(children[i]);
  }
  return found;
}
function first(root, test) {
  var all = findAll(root, test);
  return all.length > 0 ? all[0] : null;
}
function byClass(node, name) {
  return first(node, function (item) {
    return hasClass(item, name);
  });
}
function clean(text) {
  var value = String(text == null ? "" : text).replace(/<[^>]+>/g, "");
  value = value.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ").replace(/&#(\d+);/g, function (all, code) {
    return String.fromCharCode(Number(code) || 0);
  });
  return trim(value.replace(/\u3000/g, " "));
}
function fixUrl(raw) {
  var value = trim(raw);
  if (!value) return "";
  if (value.indexOf("//") === 0) value = "https:" + value;
  if (value.indexOf("http") !== 0) return "";
  return value.replace(/^(https?:\/\/)img9\.doubanio\.com\//i, "$1img3.doubanio.com/");
}
function numericId(value) {
  var text = trim(value);
  return /^\d{1,12}$/.test(text) && Number(text) > 0;
}
function categoryName(id) {
  for (var i = 0; i < $as5.length; i++) {
    if ($as5[i].id === id) return $as5[i].name;
  }
  return "";
}
function validCategory(category) {
  var value = category == null ? "" : String(category).trim();
  if (value === "") return true;
  if (value.length > 32 || /[|/\\\x00\r\n]/.test(value)) return false;
  return categoryName(value) !== "";
}
function kindOf(category) {
  return String(category || "").indexOf("movie-") === 0 ? "\u7535\u5F71" : "\u5267\u96C6";
}
function getPage(url, referer) {
  var full = String(url).indexOf("http") === 0 ? url : $as0 + url;
  var response = host.fetchText({
    url: full,
    referer: referer || $as0 + "/",
    userAgent: $as1
  });
  return {
    body: response.body,
    url: response.url || full,
    root: host.parseHtml(response.body)
  };
}
function parseCards(root, category) {
  var items = [];
  var seen = {};
  var cards = findAll(root, function (node) {
    return hasClass(node, "item");
  });
  for (var i = 0; i < cards.length; i++) {
    var card = cards[i];
    var matched = /^\/play\/(\d+)/.exec(attr(card, "href"));
    if (!matched || !numericId(matched[1])) continue;
    var id = matched[1];
    if (seen[id]) continue;
    var image = first(card, function (node) {
      return node.tag === "img";
    });
    var title = image ? clean(attr(image, "alt")) : "";
    if (!title) {
      var paragraph = first(card, function (node) {
        return node.tag === "p";
      });
      title = paragraph ? clean(nodeText(paragraph)) : "";
    }
    if (!title) continue;
    seen[id] = true;
    items.push({
      id: host.dramaId(id),
      source: host.source,
      sourceId: id,
      title,
      name: title,
      cover: image ? fixUrl(attr(image, "data-src") || attr(image, "src")) : "",
      categoryName: kindOf(category),
      channelName: "\u7231\u770B\u673A\u5668\u4EBA"
    });
    if (items.length > 500) break;
  }
  return items;
}
function parseSearchCards(root) {
  var items = [];
  var seen = {};
  var blocks = findAll(root, function (node) {
    return hasClass(node, "media");
  });
  for (var i = 0; i < blocks.length; i++) {
    var block = blocks[i];
    var link = first(block, function (node) {
      return node.tag === "a" && /^\/play\/(\d+)/.test(attr(node, "href")) && hasClass(node, "title-text");
    });
    if (!link) continue;
    var matched = /^\/play\/(\d+)/.exec(attr(link, "href"));
    if (!matched || !numericId(matched[1])) continue;
    var id = matched[1];
    if (seen[id]) continue;
    var title = clean(nodeText(link));
    var image = first(block, function (node) {
      return node.tag === "img";
    });
    if (!title && image) title = clean(attr(image, "alt"));
    if (!title) continue;
    seen[id] = true;
    var label = byClass(block, "label");
    var small = byClass(block, "small");
    items.push({
      id: host.dramaId(id),
      source: host.source,
      sourceId: id,
      title,
      name: title,
      cover: image ? fixUrl(attr(image, "data-src") || attr(image, "src")) : "",
      categoryName: "\u5267\u96C6",
      remark: label ? clean(nodeText(label)).slice(0, 64) : "",
      desc: small ? clean(nodeText(small)).slice(0, 512) : "",
      channelName: "\u7231\u770B\u673A\u5668\u4EBA"
    });
    if (items.length > 100) break;
  }
  return items;
}
function pageCount(body, page, count) {
  var maxPage = page;
  var pattern = /-p-(\d+)\.html/g;
  var matched;
  while ((matched = pattern.exec(body)) !== null) {
    var value = Number(matched[1]);
    if (value > maxPage && value < 1e5) maxPage = value;
  }
  if (maxPage > page) return maxPage;
  return count >= $as2 ? page + 1 : page;
}
function signToken(currentId, token) {
  var cid = String(currentId || "");
  var eToken = String(token || "");
  if (cid.length < 4 || eToken.length < 16) return "";
  var tail = cid.slice(cid.length - 4);
  var rest = eToken;
  var out = "";
  for (var i = 0; i < tail.length; i++) {
    var digit = Number(tail.charAt(i));
    if (!isFinite(digit)) return "";
    var start = digit % 3 + 1;
    if (start + 8 > rest.length) return "";
    out += rest.slice(start, start + 8);
    rest = rest.slice(start + 8);
  }
  return out;
}
function splitEpisodes(raw) {
  var pairs = [];
  var parts = String(raw || "").split("#");
  for (var i = 0; i < parts.length; i++) {
    var piece = trim(parts[i]);
    if (!piece) continue;
    var at = piece.indexOf("$");
    if (at < 0) continue;
    var name = trim(piece.slice(0, at));
    var address = trim(piece.slice(at + 1));
    var extra = address.indexOf("$");
    if (extra >= 0) address = trim(address.slice(0, extra));
    if (address) pairs.push({
      name,
      url: address
    });
  }
  return pairs;
}
function fixMediaUrl(raw) {
  var value = trim(raw);
  if (!value) return "";
  if (value.indexOf("//") === 0) value = "https:" + value;
  if (!/^https?:\/\//i.test(value)) return "";
  var parsed = host.parseUrl(value);
  if (!parsed.hostname || parsed.userInfo) return "";
  if (!/\.(m3u8|mp4|ts)(\?|$|#)/i.test(value) && value.indexOf(".m3u8") < 0) return "";
  return value.replace(/\\\//g, "/");
}
function lineQuality(flag) {
  var matched = /(2160|1440|1080|720|480)/.exec(String(flag || "").toLowerCase());
  if (!matched) return 0;
  var value = Number(matched[1]);
  return value >= 480 && value <= 2160 ? value : 0;
}
function parseLines(payload) {
  var lines = [];
  var seen = {};
  var list = payload && payload.data && payload.data.list ? payload.data.list : [];
  for (var i = 0; i < list.length; i++) {
    var entries;
    try {
      entries = JSON.parse(host.preserveIntegers(list[i].resData || "[]"));
    } catch ($as6) {
      continue;
    }
    if (!entries || !entries.length) continue;
    for (var j = 0; j < entries.length; j++) {
      var entry = entries[j];
      var episodes = [];
      var orders = {};
      var signature = "";
      var pairs = splitEpisodes(entry.url);
      for (var k = 0; k < pairs.length; k++) {
        var address = fixMediaUrl(pairs[k].url);
        if (!address) continue;
        var name = clean(pairs[k].name);
        var order = k + 1;
        var numbered = /(\d+)/.exec(name);
        if (numbered) {
          var parsed = Number(numbered[1]);
          if (parsed > 0 && parsed <= 1e5) order = parsed;
        }
        if (orders[order]) continue;
        orders[order] = true;
        episodes.push({
          name,
          url: address,
          order
        });
        signature += address + "\n";
      }
      if (episodes.length === 0 || seen[signature]) continue;
      seen[signature] = true;
      lines.push({
        flag: trim(entry.flag),
        episodes
      });
    }
  }
  lines.sort(function (a, b) {
    return b.episodes.length - a.episodes.length;
  });
  if (lines.length > $as3) lines = lines.slice(0, $as3);
  return lines;
}
function fetchLines(sourceId, meta) {
  var currentId = meta && meta.currentId ? meta.currentId : sourceId;
  var token = meta && meta.token ? meta.token : "";
  var mType = meta && meta.mType ? meta.mType : "1";
  if (!token) {
    var page = getPage("/play/" + sourceId);
    var parsed = parsePlayPage(page.body, sourceId);
    currentId = parsed.currentId;
    token = parsed.token;
    mType = parsed.mType;
  }
  var signed = signToken(currentId, token);
  if (!signed) throw new Error("\u7231\u770B\u673A\u5668\u4EBA\u64AD\u653E\u4EE4\u724C\u65E0\u6548\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5");
  if (!mType) mType = "1";
  var address = $as0 + "/api/getResN?videoId=" + encodeURIComponent(currentId) + "&mtype=" + encodeURIComponent(mType) + "&token=" + encodeURIComponent(signed);
  var response = host.fetch({
    url: address,
    headers: {
      "User-Agent": $as1,
      "Referer": $as0 + "/play/" + sourceId,
      "Accept": "application/json, text/plain, */*"
    },
    limit: 4 << 20
  });
  var payload;
  try {
    payload = JSON.parse(host.preserveIntegers(response.body));
  } catch ($as7) {
    throw new Error("\u7231\u770B\u673A\u5668\u4EBA\u7EBF\u8DEF\u8FD4\u56DE\u65E0\u6CD5\u89E3\u6790");
  }
  if (payload.state !== 1) {
    throw new Error("\u7231\u770B\u673A\u5668\u4EBA\u7EBF\u8DEF\u83B7\u53D6\u5931\u8D25\uFF1A" + (trim(payload.message) || "unauthorized"));
  }
  var lines = parseLines(payload);
  if (lines.length === 0) throw new Error("\u7231\u770B\u673A\u5668\u4EBA\u6682\u65E0\u53EF\u64AD\u653E\u7EBF\u8DEF");
  return lines;
}
function cachedLines(sourceId, meta) {
  var key = "ikanbot-lines-" + sourceId;
  var cached = host.cacheGet(key);
  if (cached) {
    try {
      var lines = JSON.parse(cached);
      if (lines && lines.length) return lines;
    } catch ($as8) {
      host.cacheSet(key, null, 0);
    }
  }
  var fresh = fetchLines(sourceId, meta);
  host.cacheSet(key, JSON.stringify(fresh), $as4);
  return fresh;
}
function lineEpisode(line, order) {
  for (var i = 0; i < line.episodes.length; i++) {
    if (line.episodes[i].order === order) return line.episodes[i];
  }
  if (line.episodes.length === 1 && order === 1) return line.episodes[0];
  return null;
}
function parsePlayPage(body, sourceId) {
  var root = host.parseHtml(body);
  var titleNode = first(root, function (node) {
    return node.tag === "h1" && attr(node, "id") === "video_title";
  });
  var title = titleNode ? clean(nodeText(titleNode)) : "";
  if (!title) throw new Error("\u7231\u770B\u673A\u5668\u4EBA\u8BE6\u60C5\u7F3A\u5C11\u89C6\u9891\u540D\u79F0");
  var cover = "";
  var coverNode = first(root, function (node) {
    return node.tag === "img" && hasClass(node, "cover") && attr(node, "data-src");
  });
  if (coverNode) cover = fixUrl(attr(coverNode, "data-src"));
  if (!cover) {
    var anyImage = first(root, function (node) {
      return node.tag === "img" && attr(node, "data-src");
    });
    if (anyImage) cover = fixUrl(attr(anyImage, "data-src"));
  }
  function hidden(id) {
    var node = first(root, function (item) {
      return item.tag === "input" && attr(item, "id") === id;
    });
    return node ? trim(attr(node, "value")) : "";
  }
  var currentId = hidden("current_id") || sourceId;
  var token = hidden("e_token");
  var mType = hidden("mtype") || "1";
  if (!currentId || !token) throw new Error("\u7231\u770B\u673A\u5668\u4EBA\u7F3A\u5C11\u64AD\u653E\u4EE4\u724C\uFF0C\u8BF7\u5237\u65B0\u9875\u9762\u91CD\u8BD5");
  var metas = findAll(root, function (node) {
    return hasClass(node, "meta") && node.tag === "h3";
  });
  var texts = [];
  for (var i = 0; i < metas.length; i++) {
    var value = clean(nodeText(metas[i]));
    if (value) texts.push(value);
  }
  return {
    title,
    cover,
    desc: texts.join(" \xB7 "),
    currentId,
    token,
    mType,
    texts
  };
}
function categories(force) {
  return $as5;
}
function catalogPage(page, category) {
  var current = page > 0 ? page : 1;
  var cat = category == null ? "" : String(category).trim();
  if (!validCategory(cat)) throw new Error("\u7231\u770B\u673A\u5668\u4EBA\u5185\u5BB9\u5206\u7C7B\u65E0\u6548");
  if (cat === "") cat = $as5[0].id;
  var path = current > 1 ? "/hot/index-" + cat + "-p-" + current + ".html" : "/hot/index-" + cat + ".html";
  var result = getPage(path);
  var items = parseCards(result.root, cat);
  if (items.length === 0) return {
    items: [],
    hasMore: false
  };
  return {
    items,
    hasMore: current < pageCount(result.body, current, items.length)
  };
}
function search(page, query) {
  var keyword = trim(query);
  if (!keyword || keyword.length > 256) return {
    items: [],
    hasMore: false
  };
  if (page > 1) return {
    items: [],
    hasMore: false
  };
  var result = getPage("/search?q=" + encodeURIComponent(keyword));
  return {
    items: parseSearchCards(result.root),
    hasMore: false
  };
}
function detail(sourceId) {
  var id = trim(sourceId);
  if (!numericId(id)) throw new Error("\u7231\u770B\u673A\u5668\u4EBA\u89C6\u9891 ID \u65E0\u6548");
  var result = getPage("/play/" + id);
  var pageMeta = parsePlayPage(result.body, id);
  var lines = cachedLines(id, pageMeta);
  var primary = lines[0];
  var chapters = [];
  var seenOrder = {};
  for (var i = 0; i < primary.episodes.length; i++) {
    var episode = primary.episodes[i];
    var order = episode.order > 0 ? episode.order : i + 1;
    if (seenOrder[order]) continue;
    seenOrder[order] = true;
    var title = episode.name || "\u7B2C " + order + " \u96C6";
    chapters.push({
      id: host.chapterId(id, String(order)),
      source: host.source,
      title: title.slice(0, 128),
      currentEpisode: order,
      videoUrl: episode.url,
      pageUrl: $as0 + "/play/" + id,
      referer: $as0 + "/"
    });
  }
  chapters.sort(function (a, b) {
    return (Number(a.currentEpisode) || 0) - (Number(b.currentEpisode) || 0);
  });
  if (chapters.length === 0) throw new Error("\u7231\u770B\u673A\u5668\u4EBA\u6682\u65E0\u53EF\u64AD\u653E\u5206\u96C6");
  var tags = [];
  var year = "";
  var texts = pageMeta.texts || [];
  for (var j = 0; j < texts.length; j++) {
    if (!year && /^(19|20)\d{2}$/.test(texts[j])) year = texts[j];
    if (texts[j].indexOf("/") >= 0) tags.push(texts[j].slice(0, 64));
  }
  return {
    drama: {
      id: host.dramaId(id),
      source: host.source,
      sourceId: id,
      title: pageMeta.title,
      name: pageMeta.title,
      desc: pageMeta.desc.slice(0, 12e3),
      intro: pageMeta.desc.slice(0, 12e3),
      cover: pageMeta.cover,
      onlineDate: year,
      tags,
      totalEpisode: chapters.length,
      channelName: "\u7231\u770B\u673A\u5668\u4EBA"
    },
    chapters
  };
}
function resolveMedia(task) {
  var dramaId = String(task.dramaId || "");
  var split = dramaId.indexOf(":");
  var sourceId = split > 0 ? dramaId.slice(split + 1) : dramaId;
  if (!numericId(sourceId)) throw new Error("\u7231\u770B\u673A\u5668\u4EBA\u64AD\u653E\u5206\u96C6\u4FE1\u606F\u65E0\u6548\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5");
  var chapter = task.chapter || {};
  var chapterId = String(chapter.id || "");
  var prefix = host.source + ":" + sourceId + ":";
  if (chapterId.indexOf(prefix) !== 0) throw new Error("\u7231\u770B\u673A\u5668\u4EBA\u64AD\u653E\u5206\u96C6\u4FE1\u606F\u65E0\u6548\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5");
  var payload = chapterId.slice(prefix.length);
  var referer = trim(chapter.referer) || $as0 + "/";
  var options = [];
  var seen = {};
  var order = Number(payload);
  if (order > 0 && order <= 1e5 && isFinite(order)) {
    var lines = cachedLines(sourceId, null);
    for (var i = 0; i < lines.length; i++) {
      var episode = lineEpisode(lines[i], order);
      if (!episode || seen[episode.url]) continue;
      seen[episode.url] = true;
      options.push({
        url: episode.url,
        referer,
        quality: lineQuality(lines[i].flag)
      });
    }
  }
  if (options.length === 0) {
    var direct = fixMediaUrl(payload) || fixMediaUrl(chapter.videoUrl);
    if (direct) options.push({
      url: direct,
      referer
    });
  }
  if (options.length === 0) throw new Error("\u7231\u770B\u673A\u5668\u4EBA\u8BE5\u96C6\u6CA1\u6709\u53EF\u7528\u7EBF\u8DEF\uFF0C\u8BF7\u5237\u65B0\u8BE6\u60C5");
  var primary = options[0];
  var media = {
    url: primary.url,
    referer: primary.referer
  };
  media.variants = options.slice();
  return media;
}
module.exports = {
  categories,
  validCategory,
  catalogPage,
  search,
  detail,
  resolveMedia
};
