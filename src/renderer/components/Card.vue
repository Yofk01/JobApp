<template>
    <div class="card">
        <div>
            <input
                class="checkbox"
                type="checkbox"
                :checked="props.employe.disponible"
                @click="toggleDisponibilite(props.employe.id)"
            />
            <div class="card-info">
                <span class="title" :class="{ indispo: !props.employe.disponible }">{{ props.employe.nom }}</span>
                <span class="description">{{ props.employe.poste }} - {{ props.employe.ville }}</span>
                <span class="email">{{ props.employe.email }}</span>
            </div>
            <div class="actions">
                <button class="edit-button" @click="handleEdit">Modifier</button>
                <button class="delete-button" @click="handleDelete">Supprimer</button>
            </div>
        </div>

        <div class="tags" v-if="props.employe.competences?.length">
            <Tag v-for="tag in props.employe.competences" :key="tag" :name="tag" />
        </div>
    </div>
</template>

<script lang="ts" setup>
import Employe from 'src/shared/employee';
import { useEmployes } from '../composables/employes';
import Tag from './Tag.vue';

interface Props {
    employe: Employe
}

const props = defineProps<Props>();
const { deleteEmploye, toggleDisponibilite, updateEmploye } = useEmployes();

const handleDelete = async () => {
    if (confirm("Supprimer cet employe ?")) {
        await deleteEmploye(props.employe.id);
    }
};

const handleEdit = async () => {
    const nom = prompt("Nom :", props.employe.nom);
    if (nom === null) return;
    const poste = prompt("Poste :", props.employe.poste);
    if (poste === null) return;
    const ville = prompt("Ville :", props.employe.ville);
    if (ville === null) return;
    const email = prompt("Email :", props.employe.email);
    if (email === null) return;
    const competencesStr = prompt("Competences (separees par des virgules) :", (props.employe.competences || []).join(","));
    if (competencesStr === null) return;
    const disponible = confirm("Disponible ? (OK = oui, Annuler = non)");

    await updateEmploye({
        ...props.employe,
        nom,
        poste,
        ville,
        email,
        disponible,
        competences: competencesStr.split(",").map(s => s.trim()).filter(Boolean)
    });
};
</script>

<style>
.card {
    display: flex;
    flex-direction: column;
    padding: 2rem;
    box-shadow: 10px 10px 30px rgba(0, 0, 0, .2);
    background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
    border: 1px solid #e2e8f0;
    border-radius: .5rem;
    transition: ease-in-out .2s;
}

.card > div:first-child {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    flex-grow: 1;
}

.card > .tags {
    margin-top: 1rem;
    margin-left: 4rem;
    display: flex;
    flex-wrap: wrap;
    gap: .5rem;
}

.card-info {
    display: flex;
    flex-direction: column;
    gap: .35rem;
    color: #334155;
    flex-grow: 1;
}

.card-info .title {
    font-size: 1.1rem;
    font-weight: 600;
}

.card-info .description {
    font-weight: 500;
    color: #475569;
}

.card-info .email {
    font-size: 0.95rem;
    color: #0f172a;
}

.card:hover {
    transform: translateY(-5px);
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

.checkbox {
    width: 1.5rem;
    height: 1.5rem;
    margin-right: 1.5rem;
    cursor: pointer;
    align-self: center;
}

.indispo {
    text-decoration: line-through;
    color: #94a3b8;
}
</style>
