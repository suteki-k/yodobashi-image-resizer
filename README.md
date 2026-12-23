# Yodobashi Image Resizer
ヨドバシカメラの商品一覧画像を拡大するUserscriptです。

## 機能

- 商品一覧の画像を200x200pxに拡大
- 画像領域の高さを揃えてカードの並びを整列
- CSSの注入のみで動作するため、スクロール中の処理コストがゼロ

## インストール

[Violentmonkey](https://violentmonkey.github.io/) や [Tampermonkey](https://www.tampermonkey.net/) を導入した上で、以下を読み込みます。

```
https://raw.githubusercontent.com/zzznu/yodobashi-image-resizer/main/yodobashi-image-resizer.js
```

## カスタマイズ

スクリプト冒頭の値でサイズを調整できます。

| 定数 | 既定値 | 内容 |
| --- | --- | --- |
| `IMAGE_SIZE` | `200` | 商品画像の最大辺 (px) |
| `CELL_HEIGHT` | `220` | 画像領域の高さ (px) |

## License

[MIT + NO CLAUDE License (MITNC-1.0)](LICENSE) (`LicenseRef-MITNC-1.0`)
