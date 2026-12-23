# InsurerPortal v2: Module Guide

Ye file 15 modules ki poori guide hai. Har module ek alag kaam hai, jise ek developer
ek-ek karke complete karega. Har module ke liye: kya karna hai, legacy kaunse pages
dekhne hain, naya route kya hoga, aur kab "done" maana jayega.

**Source of truth:** purana project `InsurerPortal/` (ASP.NET WebForms). Wahan ke `.aspx`
aur `.aspx.cs` dono padhna zaroori hai. Behaviour same rehna chahiye.

---

## 1. Module list

| # | Module | Feature folder | Route | Status |
|---|---|---|---|---|
| 1 | Auth and Login | `features/auth` | `/login` | UI done (dummy) |
| 2 | Dashboard and Welcome | `features/dashboard` | `/dashboard` | UI done (dummy) |
| 3 | Account | `features/account` | `/account/contact-details`, `/account/change-password` | Pending |
| 4 | Policies | `features/policies` | `/policies/enrollment-status` | Pending |
| 5 | Claims (Status and Audit) | `features/claims` | `/claims/status`, `/claims/audit` | Status UI done (dummy), Audit pending |
| 6 | Claims Approval and Settlement | `features/claims-approval` | `/cashless/claims-approval` | Pending |
| 7 | Pre-Auth | `features/pre-auth` | `/pre-auth/status`, `/pre-auth/approval` | Pending |
| 8 | Cashless | `features/cashless` | `/cashless/...` | Pending |
| 9 | Network Hospitals | `features/hospitals` | `/hospitals` | Pending |
| 10 | Documents | `features/documents` | (claim aur policy ke andar) | Pending |
| 11 | Reports and MIS | `features/reports` | `/claims/reports` | Pending |
| 12 | Agent Portal | `features/agent-portal` | `/agent/...` | Pending |
| 13 | Direct Office Portal | `features/direct-office` | `/do/...` | Pending |
| 14 | MP Power Portal | `features/mp-power` | `/mp-power/...` | Pending |
| 15 | LIC and LIC HO | `features/lic` | `/lic/...` | Pending |

Note: feature folders sirf tab banaye jayein jab us module par kaam shuru ho.

---

## 2. Har module ka kaam ka tareeka

Har module ke liye yahi order follow karein:

1. **Legacy padho.** Module ke `.aspx` aur `.aspx.cs` dono padho. Business rules,
   validation aur stored procedure names note karo.
2. **Plan likho.** Kaunsi screens, kaunsi API calls, kaunsi files. Ek chhota note.
3. **Backend pehle (jab API ready ho).** Domain model, Application use case,
   Infrastructure stored procedure call, Api controller aur DTO.
4. **Frontend core API.** `core/api/endpoints.ts` mein URL add karo.
5. **Feature UI.** Feature folder mein page, components, data. Dummy data se shuru karo.
6. **Route aur menu.** `app/router/index.tsx` mein route, `app/layouts/menu.ts` mein menu item.
7. **Test.** Typecheck, build, aur module ke important flows ke tests.
8. **Browser check.** Page sidebar ke saath sahi load ho, aur legacy jaisa behaviour ho.

---

## 3. Module details

### Module 1: Auth and Login
- **Legacy pages:** `Login.aspx`, `InsurerLogin.aspx`, `AgentLogin.aspx`, `mppowerlogin.aspx`, `CaptchaImage.aspx`
- **Kaam:** login ID aur password, captcha, portal ke hisaab se login, logout.
- **Status:** UI done (dummy session). Real API aur JWT abhi nahi.
- **Pending:** backend login API, JWT, portal type ke hisaab se redirect, captcha server-side.
- **Done jab:** real login kaam kare, session token se chale, captcha server par verify ho.

### Module 2: Dashboard and Welcome
- **Legacy pages:** `Welcome.aspx` (sab portals), `Index.aspx`, `Default.aspx`
- **Kaam:** welcome message, user ka naam aur group, portal ke hisaab se summary.
- **Status:** UI done (welcome text only).
- **Pending:** portal wise summary cards (sirf zaroorat ho to), real data.
- **Done jab:** har portal ka welcome sahi dikhe.

