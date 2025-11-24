import Contact from "src/shared/contact";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "./prisma/generated/client";

export class ContactRepository {
  private dbclient: PrismaClient;
  constructor() {
    const adapter = new PrismaMariaDb(process.env.DATABASE_URL);
    this.dbclient = new PrismaClient({ adapter });
  }

  async getContacts(): Promise<Contact[]> {
    const contacts = await this.dbclient.contacts.findMany({
      include: { company: true },
    });

    return contacts.map((c) => ({
      id: c.id,
      fullName: c.full_name ?? "",
      email: c.email ?? "",
      phone: c.phone ?? "",
      role: c.role ?? "",
      relationship: c.relationship ?? "",
      notes: c.notes ?? "",
      companyId: c.company_id,
    }));
  }

  async addContact(contact: Contact): Promise<void> {
    await this.dbclient.contacts.create({
      data: {
        id: 0,
        full_name: contact.fullName,
        email: contact.email,
        phone: contact.phone,
        role: contact.role,
        relationship: contact.relationship,
        notes: contact.notes,
        company_id: contact.companyId ?? null,
      },
    });
  }

  async deleteContact(id: number): Promise<void> {
    await this.dbclient.contacts.delete({
      where: { id },
    });
  }
}
