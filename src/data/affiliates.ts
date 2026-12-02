export type AffiliateItem = {
  tag: string;
  title: string;
  description: string;
  href: string;
  featured?: boolean;
};

export const AFFILIATES: AffiliateItem[] = [
  {
    tag: "shop",
    title: "歪果商城",
    description: "艾伦自营的数字商品商店，AI 会员卡密付款后自动发货。",
    href: "https://waiguo.app",
    featured: true,
  },
  {
    tag: "agent",
    title: "Kero AI 编程客户端",
    description: "在本机项目里直接使用 Codex 和 Claude Code，按量计费。",
    href: "https://kero.now",
    featured: true,
  },
  {
    tag: "ai",
    title: "艾伦のAI会员代付",
    description: "提供全网极具性价比的 AI 会员代付代充服务。",
    href: "https://ai.corouter.cc",
    featured: true,
  },
  {
    tag: "bonus",
    title: "海外账号、电话卡、AI 会员购买",
    description: "一站式提供各种海外账号和AI会员购买服务。",
    href: "https://5url.to/acceboy",
  },
  {
    tag: "shop",
    title: "艾伦の小店",
    description: "自营店铺，提供一手货源，博主信誉保证，售后无忧。",
    href: "https://shop.corouter.cc",
  },
];
