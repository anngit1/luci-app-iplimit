# luci-app-iplimit

Per-IPv4 download and upload internet speed limiter for **OpenWrt 25.12.x** (tested design for **Arcadyan AW1000** `qualcommax/ipq807x`).

Adjust any client device's speed anytime from **LuCI -> Services -> IP Speed Limiter** or via UCI on SSH. Changes apply live with no reboot required.

## Requirements

- OpenWrt 25.12.7 (uses `apk` package manager, `ucode`/JS LuCI)
- Packages: `tc-full`, `ip-full`, `kmod-sched-core`, `kmod-sched`, `kmod-ifb`
- **Software/Hardware Flow Offloading** disabled under **Network -> Firewall** (required so traffic passes through `tc`)

## Quick Install on AW1000 (Direct Copy)

1. Install required packages on the router:
   ```sh
   apk update
   apk add tc-full ip-full kmod-sched-core kmod-sched kmod-ifb
   ```
2. Copy `root/*` to `/` and `htdocs/*` to `/www/` on the router:
   ```sh
   scp -r root/* root@192.168.1.1:/
   scp -r htdocs/* root@192.168.1.1:/www/
   ```
3. Set permissions, enable the service, and clear LuCI cache:
   ```sh
   ssh root@192.168.1.1 "chmod +x /usr/bin/iplimit-ctl /etc/init.d/iplimit && /etc/init.d/iplimit enable && /etc/init.d/rpcd restart && rm -rf /tmp/luci-*"
   ```
4. Open LuCI at `http://192.168.1.1` -> **Services -> IP Speed Limiter**.

## Build as `.apk` via GitHub Actions

Push this repo to GitHub on the `main` branch. The workflow in `.github/workflows/build-apk.yml` downloads the OpenWrt 25.12.7 `qualcommax/ipq807x` SDK and outputs an installable `.apk` artifact. Install it on the AW1000 with:

```sh
apk add --allow-untrusted ./luci-app-iplimit-*.apk
```

## CLI Usage

```sh
iplimit-ctl apply    # Apply rules from /etc/config/iplimit
iplimit-ctl status   # View active tc HTB classes and byte counters
iplimit-ctl stop     # Clear all limits immediately
```

## License

MIT
