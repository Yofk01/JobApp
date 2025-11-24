<template>
  <div class="list-container">
    <Card v-for="value in employes" :employe="value" :key="value.id"/>
  </div>
  <AddEmployeButton/>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import Card from '../components/Card.vue';
import { useEmployes } from '../composables/employes';
import AddEmployeButton from '../components/AddEmployeButton.vue';

const {employes, fetchEmployes} = useEmployes();

onMounted(async () => {
  fetchEmployes();
});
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
</style>
