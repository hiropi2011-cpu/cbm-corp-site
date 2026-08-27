# CBM株式会社 コーポレートサイト

CBM株式会社（https://www.cbm-corp.net/ ）の公式コーポレートサイトです。

## コンセプト

**コンサルティングと知財で、次の一手を。**

コンサルティングで企業の成長を支えながら、自社で特許を生み出しライセンスする知財企業として、
特許ライセンス事業を前面に打ち出したサイト構成としています。

## 構成

```
index.html          トップページ（ヒーロー／特許ハイライト／事業／特許・技術／ニュース／会社概要／お問い合わせ）
privacy.html        プライバシーポリシー
services/           事業・サービス詳細（5ページ）
style.css           全体スタイル
legal.css           規約系ページ用スタイル
services/page.css   サービス詳細ページ用スタイル
script.js           ナビゲーション／スクロール演出／ヒーローのパララックス／フォーム送信
assets/logo/        ロゴ・favicon
assets/generated/   図版・アイコン
assets/photos/      写真
```

## 技術メモ

- 静的サイト（ビルド不要）。ローカル確認は任意のHTTPサーバで `index.html` を開く
- フォントは Google Fonts（Inter / Noto Sans JP / Zen Kaku Gothic New）
- お問い合わせフォームは Formspree（`https://formspree.io/f/xzebpvkd`）へ送信。
  スパム対策としてハニーポット（`_gotcha`）を設置
- ヒーローは「全面背景写真 ＋ 2層スクリム ＋ ロゴのナイトを重ねる」構成。スクロールでパララックス

## ブランド

- ディープネイビー `#123A63` ／ ブルー `#1F6FB2`
- シンボルはチェスのナイト（＝「次の一手」）
