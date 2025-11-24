import Employe from "src/shared/employee";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "./prisma/generated/client";

export class EmployeRepository {
  private dbclient: PrismaClient;
  constructor() {
    const adapter = new PrismaMariaDb(process.env.DATABASE_URL);
    this.dbclient = new PrismaClient({ adapter });
  }

  async getEmployes(): Promise<Employe[]> {
    const employes = await this.dbclient.employees.findMany();

    return employes.map((e) => {
      const competences = (e.skills || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      return {
        id: e.id,
        nom: e.full_name ?? "",
        poste: e.job_title ?? "",
        ville: e.city ?? "",
        email: e.email ?? "",
        disponible: e.available ?? false,
        competences
      } as Employe;
    });
  }

  async addEmploye(employe: Employe): Promise<void> {
    await this.dbclient.employees.create({
      data: {
        id: 0,
        full_name: employe.nom,
        job_title: employe.poste,
        city: employe.ville,
        email: employe.email,
        available: employe.disponible,
        skills: (employe.competences ?? []).join(",")
      },
    });
  }

  async deleteEmploye(id: number): Promise<void> {
    await this.dbclient.employees.delete({
      where: {
        id: id,
      },
    });
  }

  async updateEmploye(employe: Employe): Promise<void> {
    await this.dbclient.employees.update({
      where: {
        id: employe.id,
      },
      data: {
        full_name: employe.nom,
        job_title: employe.poste,
        city: employe.ville,
        email: employe.email,
        available: employe.disponible,
        skills: (employe.competences ?? []).join(",")
      },
    });
  }

  async toggleDisponibilite(id: number): Promise<void> {
    const employe = await this.dbclient.employees.findUnique({
      where: { id }
    });

    await this.dbclient.employees.update({
      where: {
        id: id,
      },
      data: {
        available: {
          set: !Boolean(employe?.available),
        },
      },
    });
  }
}
