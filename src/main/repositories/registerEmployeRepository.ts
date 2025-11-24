import { ipcMain } from "electron";
import { EmployeRepository } from "./employeRepository";
import Employe from "src/shared/employee";

export function registerEmployeRepository() {
  const employeRepository = new EmployeRepository();

  ipcMain.handle("employeRepository:getEmployes", () => {
    return employeRepository.getEmployes();
  });

  ipcMain.handle("employeRepository:addEmploye", (e, employe: Employe) => {
    return employeRepository.addEmploye(employe);
  });

  ipcMain.handle("employeRepository:deleteEmploye", (e, id: number) => {
    return employeRepository.deleteEmploye(id);
  });

  ipcMain.handle("employeRepository:toggleDisponibilite", (e, id: number) => {
    return employeRepository.toggleDisponibilite(id);
  });

  ipcMain.handle("employeRepository:updateEmploye", (e, employe: Employe) => {
    return employeRepository.updateEmploye(employe);
  });
}
