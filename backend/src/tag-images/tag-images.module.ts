import { Module } from '@nestjs/common';
import { TagImagesService } from './tag-images.service';
import { TagImagesController } from './tag-images.controller';
import { S3Module } from '../s3/s3.module';

@Module({
  imports: [S3Module],
  controllers: [TagImagesController],
  providers: [TagImagesService],
})
export class TagImagesModule {}
