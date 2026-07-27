import { useEffect, useMemo, useState } from "react";
import SplitText from "./components/SplitText";
import Stack from "./components/Stack";
import FlipBook from "./components/FlipBook";
import InteractivePortfolioHero from "./components/InteractivePortfolioHero";
import TiltedCard from "./components/TiltedCard";
import StickerPeel from "./components/StickerPeel";
import tableSettingIcon from "../generated-icons/table-setting-square-eaecf0.png";
import platedFoodIcon from "../generated-icons/plated-food-square-eaecf0.png";
import juicerIcon from "../generated-icons/juicer-square-eaecf0.png";
import foodTrayIcon from "../generated-icons/food-tray-square-eaecf0.png";
import diningHandIcon from "../generated-icons/dining-hand-square-eaecf0.png";
import cuttingBoardIcon from "../generated-icons/cutting-board-square-eaecf0.png";
import rainRipplesIcon from "../generated-icons/rain-ripples-transparent.png";
import akuanFiveBanner from "../阿宽/五通图1.jpg";
import akuanPoster from "../阿宽/图层-872.jpg";
import akuanComboBanner from "../阿宽/套餐二联图.jpg";
import akuanMeatBucket from "../阿宽/微信图片_2026-06-16_121702_391.png";
import akuanTopFour from "../阿宽/微信图片_2026-06-16_121710_724.png";
import akuanCucumber from "../阿宽/微信图片_2026-06-16_121714_238.png";
import akuanEggPlate from "../阿宽/微信图片_2026-06-16_121717_174.png";
import akuanPlatter from "../阿宽/微信图片_2026-06-16_121720_193.png";
import akuanSteak from "../阿宽/微信图片_2026-06-16_121723_012.png";
import akuanStory from "../阿宽/微信图片_2026-06-16_122051_939.png";
import akuanPhone from "../阿宽/手机.png";
import akuanLineTexture from "../阿宽/线条.png";
import akuanCheckinPoster from "../阿宽/阿宽收藏打卡图.jpg";
import laVillaDetailArtwork from "../lavilla/lavilla.png";
import chengduFiveBanner from "../成都宴/五通图.png";
import chengduEntryImage from "../成都宴/入口图-1.png";
import chengduLunchLandscape from "../成都宴/午市行政套餐-横.png";
import chengduPremiumLandscape from "../成都宴/尊尚套餐-横.png";
import chengduBanquetLandscape from "../成都宴/香江川韵宴-横.png";
import chengduSetLandscape from "../成都宴/套餐图-横.png";
import chengduSignatureBun from "../成都宴/招牌菜-3年豆瓣醬肉包子.png";
import chengduSignatureFlower from "../成都宴/招牌菜-8年豆瓣酱爆贵花.png";
import chengduSignaturePork from "../成都宴/招牌菜-絕味紅燒肉.png";
import chengduSignatureFish from "../成都宴/招牌菜-熗鍋桂花魚.png";
import chengduLineTexture from "../成都宴/线条.png";
import chengduLunchMenu from "../成都宴/午市行政套餐.png";
import chengduPremiumMenu from "../成都宴/尊尚套餐.png";
import chengduBanquetMenu from "../成都宴/香江川韵宴.png";
import pageIllustration from "../页面插画/umbrella-transparent.png";
import huangpuFiveBanner from "../黄埔华苑/2月五通图.jpg";
import huangpuEntryImage from "../黄埔华苑/2月入口图.jpg";
import huangpuPhone from "../黄埔华苑/图层-41.png";
import huangpuComboBanner from "../黄埔华苑/套餐二连图.jpg";
import huangpuSetRecommended from "../黄埔华苑/套餐图-【老广风味推荐】.jpg";
import huangpuSetGathering from "../黄埔华苑/套餐图-【欢聚一堂4人餐】.jpg";
import huangpuSetDimSum from "../黄埔华苑/套餐图-【经典点心早茶】.jpg";
import huangpuSetFamily from "../黄埔华苑/套餐图-【地道广府合家欢】.jpg";
import huangpuSignatureShrimp from "../黄埔华苑/招牌菜-招牌虾饺.jpg";
import huangpuSignatureRiceRoll from "../黄埔华苑/招牌菜-爽脆鲜虾红米肠.jpg";
import huangpuSignatureFish from "../黄埔华苑/招牌菜-豉汁蒸水库鱼头.jpg";
import huangpuPosterCheckin from "../黄埔华苑/收藏打卡点赞1.jpg";
import huangpuPosterReview from "../黄埔华苑/邀请评价.jpg";
import huangpuPosterReunion from "../黄埔华苑/黄埔华苑.jpg";
import huangpuPosterPeachGum from "../黄埔华苑/妇女节桃胶.jpg";
import huangpuPoster520 from "../黄埔华苑/520KT海报.jpg";
import huangpuPosterSpring from "../黄埔华苑/4月踏春季亲子家庭.jpg";
import huangpuPosterMother from "../黄埔华苑/母亲节.jpg";
import huangpuLineTexture from "../黄埔华苑/线条1.png";

import xiangFiveBanner from "../xiang/西班牙五连图.jpg";
import xiangPhone from "../xiang/图层-42.png";
import xiangComboBanner from "../xiang/套餐二连图.jpg";
import xiangEntryImage from "../xiang/西班牙-入口图.png";
import xiangSet520 from "../xiang/515五通图.jpg";
import xiangSetFour from "../xiang/515四人套餐.jpg";
import xiangSetGather from "../xiang/西班牙四人欢聚套餐.jpg";
import xiangSetShisha from "../xiang/519shisha微醺特选套餐.jpg";
import xiangSignature1 from "../xiang/0526招牌菜-1.jpg";
import xiangSignature3 from "../xiang/0526招牌菜-3.jpg";
import xiangSignature7 from "../xiang/0526招牌菜-7.jpg";
import xiangLineTexture from "../xiang/线条.png";
import xiangPoster520 from "../xiang/新鲜事_02.jpg";
import xiangPosterPair from "../xiang/519双人套餐.jpg";
import xiangPosterChef from "../xiang/西班牙餐厅主厨介绍.jpg";
import ikalFiveBanner from "../ikal/墨西哥深圳店五连图.jpg";
import ikalSecondBanner from "../ikal/墨西哥广州五通.jpg";
import ikalComboBanner from "../ikal/墨西哥套餐二连图.jpg";
import ikalEntryRed from "../ikal/广州新店入口图.jpg";
import ikalEntryGreen from "../ikal/深圳新店入口图.jpg";
import ikalSetBeer from "../ikal/啤酒套餐.jpg";
import ikalSetCocktail from "../ikal/鸡尾酒5-1.jpg";
import ikalSetCocktailEight from "../ikal/鸡尾酒8-1.jpg";
import ikalLineTexture from "../ikal/线条2.png";
import ikalPosterNew from "../ikal/墨西哥新菜上市0226-拷贝.jpg";
import ikalPosterWelcome from "../ikal/收藏打卡广粤CMYK11-8.jpg";
import ikalPosterLadies from "../ikal/墨西哥商家新鲜事.jpg";
import ikalPosterInvitation from "../ikal/藍小姐.jpg";

const diningDetailBackground = "/assets/works/dining-background.jpg";

const categories = [
  { id: "wechat-longform", label: "\u516c\u4f17\u53f7\u957f\u56fe\u6587" },
  { id: "redbook-graphic", label: "\u7b14\u8bb0\u56fe\u6587" },
  { id: "dianping-shop", label: "\u9910\u996e\u9879\u76ee" },
  { id: "company-web", label: "\u7f51\u9875\u753b\u518c" },
];

const categoryMap = Object.fromEntries(categories.map((item) => [item.id, item.label]));
const VIEW_STATE_KEY = "portfolio-view-state";

function saveViewState(nextState) {
  try {
    sessionStorage.setItem(VIEW_STATE_KEY, JSON.stringify(nextState));
  } catch {
    // ignore storage failures
  }
}

