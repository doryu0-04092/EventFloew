terraform {
  required_version = ">= 1.7.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
    random = {
      source  = "hashicorp/random"
      version = "~> 3.6"
    }
  }

  # state はローカルファイルで管理する(学習用ソロプロジェクトのため)。
  # 将来チーム開発やCI導入で state をリモート化する場合はここに S3 backend を追加する。
}
