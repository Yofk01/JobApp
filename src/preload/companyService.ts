import { ipcRenderer } from "electron";
import ICompanyService from "src/shared/interfaces/ICompanyService";
import Company from "src/shared/company";

export function companyService(): ICompanyService {
    return {
        getCompanies: () => ipcRenderer.invoke("companyRepository:getCompanies"),
        addCompany: (company: Company) => ipcRenderer.invoke("companyRepository:addCompany", company),
        deleteCompany: (id: number) => ipcRenderer.invoke("companyRepository:deleteCompany", id)
    }
}
