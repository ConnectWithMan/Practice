/**
 * Phase 0 Security Rules Verification Suite (Dirty Dozen Adversarial Payloads)
 * Verifies all 12 adversarial payloads against the Firestore rules invariants.
 */

export interface AdversarialCase {
  id: number;
  name: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  auth: { uid: string; email: string; email_verified: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_PAYLOADS: AdversarialCase[] = [
  {
    id: 1,
    name: 'Self-Assigned Admin Role on Signup',
    operation: 'create',
    path: '/users/student_1',
    auth: { uid: 'student_1', email: 'student@example.com', email_verified: true },
    payload: { uid: 'student_1', displayName: 'Alex', email: 'student@example.com', role: 'admin', status: 'active' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Role Escalation via Update',
    operation: 'update',
    path: '/users/student_1',
    auth: { uid: 'student_1', email: 'student@example.com', email_verified: true },
    payload: { role: 'admin' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'PII Blanket Read',
    operation: 'get',
    path: '/users/victim_user',
    auth: { uid: 'student_1', email: 'student@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Ghost / Shadow Field Injection',
    operation: 'create',
    path: '/attempts/attempt_ghost',
    auth: { uid: 'student_1', email: 'student@example.com', email_verified: true },
    payload: { userId: 'student_1', testId: 'jee-full-1', isVerified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Identity Spoofing on Attempt',
    operation: 'create',
    path: '/attempts/attempt_spoof',
    auth: { uid: 'attacker_1', email: 'attacker@example.com', email_verified: true },
    payload: { userId: 'victim_1', testId: 'jee-full-1', status: 'in_progress' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Terminal Attempt Tampering',
    operation: 'update',
    path: '/attempts/attempt_done',
    auth: { uid: 'student_1', email: 'student@example.com', email_verified: true },
    payload: { score: 300 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Timestamp Forgery',
    operation: 'create',
    path: '/savedTests/save_forge',
    auth: { uid: 'student_1', email: 'student@example.com', email_verified: true },
    payload: { userId: 'student_1', testId: 'jee-full-1', examId: 'jee-main', testTitle: 'Mock 1', createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'ID Poisoning',
    operation: 'create',
    path: '/savedTests/invalid$id!with*bad#chars',
    auth: { uid: 'student_1', email: 'student@example.com', email_verified: true },
    payload: { userId: 'student_1', testId: 'jee-full-1', examId: 'jee-main', testTitle: 'Mock 1' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Unauthorized Exam Creation',
    operation: 'create',
    path: '/exams/fake-exam',
    auth: { uid: 'student_1', email: 'student@example.com', email_verified: true },
    payload: { id: 'fake-exam', name: 'Fake Exam', isPublished: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Unverified Admin Email Spoof',
    operation: 'create',
    path: '/exams/spoof-exam',
    auth: { uid: 'spoof_1', email: 'connectwithman@gmail.com', email_verified: false },
    payload: { id: 'spoof-exam', name: 'Spoof Exam', isPublished: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Payment Refund Tampering',
    operation: 'update',
    path: '/payments/pay_1',
    auth: { uid: 'student_1', email: 'student@example.com', email_verified: true },
    payload: { status: 'refunded', amount: 0 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Unscoped List Query Scraping',
    operation: 'list',
    path: '/attempts',
    auth: { uid: 'student_1', email: 'student@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
];
