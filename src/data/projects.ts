export type Locale = "zh" | "en";

export type ProjectCategory = "all" | "devtools" | "networking" | "productivity" | "cloud";

export interface LocalizedText {
  zh: string;
  en: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  name: LocalizedText;
  category: Exclude<ProjectCategory, "all">;
  featured: boolean;
  icon: string | null;
  previewImage?: string;
  previewAlt?: LocalizedText;
  repoUrl: string | null;
  releasesUrl?: string;
  repoHost: "github" | "gitee" | "self-hosted";
  platforms: string[];
  primaryStack: string[];
  fullStack: string[];
  tagline: LocalizedText;
  summary: LocalizedText;
  architecture: LocalizedText;
  highlights: {
    zh: string[];
    en: string[];
  };
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "computer-entangle",
    slug: "computer-entangle",
    name: {
      zh: "Computer Entangle",
      en: "Computer Entangle",
    },
    category: "networking",
    featured: true,
    icon: "/assets/icons/computer-entangle.png",
    previewImage: "https://picsum.photos/seed/entangle-optics-architecture/1200/720",
    previewAlt: {
      zh: "精密光学与硬件连结意象图",
      en: "Minimalist architectural optics composition",
    },
    repoUrl: "https://github.com/neoeto/computer-entangle",
    repoHost: "github",
    platforms: ["macOS", "Windows"],
    primaryStack: ["Rust", "Iced / wgpu", "QUIC"],
    fullStack: [
      "Rust",
      "Iced 0.14",
      "wgpu (NV12 WGSL)",
      "Quinn QUIC / TLS 1.3",
      "VideoToolbox / OpenH264",
      "Opus Audio",
      "Cloudflare Workers + Durable Objects",
    ],
    tagline: {
      zh: "纯 Rust 跨平台低延迟远程控制，支持局域网直连与公网 P2P 打洞。",
      en: "Pure-Rust low-latency remote desktop with GPU shader rendering and QUIC P2P traversal.",
    },
    summary: {
      zh: "主控与被控二合一的远程桌面客户端。基于 Iced 与 wgpu 实现 NV12 着色器零抖动直出，结合 QUIC 多路复用同时承载画面、系统音频与双向文件传输。",
      en: "Unified host and controller desktop client. Renders streams directly via wgpu NV12 shaders while multiplexing video, system audio datagrams, and file transfer over QUIC.",
    },
    architecture: {
      zh: "端到端 TLS 1.3 mTLS 始终终止在两端设备之间，公网模式使用 Cloudflare Workers 与 Durable Objects 并发尝试 UDP 打洞与 443 端口加密中继。",
      en: "End-to-end TLS 1.3 mTLS terminates strictly on the two devices, backed by Cloudflare Workers signaling that races UDP NAT hole-punching against WSS relay.",
    },
    highlights: {
      zh: [
        "macOS VideoToolbox 硬件 H.264/H.265 编码与 OpenH264 跨平台兜底，配合 QUIC 遥测自适应码率",
        "统一物理键码映射与智能 Cmd/Ctrl 互转，支持双向文本与 PNG 剪贴板哈希去重同步",
        "cpal 系统音频环回采集与纯 Rust Opus 编解码，通过 QUIC 不可靠数据报低延迟回传",
        "双栏文件传输管理器，256 KiB 分块、断点续传与 BLAKE3 完整性校验",
        "mDNS 自动发现、Ed25519 设备身份与 Argon2id 6 位动态连接码认证",
      ],
      en: [
        "Apple Silicon VideoToolbox H.264/H.265 hardware encoding with OpenH264 fallback and QUIC ABR",
        "Physical scancode mapping with smart Cmd/Ctrl translation and SHA-256 deduplicated clipboard sync",
        "System audio loopback via cpal and pure-Rust Opus delivered over QUIC unreliable datagrams",
        "Dual-pane file manager over independent QUIC streams with 256 KiB resumable BLAKE3 chunks",
        "mDNS LAN discovery, Ed25519 device identity, and TLS-bound Argon2id 6-digit PIN auth",
      ],
    },
  },
  {
    id: "gitman",
    slug: "gitman",
    name: {
      zh: "GitMan",
      en: "GitMan",
    },
    category: "devtools",
    featured: true,
    icon: "/assets/icons/gitman.png",
    previewImage: "https://picsum.photos/seed/gitman-refractive-glass/960/720",
    previewAlt: {
      zh: "通透玻璃层次建筑质感摄影",
      en: "Minimalist frosted glass architectural planes",
    },
    repoUrl: "https://github.com/neoeto/gitman",
    releasesUrl: "https://github.com/neoeto/gitman/releases",
    repoHost: "github",
    platforms: ["macOS", "Windows", "Linux"],
    primaryStack: ["Tauri 2", "Rust gix", "SolidJS"],
    fullStack: [
      "Tauri 2",
      "Rust",
      "gix (gitoxide)",
      "SolidJS 1.9",
      "TypeScript",
      "CodeMirror 6",
      "Tailwind CSS v4",
    ],
    tagline: {
      zh: "轻量高速的跨平台 Git 桌面客户端，结合纯 Rust gix 引擎与液态玻璃界面。",
      en: "Lightweight cross-platform Git desktop client combining pure-Rust gix speed with Liquid Glass UI.",
    },
    summary: {
      zh: "面向日常多仓库开发的桌面 Git 客户端。后端以纯 Rust gitoxide 加速历史图谱与状态读取，并结合原生 Git CLI 保障复杂变基与冲突处理的完整可靠性。",
      en: "Built for multi-repository workflows. Pairs pure-Rust gix inspection for snappy commit graphs with native Git CLI reliability for interactive rebase and conflict resolution.",
    },
    architecture: {
      zh: "Tauri 2 与 SolidJS 保持极小内存与安装包体积，内建实时文件监听、命令控制台抽屉以及三栏可视化合并编辑器。",
      en: "Tauri 2 and SolidJS keep binary size and memory lean, paired with debounced filesystem watchers, a live Git console drawer, and a 3-way merge editor.",
    },
    highlights: {
      zh: [
        "多标签页工作区、分组收藏、批量目录扫描导入与一等 Worktrees 快捷跳转",
        "文件级、Hunk 级与单行级精细暂存，支持 Unified 与 Split 词级高亮 Diff",
        "可视化交互式 Rebase 拖拽重排、三栏冲突解决器与图形化 Git Bisect 排错",
        "Pickaxe (-S) 与正则 (-G) 深度提交搜索、单文件改名追踪历史与逐行 Blame",
        "支持 Liquid Glass、磨砂与纯色三种视觉材质及中英双语界面",
      ],
      en: [
        "Multi-tab workspace, repo grouping, recursive folder import, and first-class Worktree switching",
        "File, hunk, and line-level staging with unified and split CodeMirror 6 word-level diffs",
        "Visual drag-and-drop interactive rebase, 3-way merge resolver, and guided Git Bisect",
        "Deep search by message, author, Pickaxe (-S), or diff regex (-G), plus rename-aware Blame",
        "Customizable Liquid Glass, Frosted, and Solid surfaces with full English and Chinese UI",
      ],
    },
  },
  {
    id: "harbor",
    slug: "computer-clone",
    name: {
      zh: "渡口 Harbor",
      en: "Harbor",
    },
    category: "networking",
    featured: true,
    icon: "/assets/icons/harbor.png",
    previewImage: "/assets/media/harbor-security.png",
    previewAlt: {
      zh: "渡口 Harbor 安全与信任设备管理真实界面截图",
      en: "Harbor desktop application security and trusted devices screenshot",
    },
    repoUrl: "https://github.com/neoeto/computer-clone",
    repoHost: "github",
    platforms: ["macOS", "Windows", "Linux"],
    primaryStack: ["Tauri 2", "FastCDC", "SPAKE2"],
    fullStack: [
      "Tauri 2",
      "Rust (rustls / ring)",
      "FastCDC + BLAKE3",
      "SPAKE2 + Ed25519",
      "mDNS",
      "React + TypeScript",
    ],
    tagline: {
      zh: "局域网端到端加密点对点文件同步，支持内容分块、断点续传与原子落盘。",
      en: "LAN peer-to-peer file sync with FastCDC chunking, BLAKE3 verification, and SPAKE2 pairing.",
    },
    summary: {
      zh: "无需云端中转与账号登录的两机直连同步工具。通过 mDNS 自动发现与 6 位 SPAKE2 口令安全配对，支持增量、镜像与仅新增三种同步策略。",
      en: "Direct computer-to-computer folder sync without cloud relays or accounts. Uses mDNS discovery, 6-digit SPAKE2 pairing, and incremental, mirror, or append-only modes.",
    },
    architecture: {
      zh: "控制面与并行数据面均运行于 TLS 1.3；已信任设备采用绑定 TLS Exporter 的 Ed25519 挑战认证，目标文件经 .part 校验、fsync 后原子 rename 替换。",
      en: "Both control and parallel data channels run over TLS 1.3; trusted peers authenticate via TLS-exporter-bound Ed25519 challenges, and files commit atomically after fsync.",
    },
    highlights: {
      zh: [
        "FastCDC 动态分块 (64 KiB 至 4 MiB) 与逐块 BLAKE3 校验，默认 3 路并行 TLS 数据连接",
        "位图记录已校验分块，断网、暂停或重启后只补传缺失数据",
        "覆盖旧文件与镜像删除均移入 .harbor-trash 隔离区，避免误删不可恢复",
        "SPAKE2 零明文口令配对、双端 SAS 核对、Ed25519 长期信任库与 JSONL 审计日志",
        "源端严格只读并逐级拦截符号链接逃逸，保障宿主机目录安全",
      ],
      en: [
        "FastCDC content-defined chunking with per-chunk BLAKE3 hashes across parallel TLS data streams",
        "Bitmap-backed .part resume engine that transfers only missing chunks after pauses or drops",
        "Atomic fsync + rename writes with .harbor-trash quarantine for overwritten and mirrored files",
        "Zero-plaintext SPAKE2 pairing, dual SAS confirmation, Ed25519 trust store, and JSONL audit log",
        "Read-only source server with canonicalized path confinement and symlink escape rejection",
      ],
    },
  },
  {
    id: "research-pal",
    slug: "research-pal",
    name: {
      zh: "ResearchPal",
      en: "ResearchPal",
    },
    category: "productivity",
    featured: false,
    icon: "/assets/icons/research-pal.png",
    repoUrl: "https://github.com/neoeto/research-pal",
    repoHost: "github",
    platforms: ["macOS", "Windows", "Linux", "Browser Ext"],
    primaryStack: ["Tauri 2", "Rust SQLite", "React 19"],
    fullStack: [
      "Tauri 2",
      "Rust (rusqlite / axum)",
      "React 19",
      "CodeMirror 6",
      "PDF.js",
      "age Encryption",
      "Chrome Extension MV3",
    ],
    tagline: {
      zh: "本地优先的专题研究与资料归纳工作台，集成浏览器剪藏、PDF 阅读与闭卷 AI 问答。",
      en: "Local-first research workspace with PDF reader, browser clipper extension, and citation-backed AI.",
    },
    summary: {
      zh: "面向深度学习与信息调研的三栏桌面工作台。支持通过浮窗速丢框、内置浏览器或 Chrome 扩展一键收录资料，自动生成专题归纳、冲突矩阵并附带原文引用定位。",
      en: "Three-pane desktop workbench for focused research. Captures web snapshots and PDFs via Quick-Drop or a Manifest V3 browser extension, synthesizing notes with jump-to-source citations.",
    },
    architecture: {
      zh: "全部资料与检索索引保存在本地 SQLite 与文件系统；云端备份基于 HTTPS WebDAV 与 age 独立口令端到端加密，支持下载预检与一键回退。",
      en: "All spaces and search indexes stay in local SQLite; optional HTTPS WebDAV backup uses age passphrase encryption, download verification, and transactional rollback.",
    },
    highlights: {
      zh: [
        "专题工作区集成资料列表、概览归纳、观点冲突矩阵、PDF 阅读器与内置浏览器抽屉",
        "全局快捷键呼出置顶「速丢框」与 Manifest V3 网页收集扩展，一键摘录正文或整页快照",
        "闭卷 AI 对话与自动归纳，严格锚定本地资料来源并支持点击引用直达原文位置",
        "age 端到端加密 WebDAV 快照备份、多版本保留策略与系统凭据库安全存储口令",
      ],
      en: [
        "Topic spaces combining source library, synthesis overview, conflict matrix, PDF viewer, and browser drawer",
        "Always-on-top Quick-Drop capture window paired with a Manifest V3 browser clipper extension",
        "Closed-book AI Q&A grounded in local sources with clickable citation jumps to exact passages",
        "age-encrypted HTTPS WebDAV full snapshots with pre-restore verification and instant rollback",
      ],
    },
  },
  {
    id: "disklens",
    slug: "disk-cleaner",
    name: {
      zh: "DiskLens",
      en: "DiskLens",
    },
    category: "productivity",
    featured: false,
    icon: "/assets/icons/disklens.png",
    repoUrl: "https://github.com/neoeto/disk-cleaner",
    repoHost: "github",
    platforms: ["macOS 11+ (Universal)"],
    primaryStack: ["Swift 5.9", "AppKit", "SwiftUI"],
    fullStack: [
      "Swift 5.9",
      "AppKit (NSOutlineView / NSStatusItem)",
      "SwiftUI",
      "Darwin getattrlistbulk",
      "Quick Look",
      "Universal Binary (arm64 + x86_64)",
    ],
    tagline: {
      zh: "原生 macOS 磁盘空间分析与安全清理应用，支持旭日图、矩形树图与三段式查重。",
      en: "Native macOS disk analyzer and safe cleaner with Sunburst/Treemap views and SHA-256 dedup.",
    },
    summary: {
      zh: "专为 macOS 11 及以上版本打造的原生空间分析工具。底层调用 Darwin getattrlistbulk 并发扫描，精准处理 APFS Firmlink、硬链接与 iCloud 占位文件，默认全部清理走废纸篓。",
      en: "Native macOS utility built on Darwin getattrlistbulk for fast concurrent scanning. Accurately accounts for APFS firmlinks, hardlinks, and iCloud placeholders with Trash-first safety.",
    },
    architecture: {
      zh: "模块化拆分为 DiskCore、CleanerKit 与 DiskLensApp；采用固定自签名证书策略保证跨版本更新不丢失系统「完全磁盘访问权限」。",
      en: "Split into DiskCore, CleanerKit, and DiskLensApp targets, packaged as an arm64 + x86_64 Universal Binary with consistent signing identity to preserve Full Disk Access.",
    },
    highlights: {
      zh: [
        "零重扫即时切换旭日图与矩形树图，与虚拟化 NSOutlineView 树表双向联动并支持空格 Quick Look",
        "内置浏览器缓存、系统日志与过期安装包安全清理规则，进阶开发缓存默认折叠防误删",
        "按体积与 inode 去重、首尾 4 KB 预检、全量流式 SHA-256 三段式重复文件查重",
        "应用完整卸载与 10 类关联数据占盘统计，识别已卸载软件遗留的孤儿目录",
        "默认 FileManager.trashItem 移至废纸篓并记录 JSONL 审计日志，附带顶部菜单栏余量监控",
      ],
      en: [
        "Zero-rescan switching between Sunburst and Treemap linked to virtualized NSOutlineView and Quick Look",
        "Curated safe cleanup rules for caches, logs, and installers with developer caches collapsed by default",
        "Three-stage duplicate finder using size/inode grouping, 4 KB edge probes, and streaming SHA-256",
        "Full app uninstaller covering 10 associated data paths plus orphan leftover detection",
        "Trash-first removal via FileManager.trashItem, JSONL audit logs, and menu bar free-space monitor",
      ],
    },
  },
  {
    id: "cloudflare-webdav",
    slug: "cloudflare-webdav",
    name: {
      zh: "Cloudflare WebDAV",
      en: "Cloudflare WebDAV",
    },
    category: "cloud",
    featured: false,
    icon: null,
    repoUrl: null,
    repoHost: "self-hosted",
    platforms: ["Cloudflare Edge", "Web / Finder / rclone"],
    primaryStack: ["Workers", "D1 + R2", "TypeScript"],
    fullStack: [
      "Cloudflare Workers",
      "Cloudflare D1",
      "Cloudflare R2",
      "Cron Triggers",
      "Workers Static Assets",
      "TypeScript (Zero Runtime Deps)",
    ],
    tagline: {
      zh: "零运行依赖、完全基于 Cloudflare 免费额度的全功能 RFC 4918 WebDAV 服务与文件管理后台。",
      en: "Zero-dependency RFC 4918 Class 1 & 2 WebDAV server built strictly on Cloudflare Free Tier.",
    },
    summary: {
      zh: "结合 Workers、D1 与 R2 实现兼容 macOS 访达、Windows 资源管理器、rclone、Infuse 与 Obsidian 的个人私有云盘，附带支持超过 100 MB 分片上传的 Web 管理后台。",
      en: "Personal WebDAV cloud powered by Workers, D1, and R2. Compatible with macOS Finder, Windows Explorer, rclone, Infuse, and Obsidian, complete with a chunked-upload Web UI.",
    },
    architecture: {
      zh: "零第三方运行依赖确保单次请求远低于 10 ms CPU 限制；目录树与重命名完全在 D1 事务内完成，R2 对象零拷贝且自带容量硬上限保护。",
      en: "Zero runtime dependencies keep per-request CPU well under 10 ms. Subtree moves run as pure D1 transactions with zero R2 copies and built-in storage quota caps.",
    },
    highlights: {
      zh: [
        "完整支持 WebDAV Class 1 & 2 协议 (含 LOCK/UNLOCK)，原生适配 macOS 访达读写挂载",
        "HTTP Range 206 流式播放与 >100 MB 20 MiB 分片 Multipart 上传，突破 Workers 单体请求限制",
        "D1 虚拟目录树与多用户隔离根目录，PROPFIND 零 R2 List 开销，0 字节占位文件免写 R2",
        "内置纯前端本地 SVG 二维码 RFC 6238 TOTP 双因素认证、AES-256-GCM 密钥保护与一次性恢复码",
        "Cron Triggers 每 15 分钟自动清理过期锁、待删 R2 队列与中断分片任务",
      ],
      en: [
        "Complete WebDAV Class 1 & 2 support including LOCK/UNLOCK for native macOS Finder read/write",
        "Streaming HTTP Range (206) playback and 20 MiB multipart chunked uploads past the 100 MB body cap",
        "D1 virtual directory tree with per-user isolated root paths and zero R2 Class A list calls",
        "Browser-local SVG QR TOTP 2FA encrypted with AES-256-GCM plus 8 single-use recovery codes",
        "Cron Triggers sweep expired locks, async R2 deletion queues, and stale multipart uploads",
      ],
    },
  },
  {
    id: "neocat",
    slug: "neo-db-man",
    name: {
      zh: "NeoCat",
      en: "NeoCat",
    },
    category: "devtools",
    featured: false,
    icon: "/assets/icons/neocat.png",
    repoUrl: "https://github.com/neoeto/neocat",
    repoHost: "github",
    platforms: ["macOS", "Windows", "Linux"],
    primaryStack: ["Tauri 2", "Rust sqlx", "Svelte 5"],
    fullStack: [
      "Tauri 2",
      "Rust (sqlx / ssh2 / Tokio)",
      "Svelte 5",
      "TypeScript",
      "CodeMirror 6",
      "OS Keychain",
    ],
    tagline: {
      zh: "轻量本地优先桌面数据库客户端，支持 MySQL、PostgreSQL 与 SQLite 及默认安全写保护。",
      en: "Local-first desktop SQL client for MySQL, PostgreSQL, and SQLite with built-in write guardrails.",
    },
    summary: {
      zh: "以 Tauri 2、Rust sqlx 与 Svelte 5 构建的多数据库管理工具。支持 SSH 隧道与主机指纹核验、方言感知 SQL 编辑器，并在客户端与后端双重拦截高危写入。",
      en: "Lightweight database client built with Tauri 2, Rust sqlx, and Svelte 5. Features SSH tunneling with host-fingerprint checks, dialect-aware SQL editing, and explicit transaction safety.",
    },
    architecture: {
      zh: "无账号、无遥测，数据库密码、SSH 私钥口令与可选 AI API Key 全部存入操作系统 Keychain，后端独立执行 SQL 分类与危险语句拦截。",
      en: "No accounts or telemetry. Credentials and optional AI keys stay in the OS Keychain, while the Rust backend independently classifies SQL and blocks unguarded destructive writes.",
    },
    highlights: {
      zh: [
        "MySQL / PostgreSQL 直连、TLS Required 模式、本地 SQLite 管理及 SSH 密码/私钥/Agent 转发",
        "新连接默认开启 Safe Mode，需显式切换 Write Mode 并通过显式事务提交或回滚行编辑",
        "对无 WHERE 条件的 UPDATE/DELETE 与 DDL 操作进行 Rust 后端与界面双重确认拦截",
        "查询结果支持列宽调整、TSV/JSON 复制，并一键导出为 SQL INSERT 脚本或 XLSX 工作簿",
        "可选 OpenAI 兼容 AI SQL 草稿生成，结果仅写入编辑器草稿区而不自动执行",
      ],
      en: [
        "Direct MySQL/PostgreSQL with TLS, local SQLite files, and SSH tunneling with known_hosts checks",
        "Safe mode enabled by default; explicit Write mode wraps primary-key row edits in transactions",
        "Dual frontend and Rust backend guardrails for DDL and UPDATE/DELETE statements missing WHERE",
        "Resizable result grid with TSV/JSON copy plus native SQL INSERT and XLSX workbook export",
        "Opt-in OpenAI-compatible SQL drafting that outputs strictly into an unexecuted editor draft",
      ],
    },
  },
  {
    id: "postdog",
    slug: "postdog",
    name: {
      zh: "PostDog",
      en: "PostDog",
    },
    category: "devtools",
    featured: false,
    icon: "/assets/icons/postdog.png",
    repoUrl: "https://gitee.com/neolong88/postdog",
    repoHost: "gitee",
    platforms: ["macOS", "Windows", "Linux"],
    primaryStack: ["Tauri 2", "Rust reqwest", "React 18"],
    fullStack: [
      "Tauri 2",
      "Rust (reqwest / tokio-tungstenite)",
      "React 18",
      "TypeScript",
      "CodeMirror 6",
      "Zustand",
      "Markdown + .env Storage",
    ],
    tagline: {
      zh: "本地优先、Git 原生的 API 调试桌面客户端，用 Markdown 与 .env 文件管理全部接口集合。",
      en: "Local-first, Git-native API debugging client storing requests as Markdown and environments as .env.",
    },
    summary: {
      zh: "像 Postman 一样顺手，但接口定义完全沉淀在本地文件系统里。支持 HTTP、SSE 流式事件与 WebSocket 调试，天然适配 Git 版本控制与团队 Code Review。",
      en: "Desktop API client that keeps every request inside plain Git-friendly files. Supports REST, SSE event streams, and WebSockets with zero cloud account lock-in.",
    },
    architecture: {
      zh: "单接口对应单个 Markdown + YAML Frontmatter 文件，环境配置保存为标准 .env；Rust reqwest 与 notify 文件监听器驱动高速请求与双向文件同步。",
      en: "Each request lives as a Markdown file with YAML frontmatter alongside standard .env files, powered by Rust reqwest, tokio-tungstenite, and real-time notify watchers.",
    },
    highlights: {
      zh: [
        "完整覆盖 REST HTTP、SSE (text/event-stream) 增量事件流与 WebSocket 文本/二进制消息调试",
        "Git 原生明文目录结构，集合与接口变更可直接提交 Git 仓库审阅与协作",
        "支持 OpenAPI 3.x YAML/JSON 双向导入导出、Postman v2.1 集合迁移与 cURL 互转",
        "内置 OAuth 2.0 (PKCE、Client Credentials、Password) 令牌管理与自动刷新",
        "支持 {{base_url}} 环境变量与动态变量插值，内建中英双语界面",
      ],
      en: [
        "Full debugging for REST HTTP, incremental SSE streams, and text/binary WebSocket sessions",
        "Plain Markdown + YAML frontmatter collections and .env files built for clean Git diffs",
        "OpenAPI 3.x import/export, Postman v2.1 collection migration, and bidirectional cURL conversion",
        "Built-in OAuth 2.0 (PKCE, client credentials, password) token storage and automatic refresh",
        "Environment variable interpolation, dynamic variables, and bilingual Chinese/English UI",
      ],
    },
  },
];

