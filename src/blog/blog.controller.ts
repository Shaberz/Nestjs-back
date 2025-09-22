import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { BlogDto } from './dtos/blog.dto';
import { BlogService } from './blog.service';

@ApiTags('Bloggggg')
@Controller('blog')
export class BlogController {
  constructor(private readonly blogService: BlogService) {}
  @Get()
  findAll(@Query() queryParams) {
    console.log(queryParams);
    return this.blogService.findAll();
  }
  @Post()
  create(@Body() body: BlogDto) {
    console.log(body);
    return this.blogService.create(body);
  }
  @Get(':id')
  findOne(@Param('id') id: string) {
    console.log(id);
    return this.blogService.findOne(id);
  }
  @Put(':id')
  update(@Param('id') id: string, @Body() body: BlogDto) {
    console.log(id, body);
    return this.blogService.update(id, body);
  }
  @Delete()
  delete(@Param('id') id: string) {
    console.log(id);
    return this.blogService.delete(id);
  }
}
