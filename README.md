# Shorefield SPTW (Permit To Work)

Online version of the **Shorefield Permit To Work (SPTW) Form** (SF/IMS/PR/74/F-1 Rev.3).

- **Subcon form:** https://irmanssb.github.io/SPTW/ (share this link or a QR code of it)
- **Signing / hand-back page:** `sign.html?k=…`. The link arrives by email and WhatsApp; nobody types it.

## How it works (v2)
1. **Apply.** The subcon fills in the form, signs (finger, uploaded image, or a signature saved on their phone) and taps **Send**. The permit is added to the **SPTW Register** Google Sheet and the PDF goes to the SHO/SSS.
2. **Verify.** The **SHO/SSS** (Site Verifier) opens the link, chooses their name, enters their PIN and signs. The PDF goes to the PD.
3. **Approve.** The **PD** (Site Authority) signs the same way. The permit is **Approved**, the PDF goes to the subcon and the 7-day countdown starts.
4. **Hand back.** The subcon opens the same link when the work is finished (or by the end date) and signs Section 6.
5. **Countersign.** The SHO/SSS countersigns, then the PD. The permit is **Closed**.
6. **Apply next PTW.** One tap copies the permit into a new form with the next number.

**Saved signatures:** the SHO/SSS/PD can save their signature on first use (or upload an image, e.g. from Adobe Fill & Sign). After that it is the PIN and one tap. Subcons can save theirs on their own phone.

**Daily reminder (7am, SHO/SSS only):** permits that are expired and not handed back, ending today, ending tomorrow, or waiting for countersign. No email is sent when nothing is due.

## Who looks after what
| Item | Where | Who |
|---|---|---|
| Approvers (name, role, email, WhatsApp, PIN, saved signature) | Sheet > **Approvers** tab | SHO / SSS in charge |
| Project name, validity days, reminder hour, emails on/off | Sheet > **Settings** tab | SHO / SSS in charge |
| Permits, status, days left, flags | Sheet > **Register** tab | Everyone (view) |
| PDFs and signatures | Google Drive > *SPTW Register - PDFs* | Owner of the Sheet |
| Back end | `SPTW_Code.gs` (kept by the admin; pasted into Sheet > Extensions > Apps Script) | Admin |
| Pages | `index.html`, `sign.html`, `common.js`, `common.css`, `config.js` | Admin |

## Updating the back end
1. Paste `SPTW_Code.gs` into Apps Script, Save.
2. Run `setup` once. It is safe to run again and upgrades the Register columns.
3. Go to **Deploy > Manage deployments > ✏️ > Version: New version > Deploy**. The address stays the same, so `config.js` does not change.

## Handover
Move both parts together:
1. **This repo:** Settings > Transfer ownership.
2. **The Google Sheet:** Share > make the new person Owner. The Apps Script moves with it. They must open Apps Script, run `setup`, **Allow**, deploy a new Web app (Execute as: Me, Anyone), and put the new URL in `config.js`.

Keep the **Approvers** tab private, because it holds the PINs.
