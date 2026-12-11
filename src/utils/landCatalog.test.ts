import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LAND_PARCELS,
  filterLandsByCategory,
  searchLands,
  calculateTotalLandPrice,
  formatCurrency,
  validateInquiryForm,
  type InquiryFormData,
} from './landCatalog';

test('filterLandsByCategory returns all parcels for All and filters specific category', () => {
  const all = filterLandsByCategory(LAND_PARCELS, 'All');
  assert.equal(all.length, LAND_PARCELS.length);

  const commercial = filterLandsByCategory(LAND_PARCELS, 'Commercial');
  assert.equal(commercial.length, 1);
  assert.equal(commercial[0].category, 'Commercial');

  const residential = filterLandsByCategory(LAND_PARCELS, 'Residential');
  assert.equal(residential.length, 2);
});

test('searchLands matches by name, location, and category case-insensitively', () => {
  const coastalMatches = searchLands(LAND_PARCELS, 'coastal');
  assert.equal(coastalMatches.length, 1);
  assert.equal(coastalMatches[0].id, 'solaris-coastal-headland');

  const colomboMatches = searchLands(LAND_PARCELS, 'Colombo');
  assert.equal(colomboMatches.length, 2);

  const emptyMatches = searchLands(LAND_PARCELS, '   ');
  assert.equal(emptyMatches.length, LAND_PARCELS.length);
});

test('calculateTotalLandPrice and formatCurrency compute accurate totals', () => {
  assert.equal(calculateTotalLandPrice(28, 18500), 518000);
  assert.equal(calculateTotalLandPrice(0, 18500), 0);
  assert.equal(calculateTotalLandPrice(-5, 1000), 0);
  assert.equal(formatCurrency(518000), '$518,000');
});

test('validateInquiryForm catches missing or malformed fields and accepts valid data', () => {
  const invalid: InquiryFormData = {
    fullName: '',
    email: 'not-an-email',
    phone: '123',
    landType: '',
    preferredLocation: '',
    budgetRange: '',
    message: '',
    mode: 'visit',
    preferredDate: '',
  };

  const invalidResult = validateInquiryForm(invalid);
  assert.equal(invalidResult.valid, false);
  assert.ok(invalidResult.errors.fullName);
  assert.ok(invalidResult.errors.email);
  assert.ok(invalidResult.errors.phone);
  assert.ok(invalidResult.errors.landType);
  assert.ok(invalidResult.errors.preferredDate);

  const valid: InquiryFormData = {
    fullName: 'Aarav Senanayake',
    email: 'aarav@example.com',
    phone: '+94 77 450 8821',
    landType: 'Investment Land',
    preferredLocation: 'Central Highlands',
    budgetRange: '$1M - $3M',
    message: 'Interested in private ridge tour.',
    mode: 'inquiry',
  };

  const validResult = validateInquiryForm(valid);
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});
