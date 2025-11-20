import { Provide } from '@midwayjs/core';
import { InjectEntityModel } from '@midwayjs/typeorm';
import { Repository } from 'typeorm';
import { Report } from '../entity/Report';

@Provide()
export class ReportService {
  @InjectEntityModel(Report)
  reportModel: Repository<Report>;

  async findAll(projectId: number) {
    return await this.reportModel.find({ where: { project_id: projectId } });
  }

  async findOne(id: number) {
    return await this.reportModel.findOne({ where: { id } });
  }

  async create(report: Report) {
    return await this.reportModel.save(report);
  }

  async update(id: number, report: Report) {
    await this.reportModel.update(id, report);
    return await this.findOne(id);
  }

  async delete(id: number) {
    return await this.reportModel.delete(id);
  }
}
