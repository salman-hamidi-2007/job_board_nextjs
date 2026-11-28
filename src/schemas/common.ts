import { z } from "zod";

export const accountTypeSchema = z.enum(["intern", "employer"]);

export const userStatusSchema = z.enum(["pending_email", "active", "suspended", "deactivated"]);

export const opportunityTypeSchema = z.enum(["internship", "job", "project"]);

export const opportunityStatusSchema = z.enum([
  "draft",
  "pending_review",
  "published",
  "paused",
  "closed",
  "archived",
]);

export const applicationStatusSchema = z.enum([
  "applied",
  "under_review",
  "shortlisted",
  "interview",
  "accepted",
  "rejected",
  "withdrawn",
  "on_hold",
]);

export const companyStatusSchema = z.enum([
  "draft",
  "pending_review",
  "approved",
  "rejected",
  "needs_correction",
  "suspended",
]);

export const remoteTypeSchema = z.enum(["onsite", "remote", "hybrid"]);
