import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Phone } from "lucide-react";
import {
  SERVICE_OPTIONS,
  buildWeb3FormsPayload,
  hasValidationErrors,
  validateLeadForm,
  type LeadFormErrors,
  type LeadFormValues,
  type ServiceOption,
} from "../utils/leadForm";

interface LeadFormCardProps {
  companyName: string;
  cityArea: string;
  phoneDisplay: string;
  phoneHref: string;
  web3formsKey: string;
  formValues: LeadFormValues;
  onChangeValues: React.Dispatch<React.SetStateAction<LeadFormValues>>;
  submitStatus: "idle" | "submitting" | "success" | "error";
  onChangeStatus: React.Dispatch<
    React.SetStateAction<"idle" | "submitting" | "success" | "error">
  >;
}

export function LeadFormCard({
  companyName,
  cityArea,
  phoneDisplay,
  phoneHref,
  web3formsKey,
  formValues,
  onChangeValues,
  submitStatus,
  onChangeStatus,
}: LeadFormCardProps) {
  const [fieldErrors, setFieldErrors] = useState<LeadFormErrors>({});
  const [errorMessage, setErrorMessage] = useState("");

  const handleFieldChange = <K extends keyof LeadFormValues>(
    field: K,
    value: LeadFormValues[K]
  ) => {
    onChangeValues((prev) => ({ ...prev, [field]: value }));
    if (field === "name" || field === "phone" || field === "address") {
      const errorKey: keyof LeadFormErrors = field;
      setFieldErrors((prev) => {
        if (!prev[errorKey]) return prev;
        const next = { ...prev };
        delete next[errorKey];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (formValues.botcheck) {
      return;
    }

    const errors = validateLeadForm(formValues);
    if (hasValidationErrors(errors)) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    onChangeStatus("submitting");
    setErrorMessage("");

    try {
      const payload = buildWeb3FormsPayload(formValues, {
        web3formsKey,
        companyName,
      });

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        onChangeStatus("success");
        onChangeValues({
          name: "",
          phone: "",
          address: "",
          service: "Free Roof Inspection",
          botcheck: false,
        });
      } else {
        onChangeStatus("error");
        setErrorMessage(
          result?.message ||
            "We couldn't submit your request online right now."
        );
      }
    } catch {
      onChangeStatus("error");
      setErrorMessage(
        "Unable to connect right now. Please call us directly for immediate help."
      );
    }
  };

  return (
    <div
      id="inspection-form"
      className="scroll-mt-24 overflow-hidden rounded-xl border border-slate-200/90 bg-white text-slate-900 shadow-2xl"
    >
      <div className="h-1.5 w-full bg-[#0266B3]" aria-hidden="true" />
      <div className="p-6 sm:p-7">
        <div className="border-b border-slate-100 pb-4">
          <h2 className="text-xl font-bold tracking-tight text-[#0B2545] sm:text-2xl">
            Request Your Free Roof Inspection
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            We call back within 24 hours. No spam.
          </p>
        </div>

        {submitStatus === "success" ? (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50 p-5 text-emerald-950"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-base font-bold text-emerald-900">
                  Request Received! We&apos;ll call you shortly.
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-emerald-800">
                  Need urgent help? Call us directly at{" "}
                  <a
                    href={phoneHref}
                    className="font-bold underline decoration-emerald-700/60 underline-offset-2 hover:text-emerald-950"
                  >
                    {phoneDisplay}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => onChangeStatus("idle")}
                  className="mt-4 inline-flex items-center text-xs font-semibold text-emerald-800 underline underline-offset-2 hover:text-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                >
                  Submit another inspection request
                </button>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            {/* Hidden Web3Forms Botcheck Honeypot */}
            <input
              type="checkbox"
              name="botcheck"
              checked={formValues.botcheck}
              onChange={(e) => handleFieldChange("botcheck", e.target.checked)}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <div>
              <label
                htmlFor="lead-name"
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Full Name <span className="text-[#DC2626]">*</span>
              </label>
              <input
                id="lead-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="John Smith"
                value={formValues.name}
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldErrors.name ? "lead-name-error" : undefined}
                onChange={(e) => handleFieldChange("name", e.target.value)}
                className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                  fieldErrors.name
                    ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                    : "border-slate-300 focus:border-[#0266B3] focus:ring-[#0266B3]/20"
                }`}
              />
              {fieldErrors.name && (
                <p
                  id="lead-name-error"
                  role="alert"
                  className="mt-1 text-xs font-medium text-red-700"
                >
                  {fieldErrors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="lead-phone"
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Phone Number <span className="text-[#DC2626]">*</span>
              </label>
              <input
                id="lead-phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="(214) 555-0199"
                value={formValues.phone}
                aria-invalid={Boolean(fieldErrors.phone)}
                aria-describedby={
                  fieldErrors.phone ? "lead-phone-error" : undefined
                }
                onChange={(e) => handleFieldChange("phone", e.target.value)}
                className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm tabular-nums text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                  fieldErrors.phone
                    ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                    : "border-slate-300 focus:border-[#0266B3] focus:ring-[#0266B3]/20"
                }`}
              />
              {fieldErrors.phone && (
                <p
                  id="lead-phone-error"
                  role="alert"
                  className="mt-1 text-xs font-medium text-red-700"
                >
                  {fieldErrors.phone}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="lead-address"
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Property Street Address or ZIP{" "}
                <span className="text-[#DC2626]">*</span>
              </label>
              <input
                id="lead-address"
                name="address"
                type="text"
                required
                autoComplete="street-address"
                placeholder="919 N Bishop Ave or 75208"
                value={formValues.address}
                aria-invalid={Boolean(fieldErrors.address)}
                aria-describedby={
                  fieldErrors.address ? "lead-address-error" : undefined
                }
                onChange={(e) => handleFieldChange("address", e.target.value)}
                className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                  fieldErrors.address
                    ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                    : "border-slate-300 focus:border-[#0266B3] focus:ring-[#0266B3]/20"
                }`}
              />
              {fieldErrors.address && (
                <p
                  id="lead-address-error"
                  role="alert"
                  className="mt-1 text-xs font-medium text-red-700"
                >
                  {fieldErrors.address}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="lead-service"
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                What Do You Need Help With?
              </label>
              <select
                id="lead-service"
                name="service"
                value={formValues.service}
                onChange={(e) =>
                  handleFieldChange("service", e.target.value as ServiceOption)
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 transition-colors focus:border-[#0266B3] focus:outline-none focus:ring-2 focus:ring-[#0266B3]/20"
              >
                {SERVICE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            {submitStatus === "error" && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-900"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-red-600"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold">{errorMessage}</p>
                    <p className="mt-1 text-xs leading-relaxed text-red-800">
                      Call our Dallas office directly at{" "}
                      <a
                        href={phoneHref}
                        className="inline-flex items-center gap-1 font-bold underline underline-offset-2"
                      >
                        <Phone className="h-3 w-3" aria-hidden="true" />
                        {phoneDisplay}
                      </a>
                      .
                    </p>
                  </div>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={submitStatus === "submitting"}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-5 py-3.5 text-base font-bold text-white shadow-sm transition-colors duration-150 hover:bg-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] disabled:cursor-not-allowed disabled:opacity-75"
            >
              {submitStatus === "submitting" ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                  <span>Sending Request...</span>
                </>
              ) : (
                <span>Get My Free Inspection</span>
              )}
            </button>

            <p className="text-center text-xs text-slate-500">
              Serving {cityArea} · Photo-documented written estimates
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
