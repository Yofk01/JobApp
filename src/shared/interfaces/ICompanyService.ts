import Company from "../company";

export default interface ICompanyService {
    getCompanies: () => Promise<Company[]>
    addCompany: (company: Company) => Promise<void>
    deleteCompany: (id: number) => Promise<void>
}