### Module 3: Account
- **Legacy pages:** `InsurerPages/UpdateContactDetails.aspx`, `InsurerPages/ChangePassword.aspx`, `AgentPages/AgUpdateContactDetails.aspx`, `DOPages/DoUpdateContactDetails.aspx`, `LICHO/ChangePassword.aspx`
- **Kaam:** contact details update, password change.
- **Route:** `/account/contact-details`, `/account/change-password`
- **Done jab:** validation legacy jaisa ho, password policy match ho, save ke baad success message aaye.

### Module 4: Policies
- **Legacy pages:** `InsurerPages/PolEnrSts.aspx`, `InsurerPages/PolicyDetail.aspx`, `InsurerPages/DedDetails.aspx`, `InsurerPages/policycopyrdl.aspx`, `AgentPages/PolicyDueforRenewal.aspx`, `Ecard` pages
- **Kaam:** policy enrollment status, policy detail, deductions, policy copy, renewal list, e-card.
- **Route:** `/policies/enrollment-status`
- **Done jab:** search, detail aur e-card legacy ke jaise kaam karein.

### Module 5: Claims (Status and Audit)
- **Legacy pages:** `InsurerPages/ClaimStatus.aspx`, `InsurerPages/ClaimStatusAudit.aspx`, `InsurerPages/frmAuditClaims.aspx`, `ClaimBenefitDetail.aspx`, `InsurerPages/QueryDetails.aspx`
- **Kaam:** claim list aur filters, claim status, audit trail, query details.
- **Route:** `/claims/status` (UI done, dummy), `/claims/audit` (pending)
- **Done jab:** filters legacy jaise ho, claim detail aur audit trail sahi dikhe.

### Module 6: Claims Approval and Settlement
- **Legacy pages:** `InsurerPages/ICClaimsApproval.aspx`, `InsurerPages/IC_ClaimApproval.aspx`, `InsurerPages/ClaimApprovalSheet.aspx`, `InsurerPages/settlementLetter.aspx`, `InsurerPages/UpdateRemarks.aspx`
- **Kaam:** IC approval list, approval sheet, remarks, settlement letter.
- **Route:** `/cashless/claims-approval`
- **Done jab:** approve, reject, remarks save aur settlement letter print sahi ho.

### Module 7: Pre-Auth
- **Legacy pages:** `InsurerPages/PreAuthSts.aspx`, `InsurerPages/PreAuthforApproval.aspx`, `InsurerPages/NewIndiaPreAuthSts.aspx`, `AgentPages/AgPreAuthSts.aspx`
- **Kaam:** pre-auth status list, approval.
- **Route:** `/pre-auth/status`, `/pre-auth/approval`
- **Done jab:** status aur approval flow legacy jaisa ho.

### Module 8: Cashless
- **Legacy pages:** `InsurerPages/CashlessICApproval.aspx`
- **Kaam:** cashless IC approval.
- **Route:** `/cashless/...`
- **Note:** Module 6 aur 8 ka overlap check karna zaroori hai. Legacy behaviour dekh kar decide karein.
- **Done jab:** cashless approval legacy jaisa chale.

### Module 9: Network Hospitals
- **Legacy pages:** `InsurerPages/NetworkHosp.aspx`, `AgentPages/AgNetworkHosp.aspx`, `DOPages/DoNetworkHosp.aspx`, `MPPOWER/NetworkHosp.aspx`, `MPPOWER/ReqHospDetails.aspx`
- **Kaam:** hospital search, hospital request details.
- **Route:** `/hospitals`
- **Done jab:** search aur request details sahi chalein.

