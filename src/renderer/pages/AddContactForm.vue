<template>
    <div class="container">
        <form @submit.prevent="handleAdd">
            <input v-model="fullName" type="text" placeholder="Nom complet" required>
            <input v-model="email" type="email" placeholder="Email" required>
            <input v-model="phone" type="text" placeholder="Téléphone" required>
            <input v-model="role" type="text" placeholder="Rôle" required>
            <input v-model="relationship" type="text" placeholder="Relation" required>
            <input v-model="notes" type="text" placeholder="Notes">
            <input v-model.number="companyId" type="number" placeholder="Company ID (optionnel)">
            <button type="submit">Ajouter</button>
        </form>
    </div>
</template>

<script lang="ts" setup>
import Contact from 'src/shared/contact';
import { ref } from 'vue';
import { useContacts } from '../composables/contacts';
import { useRouter } from 'vue-router';

const { addContact } = useContacts();
const router = useRouter();

const fullName = ref('');
const email = ref('');
const phone = ref('');
const role = ref('');
const relationship = ref('');
const notes = ref('');
const companyId = ref<number | null>(null);

const handleAdd = async () => {
    const contact = {
        fullName: fullName.value,
        email: email.value,
        phone: phone.value,
        role: role.value,
        relationship: relationship.value,
        notes: notes.value,
        companyId: companyId.value ?? null
    } as Contact;

    await addContact(contact);
    router.push('/contacts');
};
</script>

<style scoped>
.container {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
}

form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 2rem;
    background-color: #2c3e50;
    border-radius: .5rem;
    box-shadow: 10px 10px 30px rgba(0, 0, 0, .2);
    min-width: 500px;
}

input {
    padding: 0.75rem 1rem;
    border: 2px solid #34495e;
    border-radius: 8px;
    background-color: #34495e;
    color: #ecf0f1;
    font-size: 1rem;
    outline: none;
    transition: all 0.3s ease;
}

input:focus {
    border-color: #3498db;
    background-color: #2c3e50;
    box-shadow: 0 0 10px rgba(52, 152, 219, 0.3);
}

input::placeholder {
    color: #95a5a6;
}

button {
    background: #3b82f6;
    border: none;
    color: white;
    padding: 1rem 2rem;
    border-radius: .5rem;
    font-size: 1rem;
    font-weight: 600;
    box-shadow: 5px 5px 15px rgba(0, 0, 0, .2);
    cursor: pointer;
    transition: ease-in-out .2s;
}

button:hover {
    transform: translateY(-5px);
}
</style>
