export default interface Job {
    id?: number;
    title: string;
    description: string;
    location: string;
    companyId?: number | null;
}
