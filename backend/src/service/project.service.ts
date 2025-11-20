import { Provide } from '@midwayjs/core';
import { InjectEntityModel } from '@midwayjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from '../entity/Project';

@Provide()
export class ProjectService {
  @InjectEntityModel(Project)
  projectModel: Repository<Project>;

  async findAll() {
    return await this.projectModel.find();
  }

  async findOne(id: number) {
    return await this.projectModel.findOne({ where: { id }, relations: ['reports'] });
  }

  async create(project: Project) {
    return await this.projectModel.save(project);
  }

  async update(id: number, project: Project) {
    await this.projectModel.update(id, project);
    return await this.findOne(id);
  }

  async delete(id: number) {
    return await this.projectModel.delete(id);
  }
}
