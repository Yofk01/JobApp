import { ipcMain } from "electron";
import { CompanyRepository } from "./companyRepository";
import Company from "src/shared/company";

export function registerCompanyRepository() {
  const companyRepository = new CompanyRepository();

  ipcMain.handle("companyRepository:getCompanies", () => {
    return companyRepository.getCompanies();
  });

  ipcMain.handle("companyRepository:addCompany", (e, company: Company) => {
    return companyRepository.addCompany(company);
  });

  ipcMain.handle("companyRepository:deleteCompany", (e, id: number) => {
    return companyRepository.deleteCompany(id);
  });
}
