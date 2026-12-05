import type { GalleryCategory, GalleryItem } from '../data/business';

export type PropertyType = 'Residential' | 'Commercial';

export interface EstimateFormValues {
  fullName: string;
  phone: string;
  email: string;
  propertyType: PropertyType;
  serviceNeeded: string;
  message: string;
}

export type EstimateFormErrors = Partial<Record<keyof EstimateFormValues, string>>;

export interface ValidationResult {
  isValid: boolean;
  errors: EstimateFormErrors;
}

export interface Web3FormsPayload {
  access_key: string;
  subject: string;
  from_name: string;
  name: string;
  phone: string;
  email: string;
  property_type: PropertyType;
  service_needed: string;
  message: string;
  botcheck: boolean;
}

export const INITIAL_FORM_VALUES: EstimateFormValues = {
  fullName: '',
  phone: '',
  email: '',
  propertyType: 'Residential',
  serviceNeeded: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function countPhoneDigits(phone: string): number {
  return phone.replace(/\D/g, '').length;
}

export function formatPhoneDisplay(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 10);
  if (digits.length === 0) return '';
  if (digits.length <= 3) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export function validateEstimateForm(values: EstimateFormValues): ValidationResult {
  const errors: EstimateFormErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const digitCount = countPhoneDigits(values.phone);
  if (digitCount === 0) {
    errors.phone = 'Please enter your phone number.';
  } else if (digitCount < 10) {
    errors.phone = 'Please enter a valid 10-digit phone number.';
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address (for example, name@example.com).';
  }

  if (values.propertyType !== 'Residential' && values.propertyType !== 'Commercial') {
    errors.propertyType = 'Please select Residential or Commercial.';
  }

  if (!values.serviceNeeded.trim()) {
    errors.serviceNeeded = 'Please select the service you need.';
  }

  if (values.message.trim().length < 10) {
    errors.message =
      'Please include a brief note about your roof or project (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildWeb3FormsPayload(
  values: EstimateFormValues,
  config: { accessKey: string; subject: string; fromName: string }
): Web3FormsPayload {
  return {
    access_key: config.accessKey,
    subject: config.subject,
    from_name: config.fromName,
    name: values.fullName.trim(),
    phone: values.phone.trim(),
    email: values.email.trim(),
    property_type: values.propertyType,
    service_needed: values.serviceNeeded.trim(),
    message: values.message.trim(),
    botcheck: false,
  };
}

export function buildGoogleMapsEmbedUrl(addressQuery: string): string {
  const params = new URLSearchParams({
    q: addressQuery,
    t: '',
    z: '15',
    ie: 'UTF8',
    iwloc: '',
    output: 'embed',
  });
  return `https://maps.google.com/maps?${params.toString()}`;
}

export function filterProjectsByCategory(
  items: readonly GalleryItem[],
  category: GalleryCategory
): GalleryItem[] {
  if (category === 'All') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}
