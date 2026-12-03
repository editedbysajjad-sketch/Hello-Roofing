export const SERVICE_OPTIONS = [
  "Free Roof Inspection",
  "Storm / Hail Damage",
  "Roof Leak Repair",
  "Full Roof Replacement",
  "Gutters / Other",
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];

export interface LeadFormValues {
  name: string;
  phone: string;
  address: string;
  service: ServiceOption;
  botcheck: boolean;
}

export interface LeadFormErrors {
  name?: string;
  phone?: string;
  address?: string;
}

export interface Web3FormsPayload {
  access_key: string;
  subject: string;
  from_name: string;
  botcheck: boolean;
  name: string;
  phone: string;
  property_address: string;
  service_needed: ServiceOption;
}

export function extractPhoneDigits(phone: string): string {
  return phone.replace(/\D/g, "");
}

export function isValidUsPhone(phone: string): boolean {
  const digits = extractPhoneDigits(phone);
  if (digits.length === 10) {
    return true;
  }
  if (digits.length === 11 && digits.startsWith("1")) {
    return true;
  }
  return false;
}

export function validateLeadForm(values: LeadFormValues): LeadFormErrors {
  const errors: LeadFormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }

  if (!isValidUsPhone(values.phone)) {
    errors.phone = "Please enter a valid 10-digit phone number.";
  }

  if (values.address.trim().length < 4) {
    errors.address = "Please enter a street address or 5-digit ZIP code.";
  }

  return errors;
}

export function hasValidationErrors(errors: LeadFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function buildWeb3FormsPayload(
  values: LeadFormValues,
  config: { web3formsKey: string; companyName: string }
): Web3FormsPayload {
  return {
    access_key: config.web3formsKey,
    subject: "New Roof Inspection Lead from Website",
    from_name: config.companyName,
    botcheck: values.botcheck,
    name: values.name.trim(),
    phone: values.phone.trim(),
    property_address: values.address.trim(),
    service_needed: values.service,
  };
}

export type ProjectCategory =
  | "All Work"
  | "Shingle & Slate"
  | "Tile Roofing"
  | "Patio Covers";

export interface ProjectItem {
  id: string;
  title: string;
  neighborhood: string;
  category: Exclude<ProjectCategory, "All Work">;
  scope: string;
  imageSrc: string;
  alt: string;
}

export function filterProjectsByCategory(
  projects: readonly ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === "All Work") {
    return [...projects];
  }
  return projects.filter((item) => item.category === category);
}
