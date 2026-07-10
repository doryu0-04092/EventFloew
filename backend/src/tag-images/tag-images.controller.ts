import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { TagImagesService } from './tag-images.service';
import { PresignTagImageDto } from './dto/presign-tag-image.dto';
import { UpdateTagImageDto } from './dto/update-tag-image.dto';

@Controller('tag-images')
export class TagImagesController {
  constructor(private readonly tagImagesService: TagImagesService) {}

  @Get()
  findAll() {
    return this.tagImagesService.findAll();
  }

  @Post(':category/:value/presign')
  presign(
    @Param('category') category: string,
    @Param('value') value: string,
    @Body() dto: PresignTagImageDto,
  ) {
    return this.tagImagesService.createUploadUrl(category, value, dto.contentType);
  }

  @Put(':category/:value')
  update(
    @Param('category') category: string,
    @Param('value') value: string,
    @Body() dto: UpdateTagImageDto,
  ) {
    return this.tagImagesService.update(category, value, dto.s3Key);
  }
}
