import IEmployeService from "./IEmployeService";
import ICompanyService from "./ICompanyService";
import IJobService from "./IJobService";
import IContactService from "./IContactService";

export default interface IElectronService {
    employes: IEmployeService
    companies: ICompanyService
    jobs: IJobService
    contacts: IContactService
}

declare global {
    interface Window {
        electronService: IElectronService
    }
}
