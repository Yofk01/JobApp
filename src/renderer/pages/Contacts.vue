<template>
  <div class="list-container">
    <ContactCard v-for="c in contacts" :key="c.id" :contact="c" />
  </div>
  <button class="add-btn" @click="goAdd">Ajouter un contact</button>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useContacts } from '../composables/contacts';
import ContactCard from '../components/ContactCard.vue';

const router = useRouter();
const { contacts, fetchContacts } = useContacts();

onMounted(() => fetchContacts());

const goAdd = () => router.push('/add-contact');
</script>

<style scoped>
.list-container {
  display: flex;
  flex-direction: column;
  margin: 0 auto;
  gap: 1rem;
  padding: 1rem;
  max-width: 75%;
}

.add-btn {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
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

.add-btn:hover {
  transform: translateY(-5px);
}
</style>
