"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

import { useCurrentUser } from "@/features/auth/hooks/use-auth";
import {
  useCompanyMembersQuery,
  useMyCompaniesQuery,
} from "@/features/companies/hooks/use-employer-company";
import type { CompanyMemberRole } from "@/features/companies/types/company.types";
import type { OrganizationWorkspace } from "@/features/organization/types/organization.types";
import { tokenStore } from "@/lib/api/token-store";

const ACTIVE_COMPANY_KEY = "internmatch.active_company_id";

const CompanyWorkspaceContext = createContext<OrganizationWorkspace | null>(null);

interface CompanyWorkspaceProviderProps {
  children: ReactNode;
}

function readStoredCompanyId(): number | null {
  if (typeof window === "undefined") return null;
  const stored = Number(sessionStorage.getItem(ACTIVE_COMPANY_KEY));
  return Number.isFinite(stored) ? stored : null;
}

export function CompanyWorkspaceProvider({ children }: CompanyWorkspaceProviderProps) {
  const hasSession = tokenStore.hasSession();
  const { data: user } = useCurrentUser(hasSession);
  const companiesQuery = useMyCompaniesQuery(hasSession);
  const companies = useMemo(() => companiesQuery.data ?? [], [companiesQuery.data]);

  const [preferredCompanyId, setPreferredCompanyId] = useState<number | null>(readStoredCompanyId);

  const setActiveCompanyId = useCallback((companyId: number) => {
    setPreferredCompanyId(companyId);
    if (typeof window !== "undefined") {
      sessionStorage.setItem(ACTIVE_COMPANY_KEY, String(companyId));
    }
  }, []);

  const activeCompany = useMemo(() => {
    if (companies.length === 0) return null;
    const preferred =
      preferredCompanyId != null
        ? companies.find((company) => company.id === preferredCompanyId)
        : null;
    return preferred ?? companies[0] ?? null;
  }, [companies, preferredCompanyId]);

  const membersQuery = useCompanyMembersQuery(activeCompany?.id ?? 0, Boolean(activeCompany));

  const membership =
    membersQuery.data?.find((member) => member.email.toLowerCase() === user?.email.toLowerCase()) ??
    null;

  const role: CompanyMemberRole | null = membership?.role ?? null;
  const canManageMembers = role === "manager";
  const canManageListings = role === "manager" || role === "member";

  const value = useMemo<OrganizationWorkspace>(
    () => ({
      companies,
      activeCompany,
      membership,
      role,
      canManageMembers,
      canManageListings,
      setActiveCompanyId,
      isLoading: companiesQuery.isLoading || (Boolean(activeCompany) && membersQuery.isLoading),
      error: companiesQuery.error ?? membersQuery.error,
    }),
    [
      activeCompany,
      canManageListings,
      canManageMembers,
      companies,
      companiesQuery.error,
      companiesQuery.isLoading,
      membersQuery.error,
      membersQuery.isLoading,
      membership,
      role,
      setActiveCompanyId,
    ],
  );

  return (
    <CompanyWorkspaceContext.Provider value={value}>{children}</CompanyWorkspaceContext.Provider>
  );
}

export function useCompanyWorkspace(): OrganizationWorkspace {
  const context = useContext(CompanyWorkspaceContext);
  if (!context) {
    throw new Error("useCompanyWorkspace must be used within CompanyWorkspaceProvider");
  }
  return context;
}

/** Prefer workspace active company; fall back to first owned company outside org layout. */
export function useActiveCompany() {
  const context = useContext(CompanyWorkspaceContext);
  const companiesQuery = useMyCompaniesQuery(!context);
  const fallback = companiesQuery.data?.[0] ?? null;

  if (context) {
    return {
      company: context.activeCompany,
      companyId: context.activeCompany?.id ?? 0,
      companies: context.companies,
      role: context.role,
      canManageMembers: context.canManageMembers,
      canManageListings: context.canManageListings,
      isLoading: context.isLoading,
      error: context.error,
      setActiveCompanyId: context.setActiveCompanyId,
    };
  }

  return {
    company: fallback,
    companyId: fallback?.id ?? 0,
    companies: companiesQuery.data ?? [],
    role: null as CompanyMemberRole | null,
    canManageMembers: true,
    canManageListings: true,
    isLoading: companiesQuery.isLoading,
    error: companiesQuery.error,
    setActiveCompanyId: () => undefined,
  };
}
