import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags } from '@nestjs/swagger';
import { MediaService } from './media.service';
import { ok } from '../../common/utils/envelope';
import { Public } from '../../common/decorators/public.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Role } from '@wareguruji/shared';

@ApiTags('media')
@Controller()
export class MediaController {
  constructor(private readonly service: MediaService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post('media/presign')
  async presign(
    @Body() body: { contentType: string; size: number; consentConfirmed?: boolean; schoolId?: string },
  ) {
    return ok(await this.service.presign(body));
  }

  @UseGuards(AuthGuard('jwt'))
  @Post('media/confirm')
  async confirm(@Body() body: any) {
    return ok(await this.service.confirm(body));
  }

  @Public()
  @Get('gallery')
  async gallery(
    @Query('schoolId') schoolId?: string,
    @Query('districtId') districtId?: string,
    @Query('theme') theme?: string,
  ) {
    return ok(await this.service.gallery({ schoolId, districtId, theme }));
  }

  @Public()
  @Get('videos')
  async videos(@Query('lang') lang?: string) {
    return ok(await this.service.videos(false, lang || 'mr'));
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_EDITOR)
  @Get('admin/gallery')
  async adminGallery() {
    return ok(await this.service.adminGallery());
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_EDITOR)
  @Patch('admin/gallery/:id/moderate')
  async moderate(@Param('id') id: string, @Body() body: { status: 'APPROVED' | 'REJECTED' }) {
    return ok(await this.service.moderate(id, body.status));
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_EDITOR)
  @Post('admin/gallery/add')
  async addGallery(@Body() body: { mediaAssetId: string }) {
    return ok(await this.service.addToPublicGallery(body.mediaAssetId));
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_EDITOR)
  @Post('admin/gallery/from-url')
  async galleryFromUrl(@Body() body: { url: string; title?: object; theme?: string }) {
    return ok(await this.service.createFromUrl(body));
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_EDITOR)
  @Post('admin/videos')
  async upsertVideo(@Body() body: any) {
    return ok(await this.service.upsertVideo(body));
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.CONTENT_EDITOR)
  @Delete('admin/videos/:id')
  async deleteVideo(@Param('id') id: string) {
    return ok(await this.service.deleteVideo(id));
  }
}
