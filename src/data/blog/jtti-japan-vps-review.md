---
author: 艾伦
pubDatetime: 2026-03-20T12:00:00+08:00
modDatetime: 2026-03-20T12:46:00+08:00
title: JTTI 周年庆日本 VPS 评测：35$/年的中国优化线路，三网回程 AS4837
featured: false
draft: false
categories:
  - 网络与服务器
tags:
  - VPS
  - 日本
  - 评测
description: 对 JTTI 日本机房 35$/年的中国优化线路 VPS 的体验记录与性能实测。
---

这篇是 JTTI 周年庆活动中，日本机房 35$/年中国优化线路 VPS 的使用体验和晚高峰实测记录。

## 活动与套餐概览

- 活动页：[JTTI 周年庆活动地址](https://www.jtti.cc/zh/activity/y2026-anniversary.html?k=H2OEEI)
- 基础配置：1 核 / 1 GB 内存 / 50 GB SSD / 200 Mbps 峰值 / 1000 GB 双向月流量
- 功能：自带快照
- 政策提醒：购买后不支持退款，未写明更换 IP / Push 支持政策，但是可以免费更换绑定邮箱

## 网络与线路

- 去程/回程：
  - 电信 163/4837
  - 移动 CMI/4837
  - 联通 4837 → SoftBank/4837
- 晚高峰延迟：联通约 60 ms，移动电信约 80 ms
- 带宽：实测可长时间跑到 ~185 Mbps

## 体验速记

- 面板/开通：开通很简单，商家支持支付宝付款，注册账号以后选择套餐支付即可
- 稳定性：已经用了一段时间，感觉挺稳定的，晚高峰也一样稳定
- 解锁与合规：基本上都能解锁，唯一不足是 IP 段被谷歌送中了。老艾正在尝试把 IP 定位改回日本，等有结果以后再来汇报。

## 晚高峰实测

以下是我在周五晚高峰进行的测试，供大家参考。完整结果可以查看 [NodeQuality 测试报告](https://nodequality.com/r/9VlB34xAkh5wMiDwvHA1GUwujVOnY1Tg)。

### 💻 基本信息

![JTTI 日本 VPS 基本信息测试结果](https://i.111666.best/image/rap8lBfUQDRF1zakoxmdW6.webp)

### 🎬 IP 质量

![JTTI 日本 VPS IP 质量测试结果](https://i.111666.best/image/l9iSnvCxptn8L97ci7GDzG.webp)

### 🌐 网络质量

![JTTI 日本 VPS 网络质量测试结果](https://i.111666.best/image/IBBKWhZPfgMZJYEUOYoHqr.webp)

### 📍 回程路由

![JTTI 日本 VPS 三网回程路由测试结果](https://i.111666.best/image/5JA3SDLEr4JOfYDAOkwMQf.webp)

## 总结

撇开那些市场上已经买不到的传家宝 VPS，在剩下的选手中，这台 35$/年的机器性价比还是挺不错的。
