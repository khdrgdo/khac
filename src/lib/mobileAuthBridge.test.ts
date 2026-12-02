import { test, beforeEach, afterEach } from 'node:test';
import { strictEqual } from 'node:assert';
function expect(actual: unknown) {
  return {
    toBe: (expected: unknown) => strictEqual(actual, expected),
    toBeNull: () => strictEqual(actual, null),
  };
}
import { rememberMobileRedirect, getMobileRedirect, clearMobileRedirect, buildMobileSessionLink, buildMobileFallbackLink, validateMobileRedirect } from './mobileAuthBridge';
const key = 'nexus_mobile_auth_redirect';
const ts = 'nexus_mobile_auth_redirect_ts';
const originalNow = Date.now;
function storage() { const m = new Map<string, string>(); return { getItem: (k:string) => m.get(k) ?? null, setItem:(k:string,v:string) => m.set(k,v), removeItem:(k:string) => m.delete(k), clear:() => m.clear() }; }
beforeEach(() => { Object.assign(globalThis, { sessionStorage: storage(), localStorage: storage() }); Date.now = () => 2_000_000; });
afterEach(() => { Date.now = originalNow; });
test('redirect stores the same timestamp in both stores', () => { rememberMobileRedirect('com.nexus.flutter://login-callback'); expect(sessionStorage.getItem(ts)).toBe('2000000'); expect(localStorage.getItem(ts)).toBe('2000000'); });
test('exactly 15 minutes remains fresh; older redirect clears both stores', () => { rememberMobileRedirect('com.nexus.flutter://login-callback'); Date.now = () => 2_900_000; expect(getMobileRedirect()).toBe('com.nexus.flutter://login-callback'); Date.now = () => 2_900_001; expect(getMobileRedirect()).toBeNull(); for (const s of [sessionStorage, localStorage]) { expect(s.getItem(key)).toBeNull(); expect(s.getItem(ts)).toBeNull(); } });
test('legacy stored value without timestamp expires', () => { sessionStorage.setItem(key, 'com.nexus.app://login-callback'); localStorage.setItem(key, 'com.nexus.app://login-callback'); expect(getMobileRedirect()).toBeNull(); expect(localStorage.getItem(key)).toBeNull(); });
test('new tab uses fresh local redirect', () => { rememberMobileRedirect('com.nexus.flutter://login-callback'); sessionStorage.clear(); expect(getMobileRedirect()).toBe('com.nexus.flutter://login-callback'); });
test('session storage retains priority with its own timestamp', () => { rememberMobileRedirect('com.nexus.app://login-callback'); localStorage.setItem(key, 'com.nexus.flutter://login-callback'); expect(getMobileRedirect()).toBe('com.nexus.app://login-callback'); });
test('clear removes redirects and timestamps from both stores', () => { rememberMobileRedirect('com.nexus.app://login-callback'); clearMobileRedirect(); for (const s of [sessionStorage, localStorage]) { expect(s.getItem(key)).toBeNull(); expect(s.getItem(ts)).toBeNull(); } });
test('strict redirect validation rejects untrusted callback extras', () => { for (const v of ['com.nexus.flutter://login-callback?x=1','com.nexus.app://login-callback#token', 'com.nexus.flutter://login-callback/', 'https://login-callback']) expect(validateMobileRedirect(v)).toBeNull(); });
test('intent, fallback and legacy contract remain unchanged', () => { const session = { access_token: 'test-access', refresh_token: 'test-refresh', expires_in: 3600, token_type: 'bearer' } as Parameters<typeof buildMobileSessionLink>[0]; const params = 'access_token=test-access&refresh_token=test-refresh&expires_in=3600&token_type=bearer'; expect(buildMobileSessionLink(session, 'com.nexus.flutter://login-callback')).toBe(`intent://login-callback?${params}#Intent;scheme=com.nexus.flutter;package=com.nexus.flutter;end`); expect(buildMobileFallbackLink(session, 'com.nexus.flutter://login-callback')).toBe(`com.nexus.flutter://login-callback#${params}`); expect(buildMobileSessionLink(session, 'com.nexus.app://login-callback')).toBe(`com.nexus.app://login-callback#${params}`); });