### Module 10: Documents
- **Legacy pages:** `InsurerPages/ViewClaimDoc.aspx`, `InsurerPages/ViewPolDoc.aspx`, `InsurerPages/ViewDocuments.aspx`, `InsurerPages/ViewOtherDocs.aspx`, `InsurerPages/InvPaparDocs.aspx`, `frm_Viewdocument.aspx`
- **Kaam:** claim aur policy documents dekhna, export.
- **Route:** claim aur policy pages ke andar (alag route nahi)
- **Done jab:** documents open aur download ho sakein.

### Module 11: Reports and MIS
- **Legacy pages:** `MisallReports.aspx`, `GetReport.aspx`, `Report/GetReport.aspx`, `InsurerPages/ReportTest.aspx`, `MPPOWER/KPIMatrixDashboard.aspx`
- **Kaam:** MIS reports, export.
- **Route:** `/claims/reports`
- **Done jab:** report filters aur export legacy jaise hon.

### Module 12: Agent Portal
- **Legacy pages:** `AgentPages/*` (Welcome, ClaimStatus, PolEnrSts, PolicyDetail, PreAuthSts, NetworkHosp, UpdateContactDetails, ViewClaimDoc, ViewPolDoc)
- **Kaam:** agent ke liye alag view. Zyadatar pages dusre modules ke hi hain, lekin agent ke role ke saath.
- **Route:** `/agent/...`
- **Done jab:** agent login par sirf allowed pages dikhen.

### Module 13: Direct Office Portal
- **Legacy pages:** `DOPages/*` (Welcome, ClaimStatus, PolEnrSts, PolicyDetail, PreAuthSts, NetworkHosp, UpdateContactDetails, ViewClaimDoc, ViewPolDoc)
- **Kaam:** DO ke liye alag view. Agent portal jaisa hi structure.
- **Route:** `/do/...`
- **Done jab:** DO login par sirf allowed pages dikhen.

### Module 14: MP Power Portal
- **Legacy pages:** `MPPOWER/*` (ClaimStatus, ClaimDetails, PreAuthSts, NetworkHosp, AuditTrail, Ecard, EligibilityDocument, KPIMatrixDashboard, MIMS1002Report, ReferenceCenter, IC_ClaimApproval)
- **Kaam:** MP Power ka alag portal. Kayi pages doosre modules se related hain.
- **Route:** `/mp-power/...`
- **Done jab:** MP Power ke pages legacy jaise chalein.

### Module 15: LIC and LIC HO
- **Legacy pages:** `LIC/*`, `LICHO/*`, aur root ke `LIC*.aspx` (LICClaimStatus, LICClaimSupport, LICFileMovement, LICCLADCLTR, LICPaymentLetter, LICE-Card, etc.)
- **Kaam:** LIC claim intimation, claim status, file movement, LIC HO ke dashboards, query upload, doctor sheet, investigation report.
- **Route:** `/lic/...`
- **Note:** ye sabse bada module hai. Isse do sub-modules mein todna (LIC aur LIC HO) behtar ho sakta hai.
- **Done jab:** LIC aur LIC HO ke main flows legacy jaise chalein.

---

## 4. Definition of Done (har module ke liye)

- [ ] Legacy `.aspx` aur `.aspx.cs` padhe gaye, business rules note hue.
- [ ] Backend API ready ho (ya dummy data se UI ban chuka ho).
- [ ] Feature folder: pages, components, data alag.
- [ ] Route `app/router/index.tsx` mein aur menu `app/layouts/menu.ts` mein.
- [ ] Typecheck, build aur tests pass.
- [ ] Browser mein sidebar ke saath page load hota hai.
- [ ] Legacy ke saath behaviour compare kiya gaya.
- [ ] Git commit `type(scope): description` format mein.

---

## 5. Rules (CLAUDE.md aur ARCHITECTURE.md se)

- Purana `InsurerPortal/` folder kabhi change nahi hoga.
- Stored procedure ya DB schema change bina approval ke nahi.
- Hardcoded user ya email list code mein nahi.
- Secrets repo mein nahi.
- Feature sirf apne `index.ts` se bahar expose kare.
- Khaali placeholder folders nahi banane.
