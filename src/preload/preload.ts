import { contextBridge, ipcRenderer } from "electron";
import { employeService } from "./employeService";
import { companyService } from "./companyService";
import { jobService } from "./jobService";
import { contactService } from "./contactService";
import IElectronService from "src/shared/interfaces/IElectronService";

contextBridge.exposeInMainWorld("electronService", {
    employes: employeService(),
    companies: companyService(),
    jobs: jobService(),
    contacts: contactService()
} as IElectronService)
