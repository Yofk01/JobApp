import Company from "src/shared/company";
import { ref } from "vue";

const companies = ref<Company[]>([]);

export function useCompanies() {
    const fetchCompanies = async () => {
        companies.value = await window.electronService.companies.getCompanies();
    };

    const addCompany = async (company: Company) => {
        await window.electronService.companies.addCompany(company);
        await fetchCompanies();
    };

    const deleteCompany = async (id: number) => {
        await window.electronService.companies.deleteCompany(id);
        await fetchCompanies();
    };

    return {
        companies,
        fetchCompanies,
        addCompany,
        deleteCompany
    }
}
