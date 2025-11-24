<template>
    <div class="container">
        <form @submit.prevent="handleAdd">
            <input v-model="nom" type="text" name="nom" placeholder="Nom complet" required>
            <input v-model="poste" type="text" name="poste" placeholder="Poste" required>
            <input v-model="ville" type="text" name="ville" placeholder="Ville" required>
            <input v-model="email" type="email" name="email" placeholder="Email" required>
            <input v-model="competences" type="text" name="competences" placeholder="Compétences (séparées par des virgules)">
            <label class="checkbox-row">
                <input v-model="disponible" type="checkbox" name="disponible">
                Disponible
            </label>
            <button type="submit">Ajouter</button>
        </form>
    </div>
</template>

<script lang="ts" setup>
import Employe from 'src/shared/employee';
import { ref } from 'vue';
import { useEmployes } from '../composables/employes';
import { useRouter } from 'vue-router';

const { addEmploye } = useEmployes();
const router = useRouter();

const nom = ref('');
const poste = ref('');
const ville = ref('');
const email = ref('');
const competences = ref('');
const disponible = ref(true);

const handleAdd = async () => {
    let employe = {
        nom: nom.value,
        poste: poste.value,
        ville: ville.value,
        email: email.value,
        disponible: disponible.value,
        competences: competences.value
            .split(',')
            .map(s => s.trim())
            .filter(Boolean)
    } as Employe;

    await addEmploye(employe);

    router.push('/');
}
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

.checkbox-row {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: #ecf0f1;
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
