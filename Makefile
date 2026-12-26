include $(TOPDIR)/rules.mk

PKG_NAME:=luci-app-iplimit
PKG_VERSION:=1.0.0
PKG_RELEASE:=1

LUCI_TITLE:=LuCI IP Speed Limiter (Per-IP Bandwidth Control)
LUCI_DESCRIPTION:=Limit download and upload internet speeds per client IPv4 address using tc (HTB + IFB) with live UCI reload.
LUCI_DEPENDS:=+luci-base +tc-full +ip-full +kmod-sched-core +kmod-sched +kmod-ifb
LUCI_PKGARCH:=all

PKG_LICENSE:=MIT

include $(TOPDIR)/feeds/luci/luci.mk

# call BuildPackage - OpenWrt buildroot signature
