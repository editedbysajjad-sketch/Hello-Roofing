import test from "node:test";
import assert from "node:assert/strict";
import {
  buildWeb3FormsPayload,
  filterProjectsByCategory,
  hasValidationErrors,
  isValidUsPhone,
  validateLeadForm,
  type LeadFormValues,
  type ProjectItem,
} from "./leadForm";

test("isValidUsPhone accepts standard 10-digit and 11-digit US numbers", () => {
  assert.equal(isValidUsPhone("(214) 893-5693"), true);
  assert.equal(isValidUsPhone("2148935693"), true);
  assert.equal(isValidUsPhone("+1 214-893-5693"), true);
  assert.equal(isValidUsPhone("214-893"), false);
  assert.equal(isValidUsPhone("abc"), false);
  assert.equal(isValidUsPhone("22148935693"), false);
});

test("validateLeadForm catches missing or short required fields", () => {
  const empty: LeadFormValues = {
    name: " ",
    phone: "12345",
    address: "75",
    service: "Free Roof Inspection",
    botcheck: false,
  };

  const errors = validateLeadForm(empty);
  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.name);
  assert.ok(errors.phone);
  assert.ok(errors.address);
});

test("validateLeadForm passes for valid Dallas lead submission", () => {
  const valid: LeadFormValues = {
    name: "Ruth G.",
    phone: "(214) 555-0199",
    address: "75208",
    service: "Storm / Hail Damage",
    botcheck: false,
  };

  const errors = validateLeadForm(valid);
  assert.equal(hasValidationErrors(errors), false);
});

test("buildWeb3FormsPayload trims inputs and preserves Web3Forms metadata", () => {
  const payload = buildWeb3FormsPayload(
    {
      name: "  Emily S.  ",
      phone: "  (214) 555-0142 ",
      address: "  919 N Bishop Ave, Dallas  ",
      service: "Roof Leak Repair",
      botcheck: false,
    },
    {
      web3formsKey: "TEST_KEY_123",
      companyName: "Hello Roofing",
    }
  );

  assert.deepEqual(payload, {
    access_key: "TEST_KEY_123",
    subject: "New Roof Inspection Lead from Website",
    from_name: "Hello Roofing",
    botcheck: false,
    name: "Emily S.",
    phone: "(214) 555-0142",
    property_address: "919 N Bishop Ave, Dallas",
    service_needed: "Roof Leak Repair",
  });
});

test("filterProjectsByCategory returns all items or narrows to selected category", () => {
  const sample: ProjectItem[] = [
    {
      id: "1",
      title: "Tile Roof",
      neighborhood: "Oak Cliff",
      category: "Tile Roofing",
      scope: "Full tile roof",
      imageSrc: "/a.png",
      alt: "Tile",
    },
    {
      id: "2",
      title: "Shingle Roof",
      neighborhood: "Lakewood",
      category: "Shingle & Slate",
      scope: "Architectural shingles",
      imageSrc: "/b.png",
      alt: "Shingle",
    },
  ];

  assert.equal(filterProjectsByCategory(sample, "All Work").length, 2);
  assert.equal(filterProjectsByCategory(sample, "Tile Roofing").length, 1);
  assert.equal(filterProjectsByCategory(sample, "Tile Roofing")[0].id, "1");
  assert.equal(filterProjectsByCategory(sample, "Patio Covers").length, 0);
});
