import { Controller, Get, Post, Put, Del, Body, Param, Inject, Query } from '@midwayjs/core';
import { ReportService } from '../service/report.service';
import { Report } from '../entity/Report';

@Controller('/api/reports')
export class ReportController {
  @Inject()
  reportService: ReportService;

  @Get('/')
  async findAll(@Query('projectId') projectId: number) {
    return await this.reportService.findAll(projectId);
  }

  @Get('/:id')
  async findOne(@Param('id') id: number) {
    return await this.reportService.findOne(id);
  }

  @Post('/')
  async create(@Body() report: Report) {
    return await this.reportService.create(report);
  }

  @Put('/:id')
  async update(@Param('id') id: number, @Body() report: Report) {
    return await this.reportService.update(id, report);
  }

  @Del('/:id')
  async delete(@Param('id') id: number) {
    return await this.reportService.delete(id);
  }
}
