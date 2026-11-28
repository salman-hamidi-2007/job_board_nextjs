import type {
  Company,
  CompanyMember,
  CompanyMemberRole,
} from "@/features/companies/types/company.types";

export interface OrganizationWorkspace {
  companies: Company[];
  activeCompany: Company | null;
  membership: CompanyMember | null;
  role: CompanyMemberRole | null;
  canManageMembers: boolean;
  canManageListings: boolean;
  setActiveCompanyId: (companyId: number) => void;
  isLoading: boolean;
  error: unknown;
}
