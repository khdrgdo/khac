# Current fixes
- [x] Finish expiring mobile redirects and the global return-to-app card; redirect tests and signed-in browser checks passed (native app opening requires Android).
- [ ] Add website-only Google profile completion gating; blocked on phone storage choice because profiles has no phone column and schema changes are prohibited.
- [x] Create service-only ai_helper_usage table with no policies and collect GROQ_API_KEY securely.
- [ ] Implement mobile AI helper endpoint; blocked on approval for the supported website endpoint instead of a new Edge Function and the database-backed daily quota.
- [ ] Diagnose and fix editor/runtime issues and Lovable pre-publish warnings (user clarified these are not visible page errors).
- [ ] Correct notification loading, delivery, read and delete behavior.
- [ ] Correct admin material upload, persistence and download behavior.
- [ ] Address the three listed access-control findings without removing legitimate capabilities.
- [ ] Verify signed-in flows, apply required package update and commit changes.