function readViewState() {
  try {
    const raw = sessionStorage.getItem(VIEW_STATE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

const palette = {
  "wechat-longform": ["#f2eee9", "#242321", "#6a655e", "#242321"],
  "redbook-graphic": ["#f2eee9", "#242321", "#6a655e", "#242321"],
  "dianping-shop": ["#f2eee9", "#242321", "#6a655e", "#242321"],
  "poster-material": ["#f2eee9", "#242321", "#6a655e", "#242321"],
  "company-web": ["#f2eee9", "#242321", "#6a655e", "#242321"],
};

const redbookImage = (folder, file) => `/assets/works/redbook/${folder}/${file}`;
const dianpingFrameImages = [
  tableSettingIcon,
  platedFoodIcon,
  juicerIcon,
  foodTrayIcon,
  diningHandIcon,
  cuttingBoardIcon,
];
const dianpingFrameTags = [
  "La Villa 4 Grill House",
  "\u6210\u90fd\u5bb4",
  "\u9ec4\u57d4\u534e\u82d1",
  "\u963f\u5bbd\u6a61\u679c",
  "ikal.Tequila\u58a8\u897f\u54e5\u9910\u5385",
  "xiang\u00b7\u98e8\u00b7\u76f4\u706b\u6599\u7406",
];
const dianpingFrameOrder = [3, 2, 1, 0, 5, 4];
const redbookOrder = [22, 38, 7, 31, 13, 28, 3, 20, 11, 33, 39, 16, 5, 27, 18, 2, 30, 9, 14, 32, 6, 25, 1, 17, 29, 10, 23, 4, 19, 24, 26, 8, 21, 12, 15, 34, 35, 36, 37];

const redbookProjects = [
  { folder: 1, files: ["1.gif", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg", "10.jpg", "11.jpg", "12.gif"] },
  { folder: 2, files: ["1.gif", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg", "14.jpg"] },
  { folder: 3, files: ["1.gif", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.gif"] },
  { folder: 4, files: ["1.gif", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg", "14.jpg"] },
  { folder: 5, files: ["1.gif", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg", "10.jpg", "11.jpg", "12.jpg"] },
  { folder: 6, files: ["1.gif", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg", "10.jpg", "11.jpg", "12.jpg"] },
  { folder: 7, files: ["1.gif", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg", "14.jpg", "15.jpg"] },
  { folder: 8, files: ["1.gif", "2.gif", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg", "10.jpg", "11.jpg", "12.jpg"] },
  { folder: 9, files: ["1.gif", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg"] },
  { folder: 10, files: ["1.gif", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg"] },
  { folder: 11, files: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg"] },
  { folder: 12, files: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg", "10.jpg", "11.jpg", "12.jpg"] },
  { folder: 13, files: ["1.jpg", "2.jpg"], tagLabel: "\u9a8f\u58f9\u4e07\u90a6" },
  { folder: 14, files: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg"], tagLabel: "\u9a8f\u58f9\u4e07\u90a6" },
  { folder: 15, files: ["1.jpg", "2.jpg"], tagLabel: "\u9a8f\u58f9\u4e07\u90a6" },
  { folder: 16, files: ["1.gif", "2.jpg"], tagLabel: "\u9a8f\u58f9\u4e07\u90a6" },
  { folder: 17, files: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg"], tagLabel: "\u9a8f\u58f9\u4e07\u90a6" },
  { folder: 18, files: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg", "10.jpg", "11.jpg"], tagLabel: "\u9a8f\u58f9\u4e07\u90a6" },
  { folder: 19, files: ["1.jpg", "2.jpg"], tagLabel: "\u9a8f\u58f9\u4e07\u90a6" },
  { folder: 20, files: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg"], tagLabel: "\u9a8f\u58f9\u4e07\u90a6" },
  { folder: 21, files: ["1.jpg", "2.jpg"], tagLabel: "\u9a8f\u58f9\u4e07\u90a6" },
  { folder: 22, files: ["1.png", "2.png", "3.png", "4.jpeg", "5.jpeg", "6.jpeg"], tagLabel: "\u9a8f\u58f9\u4e07\u90a6" },
  { folder: 23, files: ["1.jpeg", "2.jpeg", "3.jpeg", "4.jpeg", "5.jpeg", "6.jpeg"], tagLabel: "\u9a8f\u58f9\u4e07\u90a6" },
  { folder: 24, files: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg"], tagLabel: "\u4e2d\u534e\u5e7f\u573a" },
  { folder: 25, files: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg"], tagLabel: "\u4e2d\u534e\u5e7f\u573a" },
  { folder: 26, files: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg"], tagLabel: "\u4e2d\u534e\u5e7f\u573a" },
  { folder: 27, files: ["1.jpg", "2.jpg", "3.jpg", "4.jpg"], tagLabel: "\u4e2d\u534e\u5e7f\u573a" },
  { folder: 28, files: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg"], tagLabel: "\u4e2d\u534e\u5e7f\u573a" },
  { folder: 29, files: ["1.jpg", "2.jpg", "3.jpg", "4.jpg"], tagLabel: "\u4e2d\u534e\u5e7f\u573a" },
  { folder: 30, files: ["1.jpeg", "2.jpeg", "3.jpeg", "4.jpeg"], tagLabel: "\u4e2d\u534e\u5e7f\u573a" },
  { folder: 31, files: ["1.jpg", "2.jpg", "3.jpg", "4.jpg"], tagLabel: "\u4e07\u83f1\u6c47" },
  { folder: 32, files: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg"], tagLabel: "\u4e07\u83f1\u6c47" },
  { folder: 33, files: ["1.jpg", "2.png", "3.png"], tagLabel: "\u4e07\u83f1\u6c47" },
  { folder: 34, files: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg", "10.jpg", "11.jpg"], tagLabel: "\u9a8f\u58f9\u4e07\u90a6" },
  { folder: 35, files: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg", "14.jpg", "15.jpg", "16.jpg", "17.jpg", "18.jpg"], tagLabel: "\u9a8f\u58f9\u4e07\u90a6" },
  { folder: 36, files: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg", "14.jpg", "15.jpg", "16.jpg"], tagLabel: "\u9a8f\u58f9\u4e07\u90a6" },
  { folder: 37, files: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg"], tagLabel: "\u9a8f\u58f9\u4e07\u90a6" },
  { folder: 38, files: ["\u9886\u5c557-3-1.gif", "\u9886\u5c557-3-2.jpg", "\u9886\u5c557-3-3.jpg", "\u9886\u5c557-3-4.jpg", "\u9886\u5c557-3-5.jpg", "\u9886\u5c557-3-6.gif", "\u9886\u5c557-3-7.jpg", "\u9886\u5c557-3-8.jpg", "\u9886\u5c557-3-9.jpg", "\u9886\u5c557-3-10.jpg", "\u9886\u5c557-3-11.jpg", "\u9886\u5c557-3-12.jpg", "\u9886\u5c557-3-13.jpg", "\u9886\u5c557-3-14.jpg", "\u9886\u5c557-3-15.gif", "\u9886\u5c557-3-16.gif"], tagLabel: "\u8354\u6e7e\u9886\u5c55" },
  { folder: 39, files: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg"], tagLabel: "\u9a8f\u58f9\u4e07\u90a6" },
].map(({ folder, files, tagLabel }) => {
  const images = files.map((file) => redbookImage(folder, file));
  return {
    id: `redbook-folder-${folder}`,
    folder,
    title: `\u5c0f\u7ea2\u4e66\u56fe\u6587 ${String(folder).padStart(2, "0")}`,
    category: "redbook-graphic",
    clientType: "\u5c0f\u7ea2\u4e66\u56fe\u6587",
    tagLabel: tagLabel || "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a",
    shape: "square",
    coverImage: images[0],
    images,
  };
}).sort((a, b) => redbookOrder.indexOf(a.folder) - redbookOrder.indexOf(b.folder));

const projects = [
  {
    id: "tea-longform",
    title: "\u8336\u996e\u65b0\u54c1\u516c\u4f17\u53f7\u957f\u56fe",
    category: "wechat-longform",
    clientType: "\u9910\u996e\u8336\u996e",
    tagLabel: "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a",
    previewTitle: "\u8336\u996e\u65b0\u54c1\u4e0a\u65b0\uff0c\u7ed9\u8fd9\u4e2a\u590f\u5929\u52a0\u4e00\u70b9\u6e05\u723d",
    imageCount: 1,
    shape: "long",
    coverImage: "/assets/works/wechat/\u56fe1.png",
    externalUrl: "https://mp.weixin.qq.com/s/7ulNZ7sGXz-NOLC7_c1ICA",
  },
  {
    id: "hotpot-longform",
    title: "\u706b\u9505\u95e8\u5e97\u6d3b\u52a8\u957f\u56fe",
    category: "wechat-longform",
    clientType: "\u9910\u996e\u8fde\u9501",
    tagLabel: "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a",
    previewTitle: "\u95e8\u5e97\u6d3b\u52a8\u8fdb\u5ea6\u6761\u5373\u5c06\u62c9\u6ee1\uff0c\u4e00\u8d77\u53bb\u5403\u70ed\u6c14",
    imageCount: 1,
    shape: "long",
    coverImage: "/assets/works/wechat/\u56fe2.png",
    externalUrl: "https://mp.weixin.qq.com/s/7_icepL_mIh4Wf_fCh08XQ",
  },
  ...redbookProjects,
  {
    id: "dianping-cafe",
    title: "\u5496\u5561\u5e97\u5927\u4f17\u70b9\u8bc4\u88c5\u4fee",
    category: "dianping-shop",
    clientType: "\u5496\u5561\u5546\u5bb6",
    imageCount: 4,
    shape: "page",
  },
  {
    id: "fresh-poster",
    title: "\u5468\u672b\u5957\u9910\u65b0\u9c9c\u4e8b\u6d77\u62a5",
    category: "poster-material",
    clientType: "\u9910\u996e\u5546\u5bb6",
    imageCount: 5,
    shape: "poster",
  },
  {
    id: "offline-menu",
    title: "\u95e8\u5e97\u83dc\u5355\u4e0e\u7269\u6599",
    category: "poster-material",
    clientType: "\u7ebf\u4e0b\u95e8\u5e97",
    imageCount: 5,
    shape: "material",
  },
  {
    id: "brunch-longform",
    title: "Brunch \u54c1\u724c\u6d3b\u52a8\u63a8\u6587",
    category: "wechat-longform",
    clientType: "\u897f\u9910\u8f7b\u98df",
    tagLabel: "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a",
    previewTitle: "\u5468\u672b\u9650\u5b9a\u4e0a\u65b0\uff0c\u4eca\u5929\u60f3\u559d\u54ea\u4e00\u676f",
    imageCount: 1,
    shape: "long",
    coverImage: "/assets/works/wechat/\u56fe3.png",
    externalUrl: "https://mp.weixin.qq.com/s/gWBmXpkdvDJFDhefDEoGqQ",
  },
];

const wechatArticleDetails = [
  ["https://mp.weixin.qq.com/s/4TgV2-7BV43GwRaVjUbE8Q", "\u4e2d\u534e\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/eP3FfIUDee0hHCqlMnkvwQ", "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/NrRtpUQM3KRSXcMgOqxyQA", "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/j9zzPpgEnbJXYWbkMS_m7w", "\u9a8f\u58f9\u4e07\u90a6\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/nTUWudpKo8WxdD5xBzc2Ow", "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/S_jhRzM_o6mvxHOKNcpOAg", "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/Kpg9w9sbl2TMAiD1YPzSnQ", "\u4e2d\u534e\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/BU5yMFTz05ZXQ_YiRVUrcw", "\u4e07\u83f1\u6c47"],
  ["https://mp.weixin.qq.com/s/OJQ4zhrqe31HnRprt7q-MQ", "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/RbjNhdRlaZO1F8gbkOKs4Q", "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/qNxfQwXhfnIgIMJqoaMn2g", "\u4e2d\u534e\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/Pkyyrfnn-_VM7AuxRUkQ3A", "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/VcLYM5Y9desezmmVT_pfdw", "\u4e07\u83f1\u6c47"],
  ["https://mp.weixin.qq.com/s/CeDFzHk7fzPSpzA6hBAf3A", "\u4e2d\u534e\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/CPY6f-QNIv9H_fKHa5HfPA", "\u4e2d\u534e\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/0hGtlWUyNnrnFnBeHudgkw", "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/7XYsf0qNo42eZ2NDlGPyMQ", "\u4e2d\u534e\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/aE-9KLox3bpu8tuGQbHErA", "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/SM_5v8CqzBjtxR2NgJNBDA", "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/d8lDi_X3bwKUNsGocUDi4A", "\u4e2d\u534e\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/gWBmXpkdvDJFDhefDEoGqQ", "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/_suFvRJGFCZuIxANsCG7IQ", "\u4e2d\u534e\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/XGWQ4qcG-nKMJhVOKRAR9Q", "\u4e2d\u534e\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/C78HUaZMUE0d3mTQ3aVGVQ", "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/-0ZGvDtxdbj8okzHzloQMA", "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/k7LqmPYzN1EQ2MvxEQmpxA", "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/bbIV1VPFmNJJWdG_2j3b7A", "\u4e2d\u534e\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/H2bv-IeExP7wPH0xV8xQYw", "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/71xempYFV8GpQj8ruulvwg", "\u4e2d\u534e\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/ukIrzWXMeIucyZae31norQ", "\u4e2d\u534e\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/MOeKLevAnGMd0W3zYLFwlA", "\u4e2d\u534e\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/60oISi6SLZ7JVYcOb1G4rw", "\u4e2d\u534e\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/t8gUIfYDfgmUt5Dq2Lab2Q", "\u4e2d\u534e\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/3yLgc7GwmHZg9t4NeT3FIA", "\u4e2d\u534e\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/qnaBeQtC3Qv3kgcffj9uhQ", "\u4e2d\u534e\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/nJflnIe_U_c9-83kuKofxw", "\u4e2d\u534e\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/OegYFbsHTfqe9olwzgV_gw", "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/3WKnZ52_1oMhn5u-QcDcVA", "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/AOl0Uevjki9jjmIG9c_-CQ", "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/tsLjsp_h7epowlr7og6A-A", "\u9a8f\u58f9\u4e07\u90a6\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/GqRQ0IDsce4VsU_tKcHWTA", "\u9a8f\u58f9\u4e07\u90a6\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/0nW64NOBp5Wpc5-f9VYjiw", "\u9a8f\u58f9\u4e07\u90a6\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/J9puY0iNd3apgjsv2JFkqg", "\u4e2d\u534e\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/Gp7owdtDm0uXvZlfeBHRPA", "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/3eN3H7FbLT28AiA8Qd4UBQ", "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/7ulNZ7sGXz-NOLC7_c1ICA", "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/qhtYF7u4_YUgcqmnOTXsXg", "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/oQ5MnvvfKO12pfMM7CjqRQ", "\u4e07\u83f1\u6c47"],
  ["https://mp.weixin.qq.com/s/MNaqIiQRXfaDo8LJ8PlMfQ", "\u4e2d\u534e\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/7LQhTGcOZKftTFpXGsFZyw", "\u4e2d\u534e\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/Y_ga78k4DXMcQ4n2CfNGDg", "\u4e2d\u534e\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/7_icepL_mIh4Wf_fCh08XQ", "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/oG21K9-UdCRrfqVhZxQViw", "\u4e2d\u534e\u5e7f\u573a"],
  ["https://mp.weixin.qq.com/s/XvUwnGyO_FGAaFCEYjVkbg", "\u60a6\u79c0\u4f1a"],
  ["https://mp.weixin.qq.com/s/pJZVw4YyFGFgrYlE9PiDqA", "\u4e09\u4e9a\u4e9a\u7279\u5170\u8482\u65af"],
  ["https://mp.weixin.qq.com/s/2VPcsF7KiVWteZFqiq9e9w", "\u4e09\u4e9a\u4e9a\u7279\u5170\u8482\u65af"],
  ["https://mp.weixin.qq.com/s/lGPwOv8hln6ueUy6iqjvkg", "\u4e07\u5bb6\u4e50"],
  ["https://mp.weixin.qq.com/s/_gkaVxPjNKxlBnY_Ir1lsw", "\u4e07\u5bb6\u4e50"],
  ["https://mp.weixin.qq.com/s/j-2z57wGRrNpVZBQSvHoFw", "\u4e07\u5bb6\u4e50"],
  ["https://mp.weixin.qq.com/s/2kgHGr8SKXpG48ekX7KDjw", "\u9676\u9676\u5c45"],
  ["https://mp.weixin.qq.com/s/uhVAAZbjEfSXeFLqeZPQlQ", "\u4e07\u5bb6\u4e50"],
  ["https://mp.weixin.qq.com/s/euNJHUyvEJB5oRikBX7WGg", "\u4e07\u5bb6\u4e50"],
  ["https://mp.weixin.qq.com/s/ni9q1PxyExoj6ArFCSrH6Q", "\u4e07\u5bb6\u4e50"],
  ["https://mp.weixin.qq.com/s/HDiHqE1Cg1ItKZib5WU2TQ", "\u4e07\u5bb6\u4e50"],
  ["https://mp.weixin.qq.com/s/9N59Su3VE6VEAZUVWzCQYQ", "\u4e07\u5bb6\u4e50"],
  ["https://mp.weixin.qq.com/s/w3g83Cx2ps9OCvvxTpOklA", "\u4e07\u5bb6\u4e50"],
  ["https://mp.weixin.qq.com/s/ixOQ9m0V6Z4OarKlnEAEdg", "\u4e07\u5bb6\u4e50"],
  ["https://mp.weixin.qq.com/s/Tus66UpS8i2JBtMMw7RMBQ", "\u4e07\u5bb6\u4e50"],
  ["https://mp.weixin.qq.com/s/nHHiIaw6cl4ZLx6xv4P-hg", "\u4e07\u5bb6\u4e50"],
  ["https://mp.weixin.qq.com/s/2XVGBijxMZW3K33M6rs28A", "\u4e07\u5bb6\u4e50"],
  ["https://mp.weixin.qq.com/s/cDrkDQVQE2umCPJ6tEovnQ", "\u9a8f\u58f9\u4e07\u90a6"],
  ["https://mp.weixin.qq.com/s/62evuNWClLLAGWmQqHXXDg", "\u9a8f\u58f9\u4e07\u90a6"],
  ["https://mp.weixin.qq.com/s/1e_wyO4bPpSzl-XG0utcfw", "\u9a8f\u58f9\u4e07\u90a6"],
  ["https://mp.weixin.qq.com/s/WJIeKd8SdPykZ5Mzrz2_DA", "\u4e2d\u534e\u5e7f\u573a"],
];

const wechatArticleProjects = wechatArticleDetails.map(([externalUrl, tagLabel], index) => {
  const number = index + 1;
  const extension = number === 51 || number === 53 || number === 61 ? "png" : "jpg";
  const filename = number >= 61
    ? `\u56fe\uff08${number}\uff09.${extension}`
    : `\u56fe (${number}).${extension}`;
  return {
    id: `wechat-article-${String(number).padStart(2, "0")}`,
    title: `\u516c\u4f17\u53f7\u957f\u56fe\u6587 ${String(number).padStart(2, "0")}`,
    category: "wechat-longform",
    clientType: tagLabel,
    tagLabel,
    imageCount: 1,
    shape: "long",
    coverImage: `/assets/works/wechat/${filename}`,
    externalUrl,
  };
});

// Keep the order stable while spreading neighboring source files across the masonry.
const priorityWechatProjectIds = [
  "wechat-article-18",
  "wechat-article-46",
  "wechat-article-27",
  "wechat-article-38",
];

const originalWechatArticleProjects = wechatArticleProjects.filter((project) => Number(project.id.slice(-2)) <= 60);
const addedWechatArticleProjects = wechatArticleProjects.filter((project) => Number(project.id.slice(-2)) >= 61);

const scatteredWechatArticleProjects = [
  ...priorityWechatProjectIds.map((id) => originalWechatArticleProjects.find((project) => project.id === id)),
  ...Array.from({ length: originalWechatArticleProjects.length }, (_, index) =>
    originalWechatArticleProjects[(index * 17) % originalWechatArticleProjects.length]
  ).filter((project) => !priorityWechatProjectIds.includes(project.id)),
  ...addedWechatArticleProjects,
];

const portfolioProjects = [
  ...scatteredWechatArticleProjects,
  ...projects.filter((project) => project.category !== "wechat-longform"),
];

function getCanvasSize(shape, isCover) {
  if (isCover) return { width: 900, height: 1125 };
  if (shape === "long") return { width: 900, height: 2400 };
  if (shape === "page") return { width: 1100, height: 1500 };
  if (shape === "material") return { width: 1200, height: 900 };
  return { width: 1080, height: 1350 };
}

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = Array.from(text);
  let line = "";
  let currentY = y;

  words.forEach((word) => {
    const testLine = line + word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = word;
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  });

  ctx.fillText(line, x, currentY);
}

function drawFrame(ctx, canvas, colors) {
  ctx.strokeStyle = colors[3];
  ctx.lineWidth = Math.max(3, canvas.width * 0.006);
  ctx.strokeRect(canvas.width * 0.045, canvas.width * 0.045, canvas.width * 0.91, canvas.height - canvas.width * 0.09);

  ctx.strokeStyle = "rgba(36,35,33,0.2)";
  ctx.setLineDash([12, 12]);
  ctx.strokeRect(canvas.width * 0.065, canvas.width * 0.065, canvas.width * 0.87, canvas.height - canvas.width * 0.13);
  ctx.setLineDash([]);
}

function drawOrganicShapes(ctx, canvas, colors, index) {
  const shapes = [
    [0.72, 0.08, 0.18, colors[1]],
    [0.12, 0.48, 0.16, colors[2]],
    [0.66, 0.68, 0.13, colors[1]],
  ];

  shapes.forEach(([x, y, r, color], shapeIndex) => {
    ctx.save();
    ctx.translate(canvas.width * x, canvas.height * y);
    ctx.rotate((index + shapeIndex) * 0.45);
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.45;
    ctx.beginPath();
    ctx.ellipse(0, 0, canvas.width * r, canvas.width * r * 0.68, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}

function drawContentBlocks(ctx, canvas, colors, shape, index) {
  const startY = canvas.height * (shape === "long" ? 0.43 : 0.48);
  const blockCount = shape === "long" ? 7 : 4;
  const gap = canvas.height * (shape === "long" ? 0.035 : 0.04);
  const blockHeight = canvas.height * (shape === "long" ? 0.06 : 0.08);

  for (let i = 0; i < blockCount; i += 1) {
    const y = startY + i * (blockHeight + gap);
    const widthRatio = i % 3 === 0 ? 0.74 : i % 3 === 1 ? 0.58 : 0.66;
    const x = canvas.width * (i % 2 === 0 ? 0.1 : 0.18);

    ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.82)" : "rgba(255,255,255,0.58)";
    roundRect(ctx, x, y, canvas.width * widthRatio, blockHeight, canvas.width * 0.02);
    ctx.fill();

    ctx.fillStyle = i % 2 === 0 ? colors[1] : colors[2];
    roundRect(
      ctx,
      x + canvas.width * 0.025,
      y + blockHeight * 0.32,
      canvas.width * (0.28 + ((index + i) % 3) * 0.07),
      blockHeight * 0.22,
      canvas.width * 0.01
    );
    ctx.fill();
  }
}

function makePlaceholder(project, index, mode = "detail") {
  const width = mode === "cover" ? 1000 : 1080;
  const height = mode === "cover" ? 1250 : 1600;
  return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none"><rect width="100%" height="100%" fill="%23e9a298"/></svg>`;
}

function getProjectGridClass(activeCategory) {
  if (activeCategory === "wechat-longform") return "project-grid is-wechat-masonry";
  if (activeCategory === "redbook-graphic") return "project-grid is-category-masonry is-redbook-masonry";
  if (activeCategory !== "all") return "project-grid is-category-masonry";
  return "project-grid";
}

function getProjectCardClass(activeCategory, variant = "") {
  if (activeCategory !== "wechat-longform") return "project-card";
  return `project-card is-wechat-masonry-card${variant ? ` ${variant}` : ""}`;
}

function getProjectCoverClass(activeCategory, index) {
  if (activeCategory === "all") return "project-cover";
  const variants = [
    "is-hero",
    "is-tall",
    "is-short",
    "is-medium",
    "is-tall",
    "is-squareish",
    "is-short",
    "is-medium",
  ];
  return `project-cover ${variants[index % variants.length]}`;
}

function getPreviewTitle(project) {
  const title = project.previewTitle || project.title;
  const characters = Array.from(title);
  return characters.length > 20 ? `${characters.slice(0, 20).join("")}...` : title;
}

function getWechatMasonryColumns(projects) {
  if (!projects.length) return [[], [], [], [], []];

  const rows = Math.max(1, Math.ceil(projects.length / 5));

  const coverPatternByColumn = [
    ["is-hero", "is-short", "is-tall", "is-medium", "is-short", "is-tall", "is-medium"],
    ["is-medium", "is-tall", "is-short", "is-hero", "is-medium", "is-short", "is-tall"],
    ["is-short", "is-medium", "is-hero", "is-short", "is-tall", "is-medium", "is-short"],
    ["is-tall", "is-short", "is-medium", "is-tall", "is-short", "is-hero", "is-medium"],
    ["is-medium", "is-short", "is-tall", "is-medium", "is-hero", "is-short", "is-tall"],
  ];

  const cardPatternByColumn = [
    ["is-emphasis", "is-compact", "is-regular", "is-tall-stack", "is-compact", "is-regular", "is-tall-stack"],
    ["is-regular", "is-tall-stack", "is-compact", "is-emphasis", "is-regular", "is-compact", "is-tall-stack"],
    ["is-compact", "is-regular", "is-emphasis", "is-compact", "is-tall-stack", "is-regular", "is-compact"],
    ["is-tall-stack", "is-compact", "is-regular", "is-tall-stack", "is-compact", "is-emphasis", "is-regular"],
    ["is-regular", "is-compact", "is-tall-stack", "is-emphasis", "is-regular", "is-compact", "is-tall-stack"],
  ];

  return Array.from({ length: 5 }, (_, columnIndex) =>
    Array.from({ length: rows }, (_, rowIndex) => {
      const coverClass = coverPatternByColumn[columnIndex][rowIndex % coverPatternByColumn[columnIndex].length];
      const baseProject = projects[rowIndex * 5 + columnIndex];
      if (!baseProject) return null;
      const outlineTrialClass = columnIndex === 0 && rowIndex === 0 ? " is-outline-trial" : "";
      return {
        ...baseProject,
        id: `${baseProject.id}-wechat-slot-${columnIndex}-${rowIndex}`,
        coverClass: `project-cover ${coverClass}${outlineTrialClass}`,
        cardVariant: cardPatternByColumn[columnIndex][rowIndex % cardPatternByColumn[columnIndex].length],
      };
    }).filter(Boolean)
  );
}

function getCategoryMasonryColumns(projects) {
  if (!projects.length) return [[], [], [], [], []];

  const coverPatternByColumn = [
    ["is-tall", "is-short", "is-medium", "is-short", "is-tall"],
    ["is-medium", "is-tall", "is-short", "is-medium", "is-short"],
    ["is-short", "is-medium", "is-tall", "is-short", "is-medium"],
    ["is-tall", "is-short", "is-medium", "is-tall", "is-short"],
    ["is-medium", "is-tall", "is-short", "is-medium", "is-tall"],
  ];

  const columns = Array.from({ length: 5 }, () => []);
  projects.forEach((baseProject, index) => {
    const columnIndex = index % 5;
    const rowIndex = columns[columnIndex].length;
    const coverColumn = coverPatternByColumn[columnIndex];
    columns[columnIndex].push({
      ...baseProject,
      id: `${baseProject.id}-category-slot-${columnIndex}-${rowIndex}`,
      sourceProjectId: baseProject.id,
      coverClass: `project-cover ${coverColumn[rowIndex % coverColumn.length]}`,
    });
  });
  return columns;
}

const routePaths = {
  home: "/",
  works: "/works",
  about: "/about",
  contact: "/contact",
};

const diningDetailPath = (index) => `/dining-project/${index + 1}`;

function routeFromPath(pathname) {
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  if (/^\/dining-project\/\d+$/.test(normalizedPath)) return "dining-project";
  return Object.entries(routePaths).find(([, path]) => path === normalizedPath)?.[0] ?? "home";
}

function diningIndexFromPath(pathname) {
  const match = pathname.match(/^\/dining-project\/(\d+)\/?$/);
  const index = match ? Number(match[1]) - 1 : 0;
  return Math.max(0, Math.min(dianpingFrameImages.length - 1, index));
}

function App() {
  const initialViewState = readViewState();
  const [route, setRoute] = useState(() => routeFromPath(window.location.pathname));
  const [activeCategory, setActiveCategory] = useState(() => {
    const savedCategory = initialViewState?.activeCategory;
    return categories.some((category) => category.id === savedCategory) ? savedCategory : categories[0].id;
  });
  const [selectedProject, setSelectedProject] = useState(null);
  const [lightbox, setLightbox] = useState(null);
  const [redbookSlideIndex, setRedbookSlideIndex] = useState(0);
  const [redbookDragStartX, setRedbookDragStartX] = useState(null);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(routeFromPath(window.location.pathname));
      setSelectedProject(null);
      setLightbox(null);
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("modal-open", Boolean(selectedProject));
    return () => document.body.classList.remove("modal-open");
  }, [selectedProject]);

  useEffect(() => {
    const isDiningDetail = route === "dining-project";
    document.body.classList.toggle("dining-detail-body", isDiningDetail);
    if (isDiningDetail) {
      document.body.style.setProperty("--dining-detail-background", `url(${diningDetailBackground})`);
    } else {
      document.body.style.removeProperty("--dining-detail-background");
    }
    return () => {
      document.body.classList.remove("dining-detail-body");
      document.body.style.removeProperty("--dining-detail-background");
    };
  }, [route]);

  useEffect(() => {
    setRedbookSlideIndex(0);
    setRedbookDragStartX(null);
  }, [selectedProject?.id]);

  useEffect(() => {
    saveViewState({
      route,
      activeCategory,
      scrollY: window.scrollY,
    });
  }, [route, activeCategory]);

  useEffect(() => {
    const persistCurrentView = () => {
      saveViewState({
        route,
        activeCategory,
        scrollY: window.scrollY,
      });
    };

    window.addEventListener("pagehide", persistCurrentView);
    return () => window.removeEventListener("pagehide", persistCurrentView);
  }, [route, activeCategory]);

  const projectsWithImages = useMemo(
    () =>
      portfolioProjects.map((project) => ({
        ...project,
        coverImage: project.coverImage || makePlaceholder(project, 0, "cover"),
        images:
          project.images ||
          Array.from({ length: project.imageCount }, (_, index) => makePlaceholder(project, index)),
      })),
    []
  );

  const visibleProjects = useMemo(() => {
    return activeCategory === "all"
      ? projectsWithImages
      : projectsWithImages.filter((project) => project.category === activeCategory);
  }, [activeCategory, projectsWithImages]);

  const wechatMasonryColumns = useMemo(() => getWechatMasonryColumns(visibleProjects), [visibleProjects]);
  const categoryMasonryColumns = useMemo(() => getCategoryMasonryColumns(visibleProjects), [visibleProjects]);
  const navigateTo = (nextRoute) => {
    const nextPath = routePaths[nextRoute];
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ route: nextRoute }, "", nextPath);
    }
    setRoute(nextRoute);
    setSelectedProject(null);
    setLightbox(null);
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  };

  const closeProject = () => {
    setSelectedProject(null);
    setLightbox(null);
  };

  const changeRedbookSlide = (delta) => {
    const imageCount = selectedProject?.images?.length ?? 0;
    if (!imageCount) return;
    setRedbookSlideIndex((current) => (current + delta + imageCount) % imageCount);
  };

  const finishRedbookDrag = (clientX) => {
    if (redbookDragStartX === null) return;
    const delta = clientX - redbookDragStartX;
    if (Math.abs(delta) > 36) {
      changeRedbookSlide(delta < 0 ? 1 : -1);
    }
    setRedbookDragStartX(null);
  };

  const openProject = (project) => {
    if (project.articleImages?.length) {
      setSelectedProject(project);
      return;
    }

    if (project.externalUrl) {
      saveViewState({
        route,
        activeCategory,
        scrollY: window.scrollY,
      });
      window.open(project.externalUrl, "_blank", "noopener,noreferrer");
      return;
    }

    setSelectedProject(project);
  };

  const openDiningProject = (index) => {
    const nextPath = diningDetailPath(index);
    window.history.pushState({ route: "dining-project" }, "", nextPath);
    setRoute("dining-project");
    setSelectedProject(null);
    setLightbox(null);
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  };

  const diningDetailIndex = diningIndexFromPath(window.location.pathname);

  return (
    <>
      <header className={`site-header${route === "dining-project" ? " site-header-dining-detail" : ""}`}>
        <a
          className="brand-mark"
          href={routePaths.home}
          onClick={(event) => {
            event.preventDefault();
            navigateTo("home");
          }}
          aria-label="\u56de\u5230\u9996\u9875"
        >
          <img className="brand-logo" src="/assets/brand-logo.svg" alt="portfolio@\u4e0b\u96e8" />
        </a>

        <nav className="site-nav" aria-label="\u4e3b\u5bfc\u822a">
          <a href={routePaths.works} onClick={(event) => { event.preventDefault(); setActiveCategory(categories[0].id); navigateTo("works"); }} aria-label="\u4f5c\u54c1">
            <img className="nav-svg-label nav-svg-works" src="/assets/nav-works.svg" alt="\u4f5c\u54c1" />
          </a>
          <a href={routePaths.about} onClick={(event) => { event.preventDefault(); navigateTo("about"); }} aria-label="\u5173\u4e8e">
            <img className="nav-svg-label nav-svg-about" src="/assets/nav-about.svg" alt="\u5173\u4e8e" />
          </a>
          <a href={routePaths.contact} onClick={(event) => { event.preventDefault(); navigateTo("contact"); }} aria-label="\u8054\u7cfb">
            <img className="nav-svg-label nav-svg-contact" src="/assets/nav-contact.svg" alt="\u8054\u7cfb" />
          </a>
        </nav>
      </header>

      <main id="top" className={`page-route page-route-${route}`}>
        {route === "dining-project" ? (
          <section className={`dining-detail-page${diningDetailIndex === 0 ? " dining-detail-page-lavilla" : ""}${diningDetailIndex === 1 ? " dining-detail-page-chengdu" : ""}${diningDetailIndex === 2 ? " dining-detail-page-huangpu" : ""}${diningDetailIndex === 3 ? " dining-detail-page-akuan" : ""}${diningDetailIndex === 4 ? " dining-detail-page-ikal" : ""}${diningDetailIndex === 5 ? " dining-detail-page-xiang" : ""}`} aria-label="\u9910\u996e\u9879\u76ee\u8be6\u60c5">
            <button className="dining-detail-back" type="button" aria-label="\u8fd4\u56de\u9910\u996e\u9879\u76ee" onClick={() => { setActiveCategory("dianping-shop"); navigateTo("works"); }}>
              <span aria-hidden="true">←</span>
            </button>
            {diningDetailIndex === 0 ? (
              <article className="lavilla-detail-page" aria-label="La Villa 4 Grill House 页面素材">
                <img src={laVillaDetailArtwork} alt="La Villa 4 Grill House 项目页面" />
              </article>
            ) : diningDetailIndex === 1 ? (
              <article className="chengdu-detail-page" aria-label="成都宴餐饮项目页面素材">
                <h1 className="chengdu-detail-title chengdu-title-five">大众点评五通图</h1>
                <img className="chengdu-five-banner" src={chengduFiveBanner} alt="成都宴大众点评五通图" />

                <h2 className="chengdu-detail-title chengdu-title-entry">大众点评入口图</h2>
                <img className="chengdu-entry-image" src={chengduEntryImage} alt="成都宴大众点评入口图" />

                <h2 className="chengdu-detail-title chengdu-title-set">大众点评套餐图</h2>
                <div className="chengdu-set-row" aria-label="成都宴大众点评套餐图">
                  <img src={chengduLunchLandscape} alt="午市行政套餐" />
                  <img src={chengduPremiumLandscape} alt="尊尚套餐" />
                  <img src={chengduBanquetLandscape} alt="香江川韵宴" />
                  <img src={chengduSetLandscape} alt="成都宴套餐图" />
                </div>

                <h2 className="chengdu-detail-title chengdu-title-signature">招牌菜展示图</h2>
                <div className="chengdu-signature-row" aria-label="成都宴招牌菜展示图">
                  <img src={chengduSignatureBun} alt="3年豆瓣酱肉包子" />
                  <img src={chengduSignatureFlower} alt="8年豆瓣酱爆桂花翅" />
                  <img src={chengduSignaturePork} alt="绝味红烧肉" />
                  <img src={chengduSignatureFish} alt="炝锅桂花鱼" />
                </div>

                <img className="chengdu-line-texture" src={chengduLineTexture} alt="" aria-hidden="true" />
                <h2 className="chengdu-detail-title chengdu-title-menu">套餐详情图</h2>
                <div className="chengdu-menu-row" aria-label="成都宴套餐详情图">
                  <img src={chengduLunchMenu} alt="午市行政套餐详情" />
                  <img src={chengduPremiumMenu} alt="尊尚套餐详情" />
                  <img src={chengduBanquetMenu} alt="香江川韵宴详情" />
                </div>
              </article>
            ) : diningDetailIndex === 2 ? (
              <article className="huangpu-detail-page" aria-label="黄埔华苑餐饮项目页面素材">
                <h1 className="huangpu-detail-title huangpu-title-five">大众点评五通图</h1>
                <img className="huangpu-five-banner" src={huangpuFiveBanner} alt="黄埔华苑大众点评五通图" />
                <img className="huangpu-phone" src={huangpuPhone} alt="黄埔华苑大众点评商户手机页面" />

                <h2 className="huangpu-detail-title huangpu-title-combo">大众点评套餐三联图</h2>
                <img className="huangpu-combo-banner" src={huangpuComboBanner} alt="黄埔华苑大众点评套餐三联图" />
                <h2 className="huangpu-detail-title huangpu-title-entry">大众点评入口图</h2>
                <img className="huangpu-entry-image" src={huangpuEntryImage} alt="黄埔华苑大众点评入口图" />

                <h2 className="huangpu-detail-title huangpu-title-set">大众点评套餐图</h2>
                <div className="huangpu-set-row" aria-label="黄埔华苑大众点评套餐图">
                  <img src={huangpuSetRecommended} alt="老广风味推荐2人餐" />
                  <img src={huangpuSetGathering} alt="欢聚一堂4人餐" />
                  <img src={huangpuSetDimSum} alt="经典点心早茶" />
                  <img src={huangpuSetFamily} alt="地道广府合家欢6人餐" />
                </div>

                <h2 className="huangpu-detail-title huangpu-title-signature">招牌菜展示图</h2>
                <div className="huangpu-signature-row" aria-label="黄埔华苑招牌菜展示图">
                  <img src={huangpuSignatureShrimp} alt="招牌虾饺" />
                  <img src={huangpuSignatureRiceRoll} alt="爽脆鲜虾红米肠" />
                  <img src={huangpuSignatureFish} alt="豉汁蒸水库鱼头" />
                </div>

                <img className="huangpu-line-texture" src={huangpuLineTexture} alt="" aria-hidden="true" />
                <h2 className="huangpu-detail-title huangpu-title-poster">海报物料</h2>
                <div className="huangpu-poster-hero-row" aria-label="黄埔华苑海报物料">
                  <img className="huangpu-poster-checkin" src={huangpuPosterCheckin} alt="收藏打卡点赞海报" />
                  <img className="huangpu-poster-review" src={huangpuPosterReview} alt="邀请评价海报" />
                  <img className="huangpu-poster-reunion" src={huangpuPosterReunion} alt="黄埔华苑团圆家宴海报" />
                </div>
                <div className="huangpu-poster-season-row" aria-label="黄埔华苑节日海报">
                  <img src={huangpuPosterPeachGum} alt="妇女节桃胶海报" />
                  <img src={huangpuPoster520} alt="520KT海报" />
                  <img src={huangpuPosterSpring} alt="4月踏春季亲子家庭海报" />
                  <img src={huangpuPosterMother} alt="母亲节海报" />
                </div>
              </article>
            ) : diningDetailIndex === 3 ? (
              <article className="akuan-detail-page">
                <section className="akuan-hero-layout" aria-label="阿宽橡果大众点评页面素材">
                  <div className="akuan-hero-banners">
                    <div className="akuan-wide-block">
                      <h1>大众点评五通图</h1>
                      <img src={akuanFiveBanner} alt="大众点评五通图" />
                    </div>
                    <div className="akuan-wide-block">
                      <h2>大众点评套餐二连图</h2>
                      <img src={akuanComboBanner} alt="大众点评套餐二连图" />
                    </div>
                  </div>
                  <img className="akuan-phone" src={akuanPhone} alt="大众点评商户手机页面" />
                </section>

                <section className="akuan-line-section" aria-label="阿宽橡果餐饮项目画板素材">
                  <img className="akuan-line-texture" src={akuanLineTexture} alt="" aria-hidden="true" />
                  <h2 className="akuan-line-title">异型卡</h2>
                  <div className="akuan-food-grid">
                    <StickerPeel className="akuan-food-card akuan-food-egg" imageSrc={akuanEggPlate} />
                    <StickerPeel className="akuan-food-card akuan-food-bucket" imageSrc={akuanMeatBucket} />
                    <StickerPeel className="akuan-food-card akuan-food-platter" imageSrc={akuanPlatter} />
                    <StickerPeel className="akuan-food-card akuan-food-steak" imageSrc={akuanSteak} />
                    <StickerPeel className="akuan-food-card akuan-food-cucumber" imageSrc={akuanCucumber} />
                    <StickerPeel className="akuan-food-card akuan-food-story" imageSrc={akuanStory} />
                    <StickerPeel className="akuan-food-card akuan-food-top-four" imageSrc={akuanTopFour} />
                  </div>
                </section>

                <section className="akuan-poster-section" aria-label="阿宽橡果海报素材">
                  <h2>海报</h2>
                  <div className="akuan-poster-grid">
                    <img src={akuanPoster} alt="阿宽橡果海报" />
                    <img src={akuanCheckinPoster} alt="阿宽橡果收藏打卡海报" />
                  </div>
                </section>
              </article>
            ) : diningDetailIndex === 4 ? (
              <article className="ikal-detail-page" aria-label="\u5927\u4f17\u70b9\u8bc4 ikal·Tequila\u58a8\u897f\u54e5\u7279\u8272\u9910\u5385\u9875\u9762\u7d20\u6750">
                <h1 className="ikal-detail-title ikal-title-five">{"\u5927\u4f17\u70b9\u8bc4\u4e94\u901a\u56fe"}</h1>
                <img className="ikal-five-banner" src={ikalFiveBanner} alt="ikal\u5927\u4f17\u70b9\u8bc4\u4e94\u901a\u56fe" />
                <img className="ikal-second-banner" src={ikalSecondBanner} alt="ikal\u5927\u4f17\u70b9\u8bc4\u4e94\u901a\u56fe" />

                <h2 className="ikal-detail-title ikal-title-combo">{"\u5927\u4f17\u70b9\u8bc4\u5957\u9910\u4e8c\u8054\u56fe"}</h2>
                <img className="ikal-combo-banner" src={ikalComboBanner} alt="ikal\u5927\u4f17\u70b9\u8bc4\u5957\u9910\u4e8c\u8054\u56fe" />
                <h2 className="ikal-detail-title ikal-title-entry">{"\u5927\u4f17\u70b9\u8bc4\u5165\u53e3\u56fe"}</h2>
                <img className="ikal-entry-red" src={ikalEntryGreen} alt="ikal\u5927\u4f17\u70b9\u8bc4\u5165\u56fe" />
                <img className="ikal-entry-green" src={ikalEntryRed} alt="ikal\u5927\u4f17\u70b9\u8bc4\u5165\u56fe" />

                <h2 className="ikal-detail-title ikal-title-set">{"\u5927\u4f17\u70b9\u8bc4\u5957\u9910\u56fe"}</h2>
                <div className="ikal-set-row" aria-label="ikal\u5927\u4f17\u70b9\u8bc4\u5957\u9910\u56fe">
                  <img src={ikalSetBeer} alt="\u5564\u9152\u5957\u9910" />
                  <img src={ikalSetCocktail} alt="\u9e21\u5c3e\u9152\u5957\u9910" />
                  <img src={ikalSetCocktailEight} alt="\u9e21\u5c3e\u91528\u9009\u5957\u9910" />
                </div>

                <img className="ikal-line-texture" src={ikalLineTexture} alt="" aria-hidden="true" />
                <h2 className="ikal-detail-title ikal-title-poster">{"\u6d77\u62a5\u7269\u6599"}</h2>
                <div className="ikal-poster-row" aria-label="ikal\u6d77\u62a5\u7269\u6599">
                  <img className="ikal-poster-new" src={ikalPosterNew} alt="ikal\u65b0\u54c1\u4e0a\u67b6\u6d77\u62a5" />
                  <img className="ikal-poster-welcome" src={ikalPosterWelcome} alt="ikal\u6536\u85cf\u6253\u5361\u6d77\u62a5" />
                  <img className="ikal-poster-ladies" src={ikalPosterLadies} alt="ikal\u5973\u58eb\u4e4b\u591c\u6d77\u62a5" />
                  <img className="ikal-poster-invitation" src={ikalPosterInvitation} alt="ikal\u9080\u8bf7\u6d77\u62a5" />
                </div>
              </article>
            ) : diningDetailIndex === 5 ? (
              <article className="xiang-detail-page" aria-label="\u9999·\u98e8·\u76f4\u706b\u6599\u7406\u9910\u996e\u9879\u76ee\u9875\u9762\u7d20\u6750">
                <h1 className="xiang-detail-title xiang-title-five">{"\u5927\u4f17\u70b9\u8bc4\u4e94\u901a\u56fe"}</h1>
                <img className="xiang-five-banner" src={xiangFiveBanner} alt="\u9999·\u98e8·\u76f4\u706b\u6599\u7406\u5927\u4f17\u70b9\u8bc4\u4e94\u901a\u56fe" />
                <img className="xiang-phone" src={xiangPhone} alt="\u9999·\u98e8·\u76f4\u706b\u6599\u7406\u5927\u4f17\u70b9\u8bc4\u5546\u6237\u624b\u673a\u9875\u9762" />

                <h2 className="xiang-detail-title xiang-title-combo">{"\u5927\u4f17\u70b9\u8bc4\u5957\u9910\u4e8c\u8054\u56fe"}</h2>
                <img className="xiang-combo-banner" src={xiangComboBanner} alt="\u9999·\u98e8·\u76f4\u706b\u6599\u7406\u5927\u4f17\u70b9\u8bc4\u5957\u9910\u4e8c\u8054\u56fe" />
                <h2 className="xiang-detail-title xiang-title-entry">{"\u5927\u4f17\u70b9\u8bc4\u5165\u53e3\u56fe"}</h2>
                <img className="xiang-entry-image" src={xiangEntryImage} alt="\u9999·\u98e8·\u76f4\u706b\u6599\u7406\u5927\u4f17\u70b9\u8bc4\u5165\u53e3\u56fe" />

                <h2 className="xiang-detail-title xiang-title-set">{"\u5927\u4f17\u70b9\u8bc4\u5957\u9910\u56fe"}</h2>
                <div className="xiang-set-row" aria-label="\u9999·\u98e8·\u76f4\u706b\u6599\u7406\u5927\u4f17\u70b9\u8bc4\u5957\u9910\u56fe">
                  <img src={xiangSet520} alt="520\u9650\u5b9a\u5957\u9910" />
                  <img src={xiangSetFour} alt="\u56db\u4eba\u6b22\u805a\u5206\u4eab\u5957\u9910" />
                  <img src={xiangSetGather} alt="\u56db\u4eba\u6b22\u805a\u5957\u9910" />
                  <img src={xiangSetShisha} alt="SHISHA\u5fae\u9189\u7279\u9009\u5957\u9910" />
                </div>

                <h2 className="xiang-detail-title xiang-title-signature">{"\u62db\u724c\u83dc\u5c55\u793a\u56fe"}</h2>
                <div className="xiang-signature-row" aria-label="\u9999·\u98e8·\u76f4\u706b\u6599\u7406\u62db\u724c\u83dc\u5c55\u793a\u56fe">
                  <img src={xiangSignature7} alt="\u9999·\u98e8·\u76f4\u706b\u6599\u7406\u62db\u724c\u83dc" />
                  <img src={xiangSignature3} alt="\u9999·\u98e8·\u76f4\u706b\u6599\u7406\u62db\u724c\u83dc" />
                  <img src={xiangSignature1} alt="\u9999·\u98e8·\u76f4\u706b\u6599\u7406\u62db\u724c\u83dc" />
                </div>

                <img className="xiang-line-texture" src={xiangLineTexture} alt="" aria-hidden="true" />
                <h2 className="xiang-detail-title xiang-title-poster">{"\u6d77\u62a5\u7269\u6599"}</h2>
                <div className="xiang-poster-row" aria-label="\u9999·\u98e8·\u76f4\u706b\u6599\u7406\u6d77\u62a5\u7269\u6599">
                  <img className="xiang-poster-520" src={xiangPoster520} alt="520\u9650\u5b9a\u7f24\u5473\u5957\u9910\u6d77\u62a5" />
                  <img className="xiang-poster-pair" src={xiangPosterPair} alt="\u4eba\u6c14\u53cc\u4eba\u7504\u9009\u5171\u98e8\u5957\u9910\u6d77\u62a5" />
                  <img className="xiang-poster-chef" src={xiangPosterChef} alt="\u9999·\u98e8·\u76f4\u706b\u6599\u7406\u4e3b\u53a8\u4ecb\u7ecd" />
                </div>
              </article>
            ) : null}
            <button
              className="dining-detail-bottom-back"
              type="button"
              aria-label="\u8fd4\u56de\u9910\u996e\u9879\u76ee"
              onClick={() => { setActiveCategory("dianping-shop"); navigateTo("works"); }}
            >
              <img src={rainRipplesIcon} alt="" aria-hidden="true" />
            </button>
          </section>
        ) : null}

        {route === "home" ? (
          <InteractivePortfolioHero />
        ) : null}

          {route === "about" ? (
            <main className="about-profile-page" aria-label="About">
              <header className="about-profile-hero">
                <img className="about-text-image" src="/assets/about-text.png?v=20260724161627" alt="About Me" />
              </header>

              <div className="about-profile-grid">
                <section className="about-profile-identity" aria-labelledby="about-profile-name">
                  <img className="about-photo-image" src="/assets/about-photo.png" alt="下雨的头像" />
                  <h1 id="about-profile-name">陈雨含</h1>
                  <p className="about-profile-name-en">CHEN YU HAN</p>
                  <p className="about-profile-date">1998/10/20</p>
                </section>

                <div className="about-profile-main">
                  <section className="about-profile-contact" aria-labelledby="about-contact-title">
                    <h2 id="about-contact-title"><span className="about-profile-title-cn">个人简介</span> <span>PROFILE</span></h2>
                    <p className="about-profile-summary">拥有5年新媒体视觉设计经验，熟悉微信公众号长图文、小红书、大众点评及活动海报设计，能够独立完成项目全流程设计。熟练使用Photoshop、Illustrator，并具备After Effects基础动效制作能力。通过自主学习完成跨专业转型，具备较强的学习能力、审美能力和执行力，能够高效推进项目落地并保证设计品质。</p>
                  </section>

                  <section className="about-profile-experience" aria-labelledby="about-experience-title">
                    <h2 id="about-experience-title"><span className="about-profile-title-cn about-experience-title-cn">工作经历</span> <span>EXPERIENCE</span></h2>
                    <div className="about-experience-list">
                      <article className="about-experience-entry">
                        <header className="about-experience-entry-head">
                          <strong>2024.11-2026.06</strong>
                          <b>发行嘉文化发展（广州）有限公司</b>
                          <em>新媒体平面设计师</em>
                        </header>
                        <ol className="about-experience-entry-list">
                          <li>负责商业地产客户的全平台视觉设计，服务项目包括【广州荔湾领展广场、骏壹万邦广场、万菱汇、中华广场】等，通过服务号长图文、小红书及大众点评设计，实现多平台视觉统一，并运用动效设计提升用户互动与品牌识别度；</li>
                          <li>负责餐饮品牌在大众点评的整体视觉设计，及配合客户完成活动海报、餐饮宣传物料等平面设计，确保品牌视觉在多渠道保持一致，提升线上门店点击率与转化效果。项目涵盖【ikal.Tequila墨西哥餐厅、La Villa 4 Grill House、阿宽橡果、成都宴、黄埔华苑、xiang·飨·直火料理餐厅】等品牌；</li>
                          <li>独立完成陶陶居母亲节项目的长图文设计，结合节日氛围与品牌调性，打造具有高传播性的视觉内容。</li>
                        </ol>
                      </article>
                      <article className="about-experience-entry">
                        <header className="about-experience-entry-head">
                          <strong>2023.05-2024.05</strong>
                          <b>广州简美网络科技有限公司</b>
                          <em>新媒体平面设计师</em>
                        </header>
                        <ol className="about-experience-entry-list">
                          <li>负责【万家乐服务】服务号的长图设计、GIF动效及SVG交互动画设计，通过优化视觉动线与动效引导，提升用户阅读体验与互动效果；</li>
                          <li>为【悦秀会、流花中心、城壹汇、三亚亚特兰蒂斯、屈臣氏】等品牌提供长图文设计，满足多行业品牌的视觉传播需求；</li>
                          <li>协助完成品牌项目的主视觉（KV）延展工作，确保视觉元素在不同物料中统一、规范应用。</li>
                        </ol>
                      </article>
                      <article className="about-experience-entry">
                        <header className="about-experience-entry-head">
                          <strong>2022.06-2023.03</strong>
                          <b>广州友讯网络科技有限公司</b>
                          <em>长图文设计/内容运营专员</em>
                        </header>
                        <ol className="about-experience-entry-list">
                          <li>独立负责搭建微信服务号【鲸安宝APP】的视觉风格、内容方向及内容选题与编辑，保持每月4次推送，平均阅读量200+，累计粉丝量8000+；</li>
                          <li>协同设计师制作营销海报、banner、专栏详情页、服务号内容长页、安全找茬游戏场景图等设计需求；</li>
                          <li>负责鲸安APP站内安全教育相关内容编辑，产生100+优质内容，统筹完成校园安全、露营安全专栏选题调研及内容输出；</li>
                          <li>负责平台内容资源整合、优化，从用户需求出发提升内容质量。</li>
                        </ol>
                      </article>
                      <article className="about-experience-entry">
                        <header className="about-experience-entry-head">
                          <strong>2020.06-2022.06</strong>
                          <b>广东来啊教育科技有限公司</b>
                          <em>新媒体平面设计师/内容运营</em>
                        </header>
                        <ol className="about-experience-entry-list">
                          <li>独立搭建公司微信公众号完整视觉体系（长图文设计、长图海报、小红书配图、网页视觉），在零投流情况下通过视觉+内容驱动累积粉丝5000+；</li>
                          <li>独立完成宣传板块从策划—文案—美工—执行全流程，提升品牌在高校圈的视觉识别度；</li>
                          <li>负责印刷物料设计：公司画册、书籍封面、广告展板、易拉宝、传单折页、名片等，确保线上线下视觉统一；</li>
                          <li>配合营销团队完成课程广告视觉、活动海报、朋友圈宣传图等设计。</li>
                        </ol>
                      </article>
                    </div>
                  </section>
                </div>

                <aside className="about-profile-tools" aria-labelledby="about-tools-title">
                  <h2 id="about-tools-title"><span className="about-profile-title-cn about-tools-title-cn">工具</span> <span>TOOLS</span></h2>
                  <div className="about-tools-list">
                    <div className="about-tool"><img className="about-tool-icon" src="/assets/about-tools-photoshop.png" alt="" aria-hidden="true" /><span>Photoshop</span></div>
                    <div className="about-tool"><img className="about-tool-icon" src="/assets/about-tools-illustrator.png" alt="" aria-hidden="true" /><span>Illustrator</span></div>
                    <div className="about-tool"><img className="about-tool-icon" src="/assets/about-tools-after-effects.png" alt="" aria-hidden="true" /><span>After Effects</span></div>
                    <div className="about-tool"><img className="about-tool-icon" src="/assets/about-tools-premiere-pro.png" alt="" aria-hidden="true" /><span>Premiere Pro</span></div>
                    <div className="about-tool"><img className="about-tool-icon" src="/assets/about-tools-codex.png" alt="" aria-hidden="true" /><span>Codex</span></div>
                  </div>
                </aside>

              </div>
              <div className="about-back-top-wrap">
                <button
                  className="about-back-top"
                  type="button"
                  aria-label="返回顶部"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                >
                  <img src="/assets/cat-transparent.png" alt="" aria-hidden="true" />
                </button>
              </div>
            </main>
          ) : null}

        {false && route === "about" ? (
          <section className="about-redraw" id="about" aria-labelledby="about-redraw-title">
            <div className="about-redraw-header">
              <div className="about-redraw-title-block">
                <p className="about-redraw-kicker">About</p>
                <h1 id="about-redraw-title">About Me</h1>
              </div>
              <div className="about-redraw-meta" aria-label="个人信息">
                <div className="about-redraw-meta-name">
                  <strong>下雨</strong>
                  <span>Yu</span>
                </div>
                <div className="about-redraw-meta-item">
                  <strong>新媒体平面设计师</strong>
                  <span>New media graphic designer</span>
                </div>
                <div className="about-redraw-meta-item">
                  <strong>清晰 · 有节奏 · 能落地</strong>
                  <span>公众号 / 笔记 / 餐饮视觉</span>
                </div>
              </div>
            </div>

            <div className="about-redraw-clothesline" aria-hidden="true">
              <span className="about-redraw-line about-redraw-line-left" />
              <span className="about-redraw-line about-redraw-line-right" />
              <span className="about-redraw-clip about-redraw-clip-left" />
              <span className="about-redraw-clip about-redraw-clip-right" />
              <span className="about-redraw-doodle about-redraw-doodle-left">✦</span>
              <span className="about-redraw-doodle about-redraw-doodle-right">✦</span>
            </div>

            <div className="about-redraw-content">
              <div className="about-redraw-advantages">
                <div className="about-redraw-section-heading">
                  <h2>核心优势</h2>
                  <span>Core advantage</span>
                </div>
                <p className="about-redraw-intro">
                  我是一名新媒体平面设计师，偏好清晰、有节奏、能落地的视觉表达。
                  服务内容覆盖公众号长图文、笔记图文、大众点评商家视觉与餐饮门店物料。
                </p>
                <ul className="about-redraw-list">
                  <li><span>✦</span><strong>信息梳理</strong><em>把复杂内容整理成易读、有重点的视觉结构。</em></li>
                  <li><span>✦</span><strong>视觉统一</strong><em>从标题、图片到细节，建立稳定的品牌气质。</em></li>
                  <li><span>✦</span><strong>内容落地</strong><em>关注实际发布、传播与线下使用中的观看体验。</em></li>
                  <li><span>✦</span><strong>持续协作</strong><em>保持沟通节奏，让每一次修改都更接近目标。</em></li>
                </ul>
              </div>

              <figure className="about-redraw-polaroid">
                <span className="about-redraw-polaroid-hook" aria-hidden="true" />
                <span className="about-redraw-polaroid-star about-redraw-polaroid-star-one" aria-hidden="true">✦</span>
                <div className="about-redraw-photo">
              <img src="/assets/about-avatar.png" alt="下雨的头像" />
                </div>
                <figcaption>
                  <strong>下雨</strong>
                  <span>visual notes / 视觉记录</span>
                </figcaption>
                <span className="about-redraw-polaroid-star about-redraw-polaroid-star-two" aria-hidden="true">✦</span>
              </figure>
            </div>
          </section>
        ) : null}

        {route === "works" ? (
          <>
        <section className="work-section" id="work" aria-labelledby="work-title">
          <div className="work-layout">
            <aside className="work-sidebar">
              <div className="filter-bar" aria-label="\u4f5c\u54c1\u5206\u7c7b\u7b5b\u9009">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    className={`filter-button${category.id === activeCategory ? " is-active" : ""}`}
                    onClick={() => setActiveCategory(category.id)}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
              <div className="page-illustration" aria-label="\u9875\u9762\u63d2\u753b">
                <img src={pageIllustration} alt="\u9875\u9762\u63d2\u753b" />
              </div>
            </aside>

            <div className="work-content">
              {activeCategory === "wechat-longform" ? (
                <div className={getProjectGridClass(activeCategory)}>
                  {wechatMasonryColumns.map((column, columnIndex) => (
                    <div key={`wechat-column-${columnIndex}`} className="wechat-masonry-column">
                      {column.map((project, rowIndex) => (
                        <button
                          key={project.id}
                          type="button"
                          className={getProjectCardClass(activeCategory, project.cardVariant)}
                          style={{ "--masonry-index": columnIndex * 7 + rowIndex }}
                          onClick={() => openProject(project)}
                        >
                           <span className={project.coverClass}>
                             <img src={project.coverImage} alt={project.title} loading="lazy" />
                             <span className="project-cover-overlay" aria-hidden="true">
                               <span className="project-cover-overlay-title">
                                 {project.tagLabel || "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a"}
                               </span>
                             </span>
                           </span>
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              ) : activeCategory === "company-web" ? (
                <FlipBook />
              ) : activeCategory === "dianping-shop" ? (
                <div className="dianping-board-wrap" aria-label="\u5927\u4f17\u70b9\u8bc4\u5546\u6237\u901a\u4f5c\u54c1\u753b\u677f">
                  <div className="dianping-frame-grid">
                    {dianpingFrameOrder.map((sourceIndex, index) => (
                      <div
                        key={`dianping-frame-${sourceIndex + 1}`}
                        className="dianping-image-frame is-clickable"
                        style={{ "--dianping-index": index }}
                        role="link"
                        tabIndex={0}
                        onClick={() => openDiningProject(sourceIndex)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") openDiningProject(sourceIndex);
                        }}
                      >
                        <TiltedCard
                          imageSrc={dianpingFrameImages[sourceIndex]}
                          altText={`\u9910\u996e\u9879\u76ee\u56fe\u7247 ${sourceIndex + 1}`}
                          captionText={dianpingFrameTags[sourceIndex]}
                          containerHeight="100%"
                          containerWidth="100%"
                          imageHeight="100%"
                          imageWidth="100%"
                          rotateAmplitude={10}
                          scaleOnHover={1.06}
                          showMobileWarning={false}
                          showTooltip={false}
                          displayOverlayContent={true}
                          overlayContent={<span className="dianping-image-tag">{dianpingFrameTags[sourceIndex]}</span>}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ) : activeCategory !== "all" ? (
                <div className={getProjectGridClass(activeCategory)}>
                  {categoryMasonryColumns.map((column, columnIndex) => (
                    <div key={`category-column-${columnIndex}`} className="wechat-masonry-column">
                      {column.map((project, rowIndex) => (
                        <button key={project.id} type="button" className="project-card is-category-masonry-card" style={{ "--masonry-index": columnIndex * 7 + rowIndex }} onClick={() => openProject(project)}>
                           <span className={project.coverClass}>
                             <img src={project.coverImage} alt={project.title} loading="lazy" />
                             <span className="project-cover-overlay" aria-hidden="true">
                               <span className="project-cover-overlay-title">{project.tagLabel || "\u8354\u6e7e\u9886\u5c55\u5e7f\u573a"}</span>
                             </span>
                           </span>
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              ) : (
                <div className={getProjectGridClass(activeCategory)}>
                  {visibleProjects.map((project, index) => (
                    <button
                      key={project.id}
                      type="button"
                      className={getProjectCardClass(activeCategory)}
                      onClick={() => openProject(project)}
                    >
                       <span className={getProjectCoverClass(activeCategory, index)}>
                         <img src={project.coverImage} alt={project.title} loading="lazy" />
                         <span className="project-cover-overlay" aria-hidden="true">
                           <span className="project-cover-overlay-title">{project.title}</span>
                           <span className="project-cover-overlay-subtitle">{project.clientType}</span>
                         </span>
                       </span>
                    </button>
                  ))}
                </div>
              )}
              <div className="works-back-top-wrap">
                <button
                  className="about-back-top"
                  type="button"
                  aria-label="返回顶部"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                >
                  <img src="/assets/cat-transparent.png" alt="" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>

          </>
        ) : null}

        {route === "contact" ? (
          <section className="contact-email-section" aria-label="联系邮箱">
            <img className="contact-mailbox-icon" src="/assets/mailbox-transparent.png" alt="" aria-hidden="true" />
            <a className="contact-email" href="mailto:1009224103@qq.com">
              1009224103@qq.com
            </a>
            <div className="contact-chat-signature" aria-label="XIAYU-2023">
              <img className="contact-chat-icon" src="/assets/chat-bubbles-transparent.png" alt="" aria-hidden="true" />
              <span>XIAYU-2023</span>
            </div>
          </section>
        ) : null}
      </main>

      {selectedProject ? (
        <div className="modal is-open" aria-hidden="false">
          <div className="modal-backdrop" onClick={closeProject}></div>
          <article
            className={`modal-panel${selectedProject.category === "redbook-graphic" ? " modal-panel-redbook" : ""}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modalTitle"
          >
            <button className="icon-button modal-close" type="button" aria-label="\u5173\u95ed\u9879\u76ee" onClick={closeProject}>
              <span aria-hidden="true">×</span>
            </button>
            <div className="modal-header">
              <div>
                <p className="modal-category">{categoryMap[selectedProject.category]}</p>
                <h2 id="modalTitle">{selectedProject.title}</h2>
              </div>
              <p className="modal-client">\u5ba2\u6237\u7c7b\u578b\uff1a{selectedProject.clientType}</p>
            </div>
            {selectedProject.externalUrl ? (
              <a
                className="modal-original-link modal-original-link-floating"
                href={selectedProject.externalUrl}
                target="_blank"
                rel="noreferrer"
              >
                \u67e5\u770b\u539f\u6587
              </a>
            ) : null}
            {selectedProject.articleImages?.length ? (
              <div className="article-reader">
                {selectedProject.articleImages.map((src, index) => (
                  <button
                    key={`${selectedProject.id}-article-${index}`}
                    type="button"
                    className="article-image-button"
                    onClick={() =>
                      setLightbox({
                        src,
                        alt: `${selectedProject.title} \u6587\u7ae0\u5185\u5bb9 ${index + 1}`,
                      })
                    }
                  >
                    <img src={src} alt={`${selectedProject.title} \u6587\u7ae0\u5185\u5bb9 ${index + 1}`} loading="lazy" />
                  </button>
                ))}
              </div>
            ) : selectedProject.category === "redbook-graphic" ? (
              <div className="redbook-carousel" aria-label="\u5c0f\u7ea2\u4e66\u56fe\u6587\u4f5c\u54c1\u9884\u89c8">
                <button className="redbook-carousel-arrow redbook-carousel-arrow-prev" type="button" aria-label="\u4e0a\u4e00\u5f20" onClick={() => changeRedbookSlide(-1)}>‹</button>
                <div
                  className="redbook-carousel-viewport"
                  onPointerDown={(event) => {
                    event.currentTarget.setPointerCapture(event.pointerId);
                    setRedbookDragStartX(event.clientX);
                  }}
                  onPointerUp={(event) => finishRedbookDrag(event.clientX)}
                  onPointerCancel={() => setRedbookDragStartX(null)}
                >
                  <div className="redbook-carousel-track" style={{ transform: `translate3d(-${redbookSlideIndex * 100}%, 0, 0)` }}>
                    {selectedProject.images.map((src, index) => (
                      <button
                        key={`${selectedProject.id}-carousel-${index}`}
                        type="button"
                        className="redbook-carousel-slide"
                        onClick={() => setLightbox({ src, alt: `${selectedProject.title} \u4f5c\u54c1\u56fe ${index + 1}` })}
                      >
                        <img src={src} alt={`${selectedProject.title} \u4f5c\u54c1\u56fe ${index + 1}`} loading="lazy" />
                      </button>
                    ))}
                  </div>
                </div>
                <button className="redbook-carousel-arrow redbook-carousel-arrow-next" type="button" aria-label="\u4e0b\u4e00\u5f20" onClick={() => changeRedbookSlide(1)}>›</button>
                <div className="redbook-carousel-dots" aria-label="\u56fe\u7247\u4f4d\u7f6e">
                  {selectedProject.images.map((_, index) => (
                    <button
                      key={`${selectedProject.id}-dot-${index}`}
                      type="button"
                      className={`redbook-carousel-dot${index === redbookSlideIndex ? " is-active" : ""}`}
                      aria-label={`\u7b2c ${index + 1} \u5f20`}
                      onClick={() => setRedbookSlideIndex(index)}
                    />
                  ))}
                </div>
              </div>
            ) : selectedProject.category === "redbook-graphic" && false ? (
              <div className="modal-stack-demo">
                <div className="modal-stack-frame">
                  <Stack
                    randomRotation={true}
                    sensitivity={160}
                    sendToBackOnClick={true}
                    autoplay={true}
                    autoplayDelay={2200}
                    pauseOnHover={true}
                    mobileClickOnly={true}
                    cards={selectedProject.images.map((src, index) => (
                      <img key={`${selectedProject.id}-stack-${index}`} src={src} alt={`${selectedProject.title} 作品图 ${index + 1}`} />
                    ))}
                  />
                </div>
              </div>
            ) : (
              <div className="modal-gallery">
                {selectedProject.images.map((src, index) => (
                  <button
                    key={`${selectedProject.id}-${index}`}
                    type="button"
                    className="modal-image-button"
                    onClick={() =>
                      setLightbox({
                        src,
                        alt: `${selectedProject.title} \u4f5c\u54c1\u56fe ${index + 1}`,
                      })
                    }
                  >
                    <img src={src} alt={`${selectedProject.title} \u4f5c\u54c1\u56fe ${index + 1}`} loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </article>
        </div>
      ) : null}

      {lightbox ? (
        <div className="lightbox is-open" aria-hidden="false">
          <button className="icon-button lightbox-close" type="button" aria-label="\u5173\u95ed\u5927\u56fe" onClick={() => setLightbox(null)}>
            <span aria-hidden="true">×</span>
          </button>
          <img src={lightbox.src} alt={lightbox.alt} />
        </div>
      ) : null}
    </>
  );
}

export default App;
