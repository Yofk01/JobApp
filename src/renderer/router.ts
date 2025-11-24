import { createRouter, createMemoryHistory } from "vue-router";

import Home from "./pages/Home.vue";
import AddEmployeForm from "./pages/AddEmployeForm.vue";
import Companies from "./pages/Companies.vue";
import Jobs from "./pages/Jobs.vue";
import Contacts from "./pages/Contacts.vue";
import AddCompanyForm from "./pages/AddCompanyForm.vue";
import AddJobForm from "./pages/AddJobForm.vue";
import AddContactForm from "./pages/AddContactForm.vue";

const routes = [
    { path: '/', component: Home},
    { path: '/add-employe', component: AddEmployeForm},
    { path: '/companies', component: Companies},
    { path: '/add-company', component: AddCompanyForm},
    { path: '/jobs', component: Jobs},
    { path: '/add-job', component: AddJobForm},
    { path: '/contacts', component: Contacts},
    { path: '/add-contact', component: AddContactForm}
]

export const router = createRouter({routes, history: createMemoryHistory()});
