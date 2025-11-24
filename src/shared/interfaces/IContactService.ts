import Contact from "../contact";

export default interface IContactService {
    getContacts: () => Promise<Contact[]>
    addContact: (contact: Contact) => Promise<void>
    deleteContact: (id: number) => Promise<void>
}
