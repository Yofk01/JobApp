export default interface Contact {
    id?: number;
    fullName: string;
    email: string;
    phone: string;
    role: string;
    relationship: string;
    notes?: string;
    companyId?: number | null;
}
