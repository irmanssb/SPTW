# Shorefield SPTW (Permit To Work)

Online version of the **Shorefield Permit To Work (SPTW) Form** (SF/IMS/PR/74/F-1 Rev.3).

- **Subcon form:** https://irmanssb.github.io/SPTW/ (share this link or a QR code of it)
- **Signing page:** `sign.html?k=…`. The link arrives by email and WhatsApp; nobody types it.

## How it works
1. The subcon fills in the form, signs with a finger and taps **Send**. The permit is added to the **SPTW Register** Google Sheet and the PDF is emailed to the SHO/SSS.
2. The **SHO/SSS** (Site Verifier) opens the link, chooses their name, enters their PIN and signs. The PDF then goes to the PD.
3. The **PD** (Site Authority) signs the same way. The permit is **Approved**, the PDF goes to the subcon and the 7-day countdown starts in the Register.

## Who looks after what
| Item | Where | Who |
|---|---|---|
| Approvers (name, role, email, WhatsApp, PIN) | Sheet > **Approvers** tab | SHO / SSS in charge |
| Project name, validity days, emails on/off | Sheet > **Settings** tab | SHO / SSS in charge |
| Permits, status, days left | Sheet > **Register** tab | Everyone (view) |
| PDFs and signatures | Google Drive > *SPTW Register - PDFs* | Owner of the Sheet |
| Back end (code) | Sheet > Extensions > Apps Script | Admin |
| These pages | This GitHub repo | Admin |

## Files
- `index.html`: subcon application form
- `sign.html`: Site Verifier / Site Authority signing page
- `config.js`: the address of the Google Apps Script back end (`SPTW_API`)
- `logo.jpg`: Shorefield logo

## Changing the back end
After editing the Apps Script code, go to **Deploy > Manage deployments > ✏️ > Version: New version > Deploy**.
The address stays the same, so `config.js` does not change. If you make a *new* deployment, put its URL in `config.js`.

## Handover
Move both parts together:
1. **This repo:** Settings > Transfer ownership.
2. **The Google Sheet:** Share > make the new person Owner. The Apps Script moves with it. They must open Apps Script once, run `setup` and **Allow**, then deploy again under their own account.

Keep the **Approvers** tab private, because it holds the PINs.
