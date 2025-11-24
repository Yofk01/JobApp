import Job from "src/shared/job";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "./prisma/generated/client";

export class JobRepository {
  private dbclient: PrismaClient;
  constructor() {
    const adapter = new PrismaMariaDb(process.env.DATABASE_URL);
    this.dbclient = new PrismaClient({ adapter });
  }

  async getJobs(): Promise<Job[]> {
    const jobs = await this.dbclient.jobs.findMany({
      include: { company: true },
    });

    return jobs.map((j) => ({
      id: j.id,
      title: j.title ?? "",
      description: j.description ?? "",
      location: j.location ?? "",
      companyId: j.company_id,
    }));
  }

  async addJob(job: Job): Promise<void> {
    await this.dbclient.jobs.create({
      data: {
        id: 0,
        title: job.title,
        description: job.description,
        location: job.location,
        company_id: job.companyId ?? null,
      },
    });
  }

  async deleteJob(id: number): Promise<void> {
    await this.dbclient.jobs.delete({
      where: { id },
    });
  }

  async updateJob(job: Job): Promise<void> {
    await this.dbclient.jobs.update({
      where: { id: job.id },
      data: {
        title: job.title,
        description: job.description,
        location: job.location,
        company_id: job.companyId ?? null,
      },
    });
  }
}
