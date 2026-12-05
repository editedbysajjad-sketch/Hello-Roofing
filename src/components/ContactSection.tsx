import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  User,
} from 'lucide-react';
import { BUSINESS_INFO, SERVICE_OPTIONS, WEB3FORMS_CONFIG } from '../data/business';
import {
  buildWeb3FormsPayload,
  formatPhoneDisplay,
  INITIAL_FORM_VALUES,
  validateEstimateForm,
  type EstimateFormErrors,
  type EstimateFormValues,
  type PropertyType,
} from '../utils/estimateForm';

interface ContactSectionProps {
  preselectedService: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ preselectedService }) => {
  const [values, setValues] = useState<EstimateFormValues>(INITIAL_FORM_VALUES);
  const [errors, setErrors] = useState<EstimateFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (!preselectedService) return;
    setValues((prev) => ({
      ...prev,
      serviceNeeded: preselectedService,
    }));
    setErrors((prev) => ({ ...prev, serviceNeeded: undefined }));
    setSubmitSuccess(false);
    setSubmitError(null);
  }, [preselectedService]);

  const handleFieldChange = (field: keyof EstimateFormValues, value: string) => {
    const nextValue = field === 'phone' ? formatPhoneDisplay(value) : value;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handlePropertyTypeChange = (propertyType: PropertyType) => {
    setValues((prev) => ({ ...prev, propertyType }));
    if (errors.propertyType) {
      setErrors((prev) => ({ ...prev, propertyType: undefined }));
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateEstimateForm(values);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setSubmitSuccess(false);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const payload = buildWeb3FormsPayload(values, WEB3FORMS_CONFIG);
      const response = await fetch(WEB3FORMS_CONFIG.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (!response.ok || !result?.success) {
        throw new Error(
          result?.message ||
            'We could not send your estimate request right now. Please try again or call us directly.'
        );
      }

      setSubmitSuccess(true);
      setValues(INITIAL_FORM_VALUES);
    } catch (error) {
      setSubmitSuccess(false);
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Unable to send your estimate request right now. Please try again or call (715) 760-1737.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmitAnother = () => {
    setSubmitSuccess(false);
    setSubmitError(null);
    setErrors({});
    setValues(INITIAL_FORM_VALUES);
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-0.5 w-8 bg-gold-500" aria-hidden="true" />
            <span className="text-sm font-semibold text-gold-700">Free Estimate &amp; Contact</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
            Ready to Protect Your Property?
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Tell us about your roof and schedule an honest, written estimate. Prefer to speak
            directly with our team? Call or email us using the contact details below.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-5 bg-surface border border-slate-200 rounded-md p-7 sm:p-8 space-y-6">
            <div>
              <h3 className="font-display text-xl font-bold text-navy-900">
                Contact {BUSINESS_INFO.name}
              </h3>
              <p className="text-sm text-slate-600 mt-1.5">
                Direct local service across River Falls and the St. Croix Valley.
              </p>
            </div>

            <div className="space-y-5 pt-2 border-t border-slate-200/90">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-md bg-navy-900 text-gold-400 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500">Phone Numbers</p>
                  <div className="mt-1 flex flex-col gap-1 tabular-nums">
                    <a
                      href={BUSINESS_INFO.primaryPhoneHref}
                      className="text-base font-bold text-navy-900 hover:text-gold-700 transition-colors"
                    >
                      {BUSINESS_INFO.primaryPhoneDisplay}{' '}
                      <span className="text-xs font-medium text-slate-500">(Primary)</span>
                    </a>
                    <a
                      href={BUSINESS_INFO.secondaryPhoneHref}
                      className="text-sm font-semibold text-slate-700 hover:text-navy-900 transition-colors"
                    >
                      {BUSINESS_INFO.secondaryPhoneDisplay}{' '}
                      <span className="text-xs font-normal text-slate-500">(Secondary)</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-md bg-navy-900 text-gold-400 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500">Email Address</p>
                  <a
                    href={BUSINESS_INFO.emailHref}
                    className="mt-1 inline-block text-base font-semibold text-navy-900 hover:text-gold-700 transition-colors break-all"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-md bg-navy-900 text-gold-400 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500">Office Address</p>
                  <p className="mt-1 text-sm sm:text-base text-slate-700 leading-relaxed">
                    {BUSINESS_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-md bg-navy-900 text-gold-400 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500">Business Hours</p>
                  <p className="mt-1 text-sm text-slate-700 tabular-nums">
                    {BUSINESS_INFO.hoursWeekdays}
                  </p>
                  <p className="text-sm text-slate-600">{BUSINESS_INFO.hoursWeekend}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-md bg-navy-900 text-gold-400 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500">Owner</p>
                  <p className="mt-1 text-sm sm:text-base font-semibold text-navy-900">
                    {BUSINESS_INFO.owner}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Web3Forms Free Estimate Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-md p-7 sm:p-9 shadow-xs">
            {submitSuccess ? (
              <div
                role="status"
                aria-live="polite"
                data-testid="estimate-confirmation"
                className="space-y-6 py-4"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-navy-900">
                      Estimate Request Received
                    </h3>
                    <p className="mt-2.5 text-base text-slate-700 leading-relaxed">
                      Thank you! Your free estimate request has been received. Troy and the Just
                      Roofs LLC team will contact you shortly.
                    </p>
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center gap-4">
                  <a
                    href={BUSINESS_INFO.primaryPhoneHref}
                    className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 text-sm font-semibold text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-md transition-colors whitespace-nowrap tabular-nums"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call {BUSINESS_INFO.primaryPhoneDisplay}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleSubmitAnother}
                    className="inline-flex items-center justify-center min-h-11 px-4 py-2.5 text-sm font-semibold text-navy-900 hover:text-gold-700 underline cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {submitError && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 p-4 rounded-md bg-red-50 border border-red-200 text-sm text-red-800"
                  >
                    <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">Unable to submit request</p>
                      <p className="mt-1">
                        {submitError} You can also reach us directly at{' '}
                        <a
                          href={BUSINESS_INFO.primaryPhoneHref}
                          className="font-semibold underline tabular-nums"
                        >
                          {BUSINESS_INFO.primaryPhoneDisplay}
                        </a>{' '}
                        or{' '}
                        <a href={BUSINESS_INFO.emailHref} className="font-semibold underline">
                          {BUSINESS_INFO.email}
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="estimate-full-name"
                      className="block text-sm font-semibold text-navy-900 mb-1.5"
                    >
                      Full Name <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="estimate-full-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      disabled={isSubmitting}
                      value={values.fullName}
                      onChange={(event) => handleFieldChange('fullName', event.target.value)}
                      placeholder="John Smith"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                      className={`w-full min-h-11 px-3.5 py-2.5 text-sm sm:text-base text-slate-900 bg-white border rounded-md transition-colors disabled:opacity-60 ${
                        errors.fullName
                          ? 'border-red-600 bg-red-50/40'
                          : 'border-slate-300 hover:border-slate-400 focus:border-navy-900'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="error-full-name"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="estimate-phone"
                      className="block text-sm font-semibold text-navy-900 mb-1.5"
                    >
                      Phone Number <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="estimate-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      disabled={isSubmitting}
                      value={values.phone}
                      onChange={(event) => handleFieldChange('phone', event.target.value)}
                      placeholder="(715) 555-0199"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      className={`w-full min-h-11 px-3.5 py-2.5 text-sm sm:text-base text-slate-900 bg-white border rounded-md tabular-nums transition-colors disabled:opacity-60 ${
                        errors.phone
                          ? 'border-red-600 bg-red-50/40'
                          : 'border-slate-300 hover:border-slate-400 focus:border-navy-900'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="error-phone"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="estimate-email"
                    className="block text-sm font-semibold text-navy-900 mb-1.5"
                  >
                    Email Address <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="estimate-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    disabled={isSubmitting}
                    value={values.email}
                    onChange={(event) => handleFieldChange('email', event.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`w-full min-h-11 px-3.5 py-2.5 text-sm sm:text-base text-slate-900 bg-white border rounded-md transition-colors disabled:opacity-60 ${
                      errors.email
                        ? 'border-red-600 bg-red-50/40'
                        : 'border-slate-300 hover:border-slate-400 focus:border-navy-900'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="error-email"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Property Type */}
                  <fieldset disabled={isSubmitting}>
                    <legend className="block text-sm font-semibold text-navy-900 mb-1.5">
                      Property Type <span className="text-red-700">*</span>
                    </legend>
                    <div className="grid grid-cols-2 gap-2.5">
                      {(['Residential', 'Commercial'] as const).map((type) => {
                        const checked = values.propertyType === type;
                        return (
                          <label
                            key={type}
                            className={`flex items-center justify-center gap-2 min-h-11 px-3 py-2 text-sm font-semibold border rounded-md cursor-pointer transition-colors ${
                              checked
                                ? 'bg-navy-900 text-white border-navy-900'
                                : 'bg-white text-slate-700 border-slate-300 hover:border-navy-900/40'
                            }`}
                          >
                            <input
                              type="radio"
                              name="propertyType"
                              value={type}
                              checked={checked}
                              onChange={() => handlePropertyTypeChange(type)}
                              className="sr-only"
                            />
                            <span>{type}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Service Needed */}
                  <div>
                    <label
                      htmlFor="estimate-service"
                      className="block text-sm font-semibold text-navy-900 mb-1.5"
                    >
                      Service Needed <span className="text-red-700">*</span>
                    </label>
                    <select
                      id="estimate-service"
                      name="serviceNeeded"
                      required
                      disabled={isSubmitting}
                      value={values.serviceNeeded}
                      onChange={(event) => handleFieldChange('serviceNeeded', event.target.value)}
                      aria-invalid={Boolean(errors.serviceNeeded)}
                      aria-describedby={errors.serviceNeeded ? 'error-service' : undefined}
                      className={`w-full min-h-11 px-3.5 py-2.5 text-sm sm:text-base text-slate-900 bg-white border rounded-md transition-colors disabled:opacity-60 ${
                        errors.serviceNeeded
                          ? 'border-red-600 bg-red-50/40'
                          : 'border-slate-300 hover:border-slate-400 focus:border-navy-900'
                      }`}
                    >
                      <option value="">Select a roofing service...</option>
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.serviceNeeded && (
                      <p
                        id="error-service"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.serviceNeeded}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="estimate-message"
                    className="block text-sm font-semibold text-navy-900 mb-1.5"
                  >
                    Message <span className="text-red-700">*</span>
                  </label>
                  <textarea
                    id="estimate-message"
                    name="message"
                    rows={4}
                    required
                    disabled={isSubmitting}
                    value={values.message}
                    onChange={(event) => handleFieldChange('message', event.target.value)}
                    placeholder="Share a few details about your roof (approximate age, storm damage, shingle or metal preference, or best time to reach you)."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    className={`w-full px-3.5 py-2.5 text-sm sm:text-base text-slate-900 bg-white border rounded-md transition-colors resize-y disabled:opacity-60 ${
                      errors.message
                        ? 'border-red-600 bg-red-50/40'
                        : 'border-slate-300 hover:border-slate-400 focus:border-navy-900'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="error-message"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-1 space-y-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-12 px-8 py-3.5 text-base font-semibold text-navy-950 bg-gold-500 hover:bg-gold-400 rounded-md transition-colors cursor-pointer shadow-xs disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                        <span>Sending Request...</span>
                      </>
                    ) : (
                      <span>Request My Free Estimate</span>
                    )}
                  </button>

                  <p className="text-xs text-slate-500 leading-relaxed">
                    Free, no-obligation estimates across River Falls and the St. Croix Valley. For
                    immediate assistance, call{' '}
                    <a
                      href={BUSINESS_INFO.primaryPhoneHref}
                      className="font-semibold text-navy-900 underline tabular-nums"
                    >
                      {BUSINESS_INFO.primaryPhoneDisplay}
                    </a>{' '}
                    during business hours.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
