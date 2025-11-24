import Job from "src/shared/job";
import { ref } from "vue";

const jobs = ref<Job[]>([]);

export function useJobs() {
    const fetchJobs = async () => {
        jobs.value = await window.electronService.jobs.getJobs();
    };

    const addJob = async (job: Job) => {
        await window.electronService.jobs.addJob(job);
        await fetchJobs();
    };

    const deleteJob = async (id: number) => {
        await window.electronService.jobs.deleteJob(id);
        await fetchJobs();
    };

    const updateJob = async (job: Job) => {
        await window.electronService.jobs.updateJob(job);
        await fetchJobs();
    };

    return {
        jobs,
        fetchJobs,
        addJob,
        deleteJob,
        updateJob
    }
}