export interface EngineeringPrinciple {
  id: string;
  icon: "hard-drives" | "cpu" | "shield-check" | "cloud";
  title: LocalizedText;
  description: LocalizedText;
  examples: string[];
}

export const PRINCIPLES: EngineeringPrinciple[] = [
  {
    id: "local-first",
    icon: "hard-drives",
    title: {
      zh: "本地优先与开放格式",
      en: "Local-First & Open Formats",
    },
    description: {
      zh: "核心数据始终落在用户自己的硬盘中，优先采用 SQLite、Markdown、.env 与标准文件系统，拒绝云端绑定与黑盒格式。",
      en: "Your data stays on your machine in SQLite, Markdown, and standard .env files rather than proprietary cloud silos.",
    },
    examples: ["PostDog", "ResearchPal", "NeoCat"],
  },
  {
    id: "native-cores",
    icon: "cpu",
    title: {
      zh: "Rust 与 Swift 原生内核",
      en: "Native Rust & Swift Cores",
    },
    description: {
      zh: "把扫描、分块、编解码、协议栈与索引放进原生编译内核，兼顾毫秒级响应与轻量资源占用。",
      en: "Heavy scanning, chunking, codecs, and protocol stacks run in compiled Rust or Swift for instant response and lean footprints.",
    },
    examples: ["Computer Entangle", "GitMan", "DiskLens"],
  },
  {
    id: "security-by-default",
    icon: "shield-check",
    title: {
      zh: "默认安全的密码学与护栏",
      en: "Security & Guardrails by Default",
    },
    description: {
      zh: "端到端 TLS 1.3 mTLS、SPAKE2、Ed25519、age 加密、废纸篓优先与 Safe Mode 写入保护都是默认行为，而非付费插件。",
      en: "TLS 1.3 mTLS, SPAKE2, Ed25519, age encryption, Trash-first cleanup, and SQL Safe Mode are built in from day one.",
    },
    examples: ["Harbor", "NeoCat", "DiskLens"],
  },
  {
    id: "edge-pragmatism",
    icon: "cloud",
    title: {
      zh: "务实的边缘协同",
      en: "Pragmatic Edge Infrastructure",
    },
    description: {
      zh: "需要跨公网能力时，利用 Cloudflare Workers、D1、R2 与 Durable Objects 做到零常驻服务器与极低维护成本。",
      en: "When remote reach matters, Cloudflare Workers, D1, R2, and Durable Objects deliver zero-ops self-hosting on free-tier budgets.",
    },
    examples: ["Cloudflare WebDAV", "Computer Entangle"],
  },
];

