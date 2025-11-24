<template>
    <div class="container">
        <form @submit.prevent="handleAdd">
            <input v-model="title" type="text" placeholder="Titre" required>
            <input v-model="description" type="text" placeholder="Description" required>
            <input v-model="location" type="text" placeholder="Lieu" required>
            <input v-model.number="companyId" type="number" placeholder="Company ID (optionnel)">
            <button type="submit">Ajouter</button>
        </form>
    </div>
</template>

<script lang="ts" setup>
import Job from 'src/shared/job';
import { ref } from 'vue';
import { useJobs } from '../composables/jobs';
import { useRouter } from 'vue-router';

const { addJob } = useJobs();
const router = useRouter();

const title = ref('');
const description = ref('');
const location = ref('');
const companyId = ref<number | null>(null);

const handleAdd = async () => {
    const job = {
        title: title.value,
        description: description.value,
        location: location.value,
        companyId: companyId.value ?? null
    } as Job;

    await addJob(job);
    router.push('/jobs');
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
