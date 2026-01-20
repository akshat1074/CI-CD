variable "aws_region" {
  description = "AWS Region to deploy to"
  default     = "us-east-1"
}

variable "app_name" {
  description = "Application Name"
  default     = "api-service"
}

variable "environment" {
  description = "Deployment Environment (staging/prod)"
  default     = "prod"
}

variable "instance_type" {
  description = "EC2 Instance Type"
  default     = "t2.micro"
}

variable "key_name" {
  description = "Name of the SSH key pair in AWS"
  type        = string
}
