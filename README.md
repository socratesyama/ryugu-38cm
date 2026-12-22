```

## リポジトリの構成（主なもの）

| フォルダ | 内容 |
|---|---|
| `assignment/` | 課題プログラムと、生成された探索レポート（HTML） |
| `site/` | サイト本体（Vite + TypeScript + three.js） |
| `tools/precompute/` | 事前計算パイプライン（Python）と探索ツール |
| `scripts/` | Cloudflare Pages 向けのビルド・アセット同期 |
| `06_timeline_text/` | 年表（timeline.json）。探索の入力 |
| `02_onc_images/` | ONC 画像（ギャラリー・幾何情報） |
| `01_shape_models/`・`10_pointclouds/`・`11_spacecraft_model/` | 形状モデル、点群、探査機の3Dモデル |
| `12_site_data/` | サイト用データ（地点、出来事、出典など） |
| `09_manifests/` | データの収集記録、変換ツール、サイズ確認ツール |
| `03_spice/`・`04_science_data/`・`05_mascot/`・`07_glossary_faq/`・`08_references/` | SPICE カーネル、科学データ、MASCOT データ、用語集、出典 |

## データのバージョン（引用時に記録すること）

- 形状モデル: SPC v20200323（最終版）・SfM v20180804/v20200815
- ONC 画像: v03c（較正済み L2C）
- SPICE: hyb2_spice_v001
- 地図プロダクト: v06
- 収集日: 2026-11-03 ／ 取得元: data.darts.isas.jaxa.jp、www.hayabusa2.jaxa.jp、planetarium.jp、curation.isas.jaxa.jp

## ライセンス

- DARTS 科学データ: ISAS データポリシー（CC BY 4.0、出典明記）
- JAXA 公式画像: 「©JAXA」表記。商用利用は要許諾
- 詳細: `08_references/credits_and_licenses.md`
