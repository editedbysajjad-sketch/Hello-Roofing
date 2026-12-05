import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGoogleMapsEmbedUrl,
  buildWeb3FormsPayload,
  filterProjectsByCategory,
  formatPhoneDisplay,
  INITIAL_FORM_VALUES,
  validateEstimateForm,
} from './estimateForm';
import { BUSINESS_INFO, GALLERY_ITEMS, WEB3FORMS_CONFIG } from '../data/business';

test('validateEstimateForm rejects empty form with explicit per-field errors', () => {
  const result = validateEstimateForm(INITIAL_FORM_VALUES);
  assert.equal(result.isValid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.email);
  assert.ok(result.errors.serviceNeeded);
  assert.ok(result.errors.message);
});

test('validateEstimateForm rejects malformed email and short phone number', () => {
  const result = validateEstimateForm({
    fullName: 'Jane Miller',
    phone: '715-555',
    email: 'jane-at-home',
    propertyType: 'Residential',
    serviceNeeded: 'Roof Replacement',
    message: 'Need a quote for our 2-story home roof in River Falls.',
  });
  assert.equal(result.isValid, false);
  assert.equal(result.errors.fullName, undefined);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.email);
  assert.equal(result.errors.serviceNeeded, undefined);
  assert.equal(result.errors.message, undefined);
});

test('validateEstimateForm accepts complete valid submission', () => {
  const result = validateEstimateForm({
    fullName: 'Mark Peterson',
    phone: '(715) 555-0192',
    email: 'mark.peterson@example.com',
    propertyType: 'Commercial',
    serviceNeeded: 'Roof Inspections & Insurance',
    message: 'Looking for a thorough roof inspection after recent hail.',
  });
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('formatPhoneDisplay formats US 10-digit numbers cleanly', () => {
  assert.equal(formatPhoneDisplay('7157601737'), '(715) 760-1737');
  assert.equal(formatPhoneDisplay('715760'), '(715) 760');
  assert.equal(formatPhoneDisplay('715'), '(715');
  assert.equal(formatPhoneDisplay(''), '');
});

test('buildWeb3FormsPayload formats live Web3Forms POST JSON payload accurately', () => {
  const payload = buildWeb3FormsPayload(
    {
      fullName: '  Sarah Olson  ',
      phone: '(715) 555-0148',
      email: ' sarah@example.com ',
      propertyType: 'Residential',
      serviceNeeded: 'Roof Repairs',
      message: '  Leak near chimney flashing on north slope.  ',
    },
    WEB3FORMS_CONFIG
  );

  assert.equal(payload.access_key, '42fd7fb6-9369-4d36-b9d1-4a3bda0f27d8');
  assert.equal(payload.subject, 'New Free Estimate Request - Just Roofs LLC');
  assert.equal(payload.name, 'Sarah Olson');
  assert.equal(payload.email, 'sarah@example.com');
  assert.equal(payload.property_type, 'Residential');
  assert.equal(payload.service_needed, 'Roof Repairs');
  assert.equal(payload.message, 'Leak near chimney flashing on north slope.');
  assert.equal(payload.botcheck, false);
});

test('buildGoogleMapsEmbedUrl returns standard free Google Maps iframe URL centered on office address', () => {
  const url = buildGoogleMapsEmbedUrl(BUSINESS_INFO.mapAddressQuery);
  assert.ok(url.startsWith('https://maps.google.com/maps?'));
  assert.ok(url.includes('output=embed'));
  assert.ok(url.includes('z=15'));
  assert.ok(url.includes('1407+Riverside+Dr') || url.includes('1407%20Riverside%20Dr'));
  assert.ok(url.includes('River+Falls') || url.includes('River%20Falls'));
});

test('filterProjectsByCategory filters real company projects accurately', () => {
  const all = filterProjectsByCategory(GALLERY_ITEMS, 'All');
  assert.equal(all.length, 6);

  const newBuild = filterProjectsByCategory(GALLERY_ITEMS, 'New Construction');
  assert.equal(newBuild.length, 1);
  assert.equal(newBuild[0].id, 'new-construction-roofing');
});
