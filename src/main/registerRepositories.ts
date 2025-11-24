import { registerEmployeRepository } from "./repositories/registerEmployeRepository";
import { registerCompanyRepository } from "./repositories/registerCompanyRepository";
import { registerJobRepository } from "./repositories/registerJobRepository";
import { registerContactRepository } from "./repositories/registerContactRepository";

export function registerRepositories()
{
    registerEmployeRepository();
    registerCompanyRepository();
    registerJobRepository();
    registerContactRepository();
}
