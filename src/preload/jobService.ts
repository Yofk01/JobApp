import { ipcRenderer } from "electron";
import IJobService from "src/shared/interfaces/IJobService";
import Job from "src/shared/job";

export function jobService(): IJobService {
    return {
        getJobs: () => ipcRenderer.invoke("jobRepository:getJobs"),
        addJob: (job: Job) => ipcRenderer.invoke("jobRepository:addJob", job),
        deleteJob: (id: number) => ipcRenderer.invoke("jobRepository:deleteJob", id),
        updateJob: (job: Job) => ipcRenderer.invoke("jobRepository:updateJob", job)
    }
}
