<template>
    <div class="card">
        <div class="card-info">
            <span class="title">{{ job.title }}</span>
            <span class="description">{{ job.location }}</span>
            <span class="description small">{{ job.description }}</span>
        </div>
        <div class="actions">
            <button class="edit-button" @click="handleEdit">Modifier</button>
            <button class="delete-button" @click="handleDelete">Supprimer</button>
        </div>
    </div>
</template>

<script lang="ts" setup>
import Job from 'src/shared/job';
import { useJobs } from '../composables/jobs';

const props = defineProps<{
    job: Job
}>();

const { deleteJob, updateJob } = useJobs();

const handleDelete = async () => {
    if (confirm("Supprimer ce job ?")) {
        await deleteJob(props.job.id);
    }
};

const handleEdit = async () => {
    const title = prompt("Titre :", props.job.title);
    if (title === null) return;
    const description = prompt("Description :", props.job.description);
    if (description === null) return;
    const location = prompt("Lieu :", props.job.location);
    if (location === null) return;
    const companyIdStr = prompt("Company ID (optionnel) :", props.job.companyId?.toString() ?? "");
    const companyId = companyIdStr ? Number(companyIdStr) : null;

    await updateJob({
        ...props.job,
        title,
        description,
        location,
        companyId
    });
};
</script>

<style scoped>
.card {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem;
    box-shadow: 10px 10px 30px rgba(0, 0, 0, .1);
    background: white;
    border: 1px solid #e2e8f0;
    border-radius: .5rem;
    transition: ease-in-out .2s;
}

.card:hover {
    transform: translateY(-3px);
}

.title {
    font-weight: 700;
}

.description {
    color: #475569;
}

.small {
    font-size: 0.95rem;
}

.delete-button {
    background: #ef4444;
    border: none;
    color: white;
    padding: .5rem 1rem;
    border-radius: .375rem;
    font-weight: 600;
    cursor: pointer;
}

.edit-button {
    background: #f59e0b;
    border: none;
    color: white;
    padding: .5rem 1rem;
    border-radius: .375rem;
    font-weight: 600;
    cursor: pointer;
}

.actions {
    display: flex;
    gap: 0.5rem;
}
</style>
