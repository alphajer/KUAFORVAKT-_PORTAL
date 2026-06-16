// PHASE 1.1: OTP Service Tests
import { describe, it, expect } from 'vitest';
import { generateOtp, hashOtp, validatePhone, normalizePhone } from '../../src/lib/server/auth/utils/token';

describe('1.1 OTP Service Tests', () => {
	it('generateOtp() returns 6 digits', () => {
		const otp = generateOtp();
		expect(otp).toMatch(/^\d{6}$/);
		expect(otp.length).toBe(6);
	});

	it('generateOtp() generates unique codes', () => {
		const codes = new Set(Array.from({ length: 100 }, () => generateOtp()));
		expect(codes.size).toBe(100); // all unique
	});

	it('hashOtp() returns SHA256 hash (64 chars)', () => {
		const hash = hashOtp('123456');
		expect(hash).toHaveLength(64); // SHA256 hex
		expect(hash).toMatch(/^[a-f0-9]{64}$/);
	});

	it('hashOtp() is deterministic', () => {
		const hash1 = hashOtp('123456');
		const hash2 = hashOtp('123456');
		expect(hash1).toBe(hash2);
	});

	it('validatePhone() accepts valid Turkish mobile formats', () => {
		// 5xxxxxxxxx format (no leading 0) - only format accepted
		expect(validatePhone('5321234567')).toBe(true);
		// With spaces/dashes
		expect(validatePhone('532 123 4567')).toBe(true);
		expect(validatePhone('532-123-4567')).toBe(true);
	});

	it('validatePhone() rejects invalid formats', () => {
		// Too short
		expect(validatePhone('532123456')).toBe(false);
		// Doesn't start with 5
		expect(validatePhone('1234567890')).toBe(false);
		// Landline
		expect(validatePhone('2121234567')).toBe(false);
		// Empty
		expect(validatePhone('')).toBe(false);
	});

	it('normalizePhone() removes leading zero', () => {
		expect(normalizePhone('05321234567')).toBe('5321234567');
	});

	it('normalizePhone() does NOT handle +90 prefix (use normalizePhone separately)', () => {
		// Note: normalizePhone only removes leading 0, +90 must be handled before calling
		expect(normalizePhone('+905321234567')).toBe('+905321234567');
	});

	it('normalizePhone() removes spaces and dashes', () => {
		expect(normalizePhone('532 123 4567')).toBe('5321234567');
		expect(normalizePhone('532-123-4567')).toBe('5321234567');
	});

	it('normalizePhone() keeps5xxxxxxxxx format intact', () => {
		expect(normalizePhone('5321234567')).toBe('5321234567');
	});
});
