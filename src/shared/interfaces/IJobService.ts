import Job from "../job";

export default interface IJobService {
    getJobs: () => Promise<Job[]>
    addJob: (job: Job) => Promise<void>
    deleteJob: (id: number) => Promise<void>
    updateJob: (job: Job) => Promise<void>
}