export const UI_COPY = {
  nav: {
    featured: { zh: "核心作品", en: "Featured" },
    projects: { zh: "全部项目", en: "Projects" },
    principles: { zh: "工程理念", en: "Principles" },
    toggleTheme: { zh: "切换明暗主题", en: "Toggle color theme" },
    toggleLang: { zh: "切换语言", en: "Switch language" },
  },
  hero: {
    eyebrow: { zh: "LOCAL-FIRST SOFTWARE", en: "LOCAL-FIRST SOFTWARE" },
    headline: {
      zh: "原生速度，数据归你。",
      en: "Native speed. Local-first tools.",
    },
    subtext: {
      zh: "独立开发者 neoeto 的开源作品集，专注用 Rust、Tauri 与 Swift 构建轻量可控的桌面工具与边缘服务。",
      en: "Open-source desktop apps and edge tools by neoeto, built with Rust, Tauri, and Swift for speed and ownership.",
    },
    primaryCta: { zh: "浏览全部作品", en: "Explore Projects" },
    secondaryCta: { zh: "访问 GitHub", en: "Visit GitHub" },
    frameCaption: {
      zh: "渡口 Harbor 局域网同步任务实机界面。下方图标可直达各应用详情。",
      en: "Live Harbor desktop interface. Select any native app icon below to inspect details.",
    },
  },
  featured: {
    title: { zh: "重点作品", en: "Featured Work" },
    subtitle: {
      zh: "从低延迟 GPU 远程控制到局域网分块同步与跨平台 Git 引擎，三款代表性的核心实践。",
      en: "Three flagship builds spanning low-latency remote desktop, cross-platform Git tooling, and LAN file sync.",
    },
    inspect: { zh: "查看架构详情", en: "Inspect Details" },
  },
  directory: {
    title: { zh: "全部 8 个项目", en: "All Eight Projects" },
    subtitle: {
      zh: "覆盖开发者工具、跨设备互联、效率系统与云端边缘四个方向，点击任意卡片查看完整特性与技术栈。",
      en: "Spanning developer tools, cross-device networking, desktop utilities, and edge services. Select any project for full specs.",
    },
    searchLabel: { zh: "按名称或技术栈筛选", en: "Filter by name or stack" },
    searchPlaceholder: { zh: "搜索 Rust、Tauri、WebDAV、SQL...", en: "Search Rust, Tauri, WebDAV, SQL..." },
    categories: {
      all: { zh: "全部", en: "All" },
      devtools: { zh: "开发工具", en: "Dev Tools" },
      networking: { zh: "跨设备互联", en: "Networking" },
      productivity: { zh: "效率与系统", en: "Productivity" },
      cloud: { zh: "云端边缘", en: "Cloud & Edge" },
    },
    detailsAction: { zh: "查看详情", en: "Details" },
    repoGithub: { zh: "GitHub 仓库", en: "GitHub" },
    repoGitee: { zh: "Gitee 仓库", en: "Gitee" },
    selfHosted: { zh: "自托管项目", en: "Self-Hosted" },
    emptyTitle: { zh: "没有匹配的项目", en: "No matching projects" },
    emptyBody: {
      zh: "尝试清空搜索词或切换回全部分类查看所有 8 个开源作品。",
      en: "Clear the search query or switch back to All to browse all eight projects.",
    },
    resetFilter: { zh: "重置筛选", en: "Reset Filters" },
  },
  principles: {
    eyebrow: { zh: "ENGINEERING PRINCIPLES", en: "ENGINEERING PRINCIPLES" },
    title: { zh: "贯穿八个项目的技术底色", en: "Shared Engineering DNA" },
    subtitle: {
      zh: "虽然解决的问题横跨远程桌面、数据库、Git、磁盘清理与云盘，背后的工程取舍始终一致。",
      en: "Across remote control, Git, SQL, disk cleanup, and edge storage, the same architectural trade-offs guide every build.",
    },
  },
  modal: {
    architecture: { zh: "架构与安全边界", en: "Architecture & Safety" },
    highlights: { zh: "核心能力", en: "Core Capabilities" },
    stack: { zh: "完整技术栈", en: "Technology Stack" },
    platforms: { zh: "支持平台", en: "Platforms" },
    openRepo: { zh: "打开源码仓库", en: "Open Repository" },
    openReleases: { zh: "下载发行版", en: "Releases" },
    close: { zh: "关闭详情", en: "Close" },
  },
  footer: {
    bio: {
      zh: "构建快速、克制、本地优先的原生桌面软件与自托管工具。",
      en: "Building fast, focused, local-first native software and self-hosted tools.",
    },
    rights: {
      zh: "2026 neoeto. 全部项目源码与设计文档归各自仓库所有。",
      en: "2026 neoeto. Source code and documentation live in each project repository.",
    },
  },
} as const;
