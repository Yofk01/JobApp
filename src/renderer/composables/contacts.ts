import Contact from "src/shared/contact";
import { ref } from "vue";

const contacts = ref<Contact[]>([]);

export function useContacts() {
    const fetchContacts = async () => {
        contacts.value = await window.electronService.contacts.getContacts();
    };

    const addContact = async (contact: Contact) => {
        await window.electronService.contacts.addContact(contact);
        await fetchContacts();
    };

    const deleteContact = async (id: number) => {
        await window.electronService.contacts.deleteContact(id);
        await fetchContacts();
    };

    return {
        contacts,
        fetchContacts,
        addContact,
        deleteContact
    }
}
