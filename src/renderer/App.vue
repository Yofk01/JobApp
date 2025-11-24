<template>
  <div class="layout">
    <nav class="top-nav">
      <RouterLink to="/">Employés</RouterLink>
      <RouterLink to="/companies">Companies</RouterLink>
      <RouterLink to="/jobs">Jobs</RouterLink>
      <RouterLink to="/contacts">Contacts</RouterLink>
    </nav>
    <RouterView/>
  </div>
</template>

<style scoped>
.layout {
  min-height: 100vh;
  background: #f8fafc;
}

.top-nav {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  background: #0f172a;
}

.top-nav a {
  color: #e2e8f0;
  text-decoration: none;
  font-weight: 600;
}

.top-nav a.router-link-active {
  color: #38bdf8;
}
</style>
