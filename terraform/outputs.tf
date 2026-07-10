output "instance_id" {
  description = "EC2インスタンスID"
  value       = aws_instance.app.id
}

output "instance_public_ip" {
  description = "EC2インスタンスのパブリックIPアドレス"
  value       = aws_instance.app.public_ip
}

output "vpc_id" {
  description = "作成したVPCのID"
  value       = aws_vpc.main.id
}

output "public_subnet_id" {
  description = "作成したパブリックサブネットのID"
  value       = aws_subnet.public.id
}

output "security_group_id" {
  description = "EC2に付与したセキュリティグループID"
  value       = aws_security_group.ec2.id
}

output "ssh_connection_command" {
  description = "SSH接続コマンド例"
  value       = "ssh -i <秘密鍵のパス> ec2-user@${aws_instance.app.public_ip}"
}

output "rds_endpoint" {
  description = "RDSのエンドポイント(ホスト名)。VPC内(EC2経由)からのみ到達可能"
  value       = aws_db_instance.main.address
}

output "rds_port" {
  description = "RDSのポート番号"
  value       = aws_db_instance.main.port
}

output "rds_password" {
  description = "RDSマスターパスワード(自動生成)。terraform output -raw rds_password で取得"
  value       = random_password.db.result
  sensitive   = true
}

output "admin_password" {
  description = "アプリ管理者アカウントのパスワード(自動生成)。terraform output -raw admin_password で取得"
  value       = random_password.admin_password.result
  sensitive   = true
}

output "s3_bucket_name" {
  description = "タグ画像用S3バケット名"
  value       = aws_s3_bucket.tag_images.bucket
}

output "frontend_url" {
  description = "フロントエンドのURL(EC2パブリックIP経由)"
  value       = "http://${aws_instance.app.public_ip}"
}
