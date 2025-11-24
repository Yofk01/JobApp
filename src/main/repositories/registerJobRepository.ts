import { ipcMain } from "electron";
import { JobRepository } from "./jobRepository";
import Job from "src/shared/job";

export function registerJobRepository() {
  const jobRepository = new JobRepository();

  ipcMain.handle("jobRepository:getJobs", () => {
    return jobRepository.getJobs();
  });

  ipcMain.handle("jobRepository:addJob", (e, job: Job) => {
    return jobRepository.addJob(job);
  });

  ipcMain.handle("jobRepository:deleteJob", (e, id: number) => {
    return jobRepository.deleteJob(id);
  });

  ipcMain.handle("jobRepository:updateJob", (e, job: Job) => {
    return jobRepository.updateJob(job);
  });
}
