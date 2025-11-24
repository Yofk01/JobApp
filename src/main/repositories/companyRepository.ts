import Company from "src/shared/company";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "./prisma/generated/client";

export class CompanyRepository {
  private dbclient: PrismaClient;
  constructor() {
    const adapter = new PrismaMariaDb(process.env.DATABASE_URL);
    this.dbclient = new PrismaClient({ adapter });
  }

  async getCompanies(): Promise<Company[]> {
    const companies = await this.dbclient.companies.findMany({
      include: {
        jobs: true,
        contacts: true,
      },
    });

    return companies.map((c) => ({
      id: c.id,
      name: c.name ?? "",
      city: c.city ?? "",
      country: c.country ?? "",
    }));
  }

  async addCompany(company: Company): Promise<void> {
    await this.dbclient.companies.create({
      data: {
        id: 0,
        name: company.name,
        city: company.city,
        country: company.country,
      },
    });
  }

  async deleteCompany(id: number): Promise<void> {
    await this.dbclient.companies.delete({
      where: { id },
    });
  }
}
