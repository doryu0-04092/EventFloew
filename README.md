# EventFlow — イベント予約管理アプリ

個人が主催するイベントと、そのイベントへの参加者予約を一元管理するための個人利用アプリ（個人学習用プロジェクト）。
詳細な仕様は[要件定義書](./要件定義書.md)を参照。

## この課題について

前作の[Trello風タスク管理アプリ](../Trello)（Java/Spring Boot + React + PostgreSQL）と同等〜やや高いレベルの学習用個人開発として、技術スタックを意図的に全面刷新して新規開発したのが本アプリ（Node.js/NestJS + Vue 3 + MySQL構成）。題材は「個人が主催するイベントの予約管理」とし、参加者向けの公開画面は持たず、管理者（自分）1人だけが使うツールとして、企画〜設計〜実装〜AWSへのデプロイまでを一通り経験することを目的とした。

## 機能概要

- 自分（管理者）がイベント（タイトル・日時・ステータス・タグ）をカードで管理し、3列グリッド上でドラッグ&ドロップ並び替えできるボード
- チェックボックスをONにしたイベントだけを日付順に確認できる時系列パネル
- カードごとに参加者の登録者情報（氏名・連絡先・人数・ステータス）と自由メモを、コメントポップオーバー（ホバーで読み取り専用プレビュー、クリックでピン留め・編集）上で記録
- イベント案内をメールで送る想定の送信確認画面（登録者の連絡先から送信先を選択可能。実際の送信は未実装）
- タグ（場所・時間・内容）に応じたプリセット画像をS3で管理
- 参加者向けの公開画面は無く、管理者のみがログインして使用する

## 技術スタック

| レイヤー | 技術 |
|---|---|
| フロントエンド | Vue 3 + TypeScript（Vite） |
| サーバ状態管理 | TanStack Vue Query |
| ドラッグ&ドロップ | vuedraggable |
| バックエンド | Node.js + NestJS（TypeScript） |
| ORM | Prisma |
| データベース | MySQL 8.4（本番: AWS RDS for MySQL） |
| 認証 | JWT（管理者1名のみ、公開サインアップなし） |
| 画像ストレージ | AWS S3（タグ別プリセット画像、計9種） |
| インフラ（本番デプロイ） | Terraform（AWS: EC2 / RDS / S3 / IAM） + Docker |

## ディレクトリ構成

```
.
├── backend/                  バックエンド（NestJS、backend/Dockerfileを含む）
├── frontend/                 フロントエンド（Vue3 + Vite、frontend/Dockerfile・nginx.confを含む）
├── terraform/                AWSインフラ定義（EC2 / RDS / S3 / IAM）
├── tag_images/                タグ画像のプリセット素材（S3アップロード用ソース）
├── docs/demo.mp4              動作確認用のデモ動画
├── docker-compose.yml        ローカル開発用（db + backend + frontend 全部入り）
├── docker-compose.prod.yml   本番相当環境用（EC2上でfrontend・backendをビルド・起動、DBはRDS）
├── 要件定義書.md               要件定義書
├── インフラ構成.md             AWS EC2デプロイのインフラ構成解説
└── CONTRIBUTING.md           開発ルール（Issue駆動・ブランチ運用・コミット規約）
```

## セットアップ・起動方法

前提: Docker、Node.jsがインストール済みであること。

### ローカル一括起動（推奨）

```bash
docker compose up
```

`db`（MySQL）・`backend`・`frontend` が一括で起動する。初回はDBマイグレーション・シード（管理者アカウント・タグ画像プリセット）を実行する。管理者アカウントは`docker-compose.yml`の環境変数（`ADMIN_EMAIL`/`ADMIN_PASSWORD`）で指定する。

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

- http://localhost:5173 — フロントエンド（Vue）。`ADMIN_EMAIL`/`ADMIN_PASSWORD`でログイン
- http://localhost:3000/api/events — REST APIの生のJSONレスポンス（要ログイン、`Authorization: Bearer <JWT>`）
- [docs/demo.mp4](./docs/demo.mp4) — 実際にログイン〜カード操作〜登録者情報記録までを一通り操作した動作確認動画

## デプロイ（AWS）

学習目的で、TerraformによるAWSインフラ構築（EC2 + RDS + S3 + IAM）+ Dockerでの本番相当デプロイ構成を用意している。

- インフラ定義: [terraform/](./terraform/)（VPC / EC2 / RDS for MySQL / S3 / IAM。EC2起動時にSSM Parameter Storeから秘匿情報を取得し、`git clone` + `docker compose up` + シードまで自動実行する）
- 本番用ビルド: [backend/Dockerfile](./backend/Dockerfile)・[frontend/Dockerfile](./frontend/Dockerfile)（nginx）・[docker-compose.prod.yml](./docker-compose.prod.yml)
- 構成の詳細解説（各Terraformリソースの役割・セキュリティ設計）: [インフラ構成.md](./インフラ構成.md)

デプロイ手順（`terraform apply`等）も[インフラ構成.md](./インフラ構成.md)を参照。ローカルでフロントエンド・バックエンド・DBまでの動作確認を終えてから、AWSへ移行する運用を前提とする。

`terraform apply`によるAWS実環境（EC2 + RDS + S3）への構築・タグ画像の実アップロード・管理者ログインまでの一連の動作は実際に検証済み。学習用途のため、検証後は課金を止める目的で`terraform destroy`により環境を削除しており、現在は常設していない（再度`terraform apply`すれば同じ構成を再構築できる）。

## 現在のスコープ

要件定義書の機能要件（4章）はフロントエンド・バックエンドとも実装済み。イベントのCRUD、ドラッグ&ドロップ並び替え、ステータス・タグ管理、登録者情報のCRUD（コメントポップオーバー上でのインライン編集）、時系列パネル、メール案内・送信確認（登録者連絡先との連携含む）、タグ画像（S3）、JWT認証、ライト/ダークモードに対応する。

ソフトデリートの復元UI、実際のメール送信機能は今回のスコープ外（詳細は[要件定義書](./要件定義書.md)8章参照）。

## 開発ルール

Issue駆動開発・ブランチ運用・コミット規約は[CONTRIBUTING.md](./CONTRIBUTING.md)を参照。
