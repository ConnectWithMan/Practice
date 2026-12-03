# Famral Practice — Firestore Security Specification

## 1. Data Invariants
1. **Strict RBAC & Anti-Privilege Escalation**: Only verified administrators (bootstrapped admin `connectwithman@gmail.com` with `email_verified == true` or entries in `/admins/{uid}`) may create, modify, or delete `/exams`, `/testSeries`, `/tests`, `/questions`, `/admins`, or update payment refund states and user roles.
2. **PII Isolation**: `/users/{userId}` and `/payments/{paymentId}` contain PII (`email`, `displayName`). Read/list access is strictly restricted to the owning user (`request.auth.uid == userId` / `resource.data.userId == request.auth.uid`) or verified administrators.
3. **Immutable Ownership & Timestamps**: `userId`, `uid`, and `createdAt` are strictly immutable after document creation. `createdAt == request.time` on create; `updatedAt == request.time` on create/update.
4. **Terminal State Locking**: Once a `TestAttempt` reaches `status == 'completed'` or a `PaymentRecord` reaches `status == 'refunded'`, non-admin users cannot alter the record.
5. **Path ID & Payload Boundary Hardening**: Every document ID path variable matches `^[a-zA-Z0-9_\-]+$` with max length 128, every string enforces `.size()` limits, every array enforces bounded `.size()` checks, and every write enforces `hasAll` + `hasOnly` (or `affectedKeys().hasOnly(...)` on update).

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Self-Assigned Admin Role on Signup**: Creating `/users/{uid}` with `role: "admin"`.
2. **Role Escalation via Update**: Updating `/users/{uid}` with `role: "admin"` as a student.
3. **PII Blanket Read**: Non-owner authenticated student calling `get` on `/users/otherUserId`.
4. **Ghost / Shadow Field Injection**: Creating `/attempts/{id}` with extra undocumented key `isVerified: true`.
5. **Identity Spoofing on Attempt**: Creating `/attempts/{id}` with `userId: "victim-uid"` while signed in as `"attacker-uid"`.
6. **Terminal Attempt Tampering**: Updating `/attempts/{id}` where existing `status == "completed"` to change `score` from `40` to `300`.
7. **Timestamp Forgery**: Creating `/savedTests/{id}` with a client-forged `createdAt` timestamp instead of `request.time`.
8. **ID Poisoning**: Creating `/savedTests/<200-char-invalid-id$!>` with invalid characters/oversized path ID.
9. **Unauthorized Exam Creation**: Non-admin student attempting to create a document in `/exams/fake-exam`.
10. **Unverified Admin Email Spoof**: Request with `email: "connectwithman@gmail.com"` and `email_verified: false` trying to write `/exams/jee-main`.
11. **Payment Refund Tampering**: Student updating `/payments/{id}` to `status: "refunded"` or altering `amount`.
12. **Unscoped List Query Scraping**: Student calling `list` on `/attempts` without restricting `userId == request.auth.uid`.
