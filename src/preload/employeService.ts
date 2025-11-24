import { ipcRenderer } from "electron";
import IEmployeService from "src/shared/interfaces/IEmployeService";
import Employe from "src/shared/employee";

export function employeService(): IEmployeService {
    return {
        getEmployes: () => ipcRenderer.invoke("employeRepository:getEmployes"),
        addEmploye: (employe: Employe) => ipcRenderer.invoke("employeRepository:addEmploye", employe),
        deleteEmploye: (id: number) => ipcRenderer.invoke("employeRepository:deleteEmploye", id),
        toggleDisponibilite: (id: number) => ipcRenderer.invoke("employeRepository:toggleDisponibilite", id),
        updateEmploye: (employe: Employe) => ipcRenderer.invoke("employeRepository:updateEmploye", employe)
    }
}
