import { ipcRenderer } from "electron";
import IContactService from "src/shared/interfaces/IContactService";
import Contact from "src/shared/contact";

export function contactService(): IContactService {
    return {
        getContacts: () => ipcRenderer.invoke("contactRepository:getContacts"),
        addContact: (contact: Contact) => ipcRenderer.invoke("contactRepository:addContact", contact),
        deleteContact: (id: number) => ipcRenderer.invoke("contactRepository:deleteContact", id)
    }
}
