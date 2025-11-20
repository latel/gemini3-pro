import { Controller, Get, Post, Put, Del, Body, Param, Inject } from '@midwayjs/core';
import { ProjectService } from '../service/project.service';
import { Project } from '../entity/Project';

@Controller('/api/projects')
export class ProjectController {
  @Inject()
  projectService: ProjectService;

  @Get('/')
  async findAll() {
    return await this.projectService.findAll();
  }

  @Get('/:id')
  async findOne(@Param('id') id: number) {
    return await this.projectService.findOne(id);
  }

  @Post('/')
  async create(@Body() project: Project) {
    return await this.projectService.create(project);
  }

  @Put('/:id')
  async update(@Param('id') id: number, @Body() project: Project) {
    return await this.projectService.update(id, project);
  }

  @Del('/:id')
  async delete(@Param('id') id: number) {
    return await this.projectService.delete(id);
  }
}
