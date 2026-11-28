import type { Opportunity } from "@/features/opportunities/types/opportunity.types";
import type { CompanyStatus, OpportunityType } from "@/types/api";

export type CompanySize = "1-10" | "11-50" | "51-200" | "201-500" | "500+" | "";

export type CompanyMemberRole = "member" | "manager";

export type CompanyInvitationStatus = "pending" | "accepted" | "revoked" | "expired";

/** OpenAPI `CompanyPublic` — public directory fields. */
export interface CompanyPublic {
  id: number;
  name: string;
  trade_name: string;
  slug: string;
  website: string;
  industry: string;
  size: CompanySize;
  founded_year: number | null;
  city: string;
  country: string;
  description: string;
  created_at: string;
}

/** Card/list view model used by public UI. */
export interface PublicCompanySummary extends CompanyPublic {
  opportunityCount: number;
  locations: string[];
  opportunityTypes: OpportunityType[];
}

export interface PublicCompanyDetail extends PublicCompanySummary {
  opportunities: Opportunity[];
}

export interface Company {
  id: number;
  name: string;
  trade_name: string;
  slug: string;
  registration_number: string;
  website: string;
  industry: string;
  size: CompanySize;
  founded_year: number | null;
  address: string;
  city: string;
  country: string;
  description: string;
  contact_email: string;
  contact_phone: string;
  status: CompanyStatus;
  rejection_reason: string;
  can_publish_opportunities: boolean;
  created_at: string;
  updated_at: string;
}

export type CompanyWritePayload = Partial<
  Pick<
    Company,
    | "name"
    | "trade_name"
    | "registration_number"
    | "website"
    | "industry"
    | "size"
    | "founded_year"
    | "address"
    | "city"
    | "country"
    | "description"
    | "contact_email"
    | "contact_phone"
  >
> & {
  name: string;
};

export interface CompanyMember {
  id: number;
  email: string;
  full_name: string;
  role: CompanyMemberRole;
  title: string;
  is_active: boolean;
  joined_at: string;
}

export interface CompanyInvitation {
  id: number;
  email: string;
  role: CompanyMemberRole;
  status: CompanyInvitationStatus;
  expires_at: string;
  accepted_at: string | null;
  created_at: string;
}

export interface InviteMemberPayload {
  email: string;
  role?: CompanyMemberRole;
}

export interface VerificationDocument {
  id: number;
  label: string;
  file: string;
  created_at: string;
}
