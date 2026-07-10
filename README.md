# EventFlow — イベント予約管理アプリ

個人が主催するイベントと、そのイベントへの参加者予約を一元管理するための個人利用アプリ（個人学習用プロジェクト）。

## 概要

- 自分（管理者）がイベント（タイトル・日時・ステータス・タグ）をカードで管理し、ドラッグ&ドロップで並び替えできるボード
- チェックボックスをONにしたイベントだけを時系列で確認できるタイムライン表示
- カードごとに参加者の予約情報（登録者情報）と自由メモを記録
- イベント案内をメールで送る想定の送信確認画面（実際の送信は未実装）
- 参加者向けの公開画面は無く、管理者のみがログインして使用する

## 技術スタック

| レイヤー | 技術 |
|---|---|
| フロントエンド | Vue 3 + TypeScript（Vite） |
| サーバ状態管理 | TanStack Vue Query |
| バックエンド | Node.js + NestJS（TypeScript） |
| ORM | Prisma |
| データベース | MySQL（本番: AWS RDS for MySQL） |
| 画像ストレージ | AWS S3（タグ別プリセット画像） |
| インフラ（本番デプロイ） | Terraform（AWS: EC2 / RDS / S3） + Docker |

前作の[Trello風タスク管理アプリ](../Trello)から、技術スタックを意図的に全面刷新している。

## ディレクトリ構成

```
.
├── backend/                  バックエンド（NestJS、backend/Dockerfileを含む）
├── frontend/                 フロントエンド（Vue3 + Vite、frontend/Dockerfile・nginx.confを含む）
├── terraform/                AWSインフラ定義（EC2 / RDS / S3）
├── docker-compose.yml        ローカル開発用（db + backend + frontend 全部入り）
├── docker-compose.prod.yml   本番相当環境用（EC2上でfrontend・backendをビルド・起動、DBはRDS）
└── CONTRIBUTING.md           開発ルール（Issue駆動・ブランチ運用・コミット規約）
```

## セットアップ・起動方法

前提: Docker、Node.jsがインストール済みであること。

### ローカル一括起動（推奨）

```bash
docker compose up
```

`db`（MySQL）・`backend`・`frontend` が一括で起動する。初回はDBマイグレーション・シードを実行する。

### 個別にローカルプロセスで起動する場合

```bash
docker compose up db -d      # MySQLのみ起動

cd backend
npm install
npx prisma migrate dev
npx prisma db seed
npm run start:dev            # http://localhost:3000

cd frontend
npm install
npm run dev                  # http://localhost:5173
```

## 動作確認

- http://localhost:5173 — フロントエンド（Vue）
- http://localhost:3000/api/events — REST APIの生のJSONレスポンス（要ログイン）

## デプロイ（AWS）

学習目的で、TerraformによるAWSインフラ構築（EC2 + RDS + S3）+ Dockerでの本番デプロイ構成を用意する予定。ローカルでフロントエンド・バックエンド・DBまでの動作確認を終えてから、環境変数を切り替えてAWSへ移行する。

## 現在のスコープ

開発中。詳細は[CONTRIBUTING.md](./CONTRIBUTING.md)のIssue一覧を参照。

## 開発ルール

Issue駆動開発・ブランチ運用・コミット規約は[CONTRIBUTING.md](./CONTRIBUTING.md)を参照。
