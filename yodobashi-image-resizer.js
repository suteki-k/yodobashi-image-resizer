// ==UserScript==
// @name         Yodobashi Image Resizer (Amazon Style)
// @namespace    https://github.com/zzznu/yodobashi-image-resizer
// @version      2.0.0
// @description  ヨドバシカメラの商品一覧画像をAmazonスタイルのサイズに拡大して見やすくする
// @author       zzznu
// @license      LicenseRef-MITNC-1.0
// @match        https://www.yodobashi.com/*
// @grant        none
// @run-at       document-start
// @noframes
// @homepageURL  https://github.com/zzznu/yodobashi-image-resizer
// @supportURL   https://github.com/zzznu/yodobashi-image-resizer/issues
// @downloadURL  https://raw.githubusercontent.com/zzznu/yodobashi-image-resizer/main/yodobashi-image-resizer.js
// @updateURL    https://raw.githubusercontent.com/zzznu/yodobashi-image-resizer/main/yodobashi-image-resizer.js
// ==/UserScript==

(function () {
  'use strict';

  const IMAGE_SIZE = 200;   // 商品画像の最大辺(px)
  const CELL_HEIGHT = 220;  // 画像領域の高さ(px)

  // 適用内容が静的なCSSのみだったため、スタイルシート1枚の注入に置き換えた。
  // 遅延読み込みされた画像にもブラウザ側で自動的に適用されるため、
  // MutationObserverでの監視と再適用は不要になり実行時コストがゼロになる
  const style = document.createElement('style');
  style.textContent = `
    .pListBlock {
      display: flex !important;
      flex-direction: column !important;
    }

    .pListBlock .pImg,
    .pImg {
      min-height: ${CELL_HEIGHT}px !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      margin-bottom: 10px !important;
    }

    .pImgurl img,
    .pImg img {
      max-width: ${IMAGE_SIZE}px !important;
      max-height: ${IMAGE_SIZE}px !important;
      width: auto !important;
      height: auto !important;
      object-fit: contain !important;
      display: block !important;
      margin: 0 auto !important;
    }

    .pName,
    .pInfo {
      margin-top: 8px !important;
    }
  `;

  // document-start で実行するため head がまだ無い場合がある
  (document.head || document.documentElement).appendChild(style);
})();
