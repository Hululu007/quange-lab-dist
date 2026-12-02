# quange-lab-dist

**这是「真果鉴」App 的源模块分发仓，只有签名产物，没有源码。**

| 项 | 说明 |
|---|---|
| 内容 | `sources/index.json`（清单）、`sources/index.sig`（ECDSA P-256 签名）、`sources/<来源 id>/{manifest.json,runtime.js}` |
| 谁写的 | 私有仓 [`quange-lab`](https://github.com/MINGWANGDIYI/quange-lab) 的 `publish-sources` 工作流自动推送，**不要手改** |
| 谁读的 | App 内 `SourceModuleUpdater`：优先 `cdn.jsdelivr.net`，失败回落 `raw.githubusercontent.com` |
| 为什么公开 | 私有仓 App 匿名拉不到（raw 会 404、API 会 401），公开仓才能让手机直连更新 |
| 安全性 | 每个文件都在 `index.json` 里登记了 sha256，整份 `index.json` 由离线私钥签名；App 内置公钥验签，任何改动都会在落盘前被拒 |

改源的正确做法：改 `quange-lab/apps/hgapp/vendor/source-modules/` → 提交 → 工作流自动转换（Rhino 降级）、签名、推到这里。
