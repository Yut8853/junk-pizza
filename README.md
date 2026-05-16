# JUNK PIZZA

茨城を舞台にした、薪窯ピッツァレストランのコンセプトサイトです。
Next.js 16 と React 19 をベースに、Three.js と Framer Motion を使って没入感のあるビジュアル体験を構成しています。

## 概要

このプロジェクトは、1 ページ構成のブランドサイトです。
WebGL による立体的な演出、スクロール連動のアニメーション、構造化データを含む SEO 設定を組み合わせて、店舗の世界観を強く見せることを目的にしています。

## 主な特徴

- Next.js App Router によるシンプルな 1 ページ構成
- Three.js / React Three Fiber / Drei を使ったビジュアル演出
- Framer Motion によるスクロール連動アニメーション
- `app/layout.tsx` による metadata 管理
- `app/robots.ts` と `app/sitemap.ts` による SEO 基本設定
- `app/page.tsx` 内の JSON-LD による構造化データ対応

## 技術スタック

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Three.js
- @react-three/fiber
- @react-three/drei
- @react-three/postprocessing
- Framer Motion

## セットアップ

### 1. 依存関係のインストール

```bash
pnpm install
```

### 2. 開発サーバーの起動

```bash
pnpm dev
```

ブラウザで `http://localhost:3000` を開いて確認します。

## 利用可能なスクリプト

```bash
pnpm dev
pnpm build
pnpm start
```

`pnpm lint` は `package.json` に定義されていますが、現状は ESLint 本体を導入していないためそのままでは実行できません。

## 環境変数

任意で以下を設定できます。

```bash
NEXT_PUBLIC_SITE_URL=https://example.com
```

未設定時は、SEO 用のベース URL として `https://junk-pizza.vercel.app` を使用します。

## ディレクトリ構成

```text
app/
	layout.tsx      # グローバル metadata / viewport 設定
	page.tsx        # メインビジュアルとコンテンツ本体
	robots.ts       # robots.txt 生成
	sitemap.ts      # sitemap.xml 生成
public/images/    # サイト内で使用する画像アセット
```

## SEO 対応

現在、以下の SEO 要素を設定しています。

- title / description / canonical
- Open Graph / Twitter Card
- robots.txt / sitemap.xml
- Restaurant / WebSite の JSON-LD
- 検索エンジン向けの補助テキスト

## ビルド確認

本番ビルドは以下で確認できます。

```bash
pnpm build
```

## 備考

- 現在の実装は `app/layout.tsx` と `app/page.tsx` が中心です。
- 画像アセットは JPG に統一済みです。
- 店舗情報の住所・営業時間・連絡先は一部プレースホルダのため、公開前に実データへ差し替えてください。
