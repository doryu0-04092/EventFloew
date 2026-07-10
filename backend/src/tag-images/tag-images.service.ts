import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { PrismaService } from '../prisma/prisma.service';
import { S3Service } from '../s3/s3.service';

@Injectable()
export class TagImagesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly s3: S3Service,
  ) {}

  async findAll() {
    const tagImages = await this.prisma.tagImage.findMany();
    return tagImages.map((tagImage) => ({
      ...tagImage,
      url: this.s3.getPublicUrl(tagImage.s3Key),
    }));
  }

  async createUploadUrl(category: string, value: string, contentType: string) {
    const extension = contentType.split('/')[1] ?? 'jpg';
    const key = `tag-images/${category.toLowerCase()}-${value.toLowerCase()}-${randomUUID()}.${extension}`;
    const uploadUrl = await this.s3.createUploadUrl(key, contentType);
    return { uploadUrl, s3Key: key };
  }

  async update(category: string, value: string, s3Key: string) {
    const existing = await this.prisma.tagImage.findUnique({
      where: { category_value: { category, value } },
    });
    if (!existing) {
      throw new NotFoundException('指定されたタグ画像が見つかりません');
    }
    const updated = await this.prisma.tagImage.update({
      where: { category_value: { category, value } },
      data: { s3Key },
    });
    return { ...updated, url: this.s3.getPublicUrl(updated.s3Key) };
  }
}
