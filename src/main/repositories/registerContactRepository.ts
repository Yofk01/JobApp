import { ipcMain } from "electron";
import { ContactRepository } from "./contactRepository";
import Contact from "src/shared/contact";

export function registerContactRepository() {
  const contactRepository = new ContactRepository();

  ipcMain.handle("contactRepository:getContacts", () => {
    return contactRepository.getContacts();
  });

  ipcMain.handle("contactRepository:addContact", (e, contact: Contact) => {
    return contactRepository.addContact(contact);
  });

  ipcMain.handle("contactRepository:deleteContact", (e, id: number) => {
    return contactRepository.deleteContact(id);
  });
}
