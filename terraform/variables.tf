variable "aws_region" {
  description = "デプロイ先のAWSリージョン"
  type        = string
  default     = "ap-northeast-1"
}

variable "aws_profile" {
  description = "利用するAWS CLIプロファイル名"
  type        = string
  default     = "default"
}

variable "environment" {
  description = "環境名(タグ付け用)"
  type        = string
  default     = "dev"
}

variable "project_name" {
  description = "リソース名・タグのプレフィックスとして使う名前"
  type        = string
  default     = "eventflow"
}

variable "vpc_cidr" {
  description = "VPCのCIDRブロック"
  type        = string
  default     = "10.0.0.0/16"
}

variable "public_subnet_cidr" {
  description = "パブリックサブネットのCIDRブロック"
  type        = string
  default     = "10.0.1.0/24"
}

variable "availability_zone" {
  description = "パブリックサブネットを配置するアベイラビリティゾーン"
  type        = string
  default     = "ap-northeast-1a"
}

variable "instance_type" {
  description = "EC2インスタンスタイプ"
  type        = string
  default     = "t3.micro"
}

variable "ssh_public_key_path" {
  description = "aws_key_pairに登録するローカルSSH公開鍵ファイルのパス(例: ~/.ssh/id_rsa.pub)。各自の環境に合わせて必ず指定すること。"
  type        = string
}

variable "ssh_allowed_cidr" {
  description = "SSH(22番ポート)へのアクセスを許可するCIDR。自分のグローバルIP/32を指定すること(例: curl https://checkip.amazonaws.com で確認)。"
  type        = string
}

variable "key_pair_name" {
  description = "AWSに登録するキーペア名"
  type        = string
  default     = "eventflow-key"
}

variable "root_volume_size" {
  description = "EC2ルートボリュームサイズ(GB)。Amazon Linux 2023の最新AMIスナップショットは30GB以上を要求するため30以上を指定する"
  type        = number
  default     = 30
}

variable "enable_http_ingress" {
  description = "80番ポートを0.0.0.0/0に公開するかどうか(フロントエンドのNginx公開用、デフォルトtrue)"
  type        = bool
  default     = true
}

variable "enable_app_port_ingress" {
  description = "3000番ポート(NestJSバックエンド直接)を0.0.0.0/0に公開するかどうか(動作確認用)"
  type        = bool
  default     = false
}

variable "private_subnet_a_cidr" {
  description = "RDS用プライベートサブネット(AZ:a)のCIDRブロック"
  type        = string
  default     = "10.0.11.0/24"
}

variable "private_subnet_c_cidr" {
  description = "RDS用プライベートサブネット(AZ:c)のCIDRブロック"
  type        = string
  default     = "10.0.12.0/24"
}

variable "secondary_availability_zone" {
  description = "2つ目のプライベートサブネットを配置するアベイラビリティゾーン(DBサブネットグループはAZ2つ以上必須)"
  type        = string
  default     = "ap-northeast-1c"
}

variable "db_instance_class" {
  description = "RDSインスタンスクラス"
  type        = string
  default     = "db.t3.micro"
}

variable "db_allocated_storage" {
  description = "RDSの割り当てストレージ(GB)"
  type        = number
  default     = 20
}

variable "db_engine_version" {
  description = "RDS MySQLのエンジンバージョン"
  type        = string
  default     = "8.4"
}

variable "db_name" {
  description = "RDSに作成する初期データベース名(backendのDATABASE_URLと合わせる)"
  type        = string
  default     = "eventflow"
}

variable "db_username" {
  description = "RDSのマスターユーザー名"
  type        = string
  default     = "eventflow"
}

variable "repo_url" {
  description = "EC2起動時にgit cloneするアプリリポジトリのURL(public)"
  type        = string
  default     = "https://github.com/doryu0-04092/EventFloew.git"
}

variable "deploy_branch" {
  description = "EC2起動時にcloneするブランチ名"
  type        = string
  default     = "main"
}

variable "admin_email" {
  description = "アプリの唯一の管理者アカウントのメールアドレス"
  type        = string
}

variable "jwt_expires_in" {
  description = "JWTの有効期限"
  type        = string
  default     = "7d"
}

variable "s3_bucket_prefix" {
  description = "タグ画像用S3バケット名のプレフィックス(実際のバケット名は末尾にランダムサフィックスを付与しグローバルに一意にする)"
  type        = string
  default     = "eventflow-images"
}
