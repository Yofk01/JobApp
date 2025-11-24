export default interface Employe {
    id?: number;
    nom: string;
    poste: string;
    ville: string;
    email: string;
    disponible: boolean;
    competences?: string[];
}
