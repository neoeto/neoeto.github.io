# neoeto.github.io

Personal GitHub Pages portfolio showcasing eight local-first desktop applications, systems networking tools, and Cloudflare edge services:

- **Computer Entangle** (`computer-entangle`) - Pure-Rust cross-platform remote desktop over QUIC & TLS 1.3
- **GitMan** (`gitman`) - Cross-platform Git desktop client built with Tauri 2, Rust `gix`, and SolidJS
- **Harbor** (`computer-clone`) - LAN peer-to-peer file sync with FastCDC, BLAKE3, and SPAKE2 pairing
- **ResearchPal** (`research-pal`) - Local-first research workspace with PDF reader, AI synthesis, and browser clipper
- **DiskLens** (`disk-cleaner`) - Native macOS disk space analyzer and safe cleaner in Swift
- **Cloudflare WebDAV** (`cloudflare-webdav`) - Zero-dependency RFC 4918 WebDAV server on Cloudflare Workers, D1, and R2
- **NeoCat** (`neo-db-man`) - Local-first desktop SQL client for MySQL, PostgreSQL, and SQLite
- **PostDog** (`postdog`) - Local-first, Git-native API debugging client for HTTP, SSE, and WebSocket

## Local Development

```bash
pnpm install
pnpm dev
```

## Production Build

```bash
pnpm build
pnpm preview
```

## Deployment

Pushing to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the static bundle and publishes it to GitHub Pages.
