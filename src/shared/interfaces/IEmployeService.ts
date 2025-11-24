import Employe from "../employee";

export default interface IEmployeService {
    getEmployes: () => Promise<Employe[]>
    addEmploye: (employe: Employe) => Promise<void>
    deleteEmploye: (id: number) => Promise<void>
    toggleDisponibilite: (id: number) => Promise<void>
    updateEmploye: (employe: Employe) => Promise<void>
}
