<template>
    <div class="card">
        <div class="card-info">
            <span class="title">{{ company.name }}</span>
            <span class="description">{{ company.city }} - {{ company.country }}</span>
        </div>
        <button class="delete-button" @click="handleDelete">Supprimer</button>
    </div>
</template>

<script lang="ts" setup>
import Company from 'src/shared/company';
import { useCompanies } from '../composables/companies';

const props = defineProps<{
    company: Company
}>();

const { deleteCompany } = useCompanies();

const handleDelete = async () => {
    if (confirm("Supprimer cette company ?")) {
        await deleteCompany(props.company.id);
    }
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

.delete-button {
    background: #ef4444;
    border: none;
    color: white;
    padding: .5rem 1rem;
    border-radius: .375rem;
    font-weight: 600;
    cursor: pointer;
}
</style>
