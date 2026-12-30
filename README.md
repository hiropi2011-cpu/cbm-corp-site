# CBM株式会社 コーポレートサイト

CBM株式会社（https://www.cbm-corp.net/ ）の公式コーポレートサイトです。

## コンセプト

**AIと知財で、次の一手を。**

特注の業務アプリの開発・提供と、自社の特許のライセンスを2本の柱にしたサイト構成としています。

## 構成

```
index.html          トップページ（ヒーロー／事業／アプリ／特許・技術／ニュース／会社概要／お問い合わせ）
privacy.html        プライバシーポリシー
lp/                 特注アプリ専用のページ（単独のCSS・JS。?for=会社名 で相手の名前入りになる）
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
