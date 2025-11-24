import Employe from "src/shared/employee";
import { ref } from "vue";

const employes = ref<Employe[]>([]);

export function useEmployes() {
    const fetchEmployes = async () => {
        employes.value = await window.electronService.employes.getEmployes();
    };

    const addEmploye = async (employe: Employe) => {
        await window.electronService.employes.addEmploye(employe);
        await fetchEmployes();
    }

    const deleteEmploye = async (id: number) => {
        await window.electronService.employes.deleteEmploye(id);
        await fetchEmployes();
    };

    const updateEmploye = async (employe: Employe) => {
        await window.electronService.employes.updateEmploye(employe);
        await fetchEmployes();
    };

    const toggleDisponibilite = async (id: number) => {
        await window.electronService.employes.toggleDisponibilite(id);
        await fetchEmployes();
    };

    return  {
        employes,
        addEmploye,
        fetchEmployes,
        deleteEmploye,
        updateEmploye,
        toggleDisponibilite
    }
}
