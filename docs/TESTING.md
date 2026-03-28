# Manual Test Checklist (Hotspot)

## Setup
- Desktop Windows: Create a Wi-Fi hotspot.
- Android: Connect to the same hotspot.
- Run desktop app: `npm run dev` (or use the built installer).
- Note down the `URL` and `PIN` displayed in the desktop app.
- On Android, open the URL (scan QR or type it in).

## PIN/Auth
- Try `Refresh` without a PIN: it should be rejected.
- Enter an incorrect PIN and `Refresh`: it should be rejected.
- Enter the correct PIN and `Refresh`: it should display the file list (possibly empty).

## Upload (Android -> Desktop)
- Upload 1 small file (e.g., a photo): it should complete and appear in the list.
- Upload multiple files simultaneously: progress should update per file, and all should finish.
- Upload a large file (step-by-step test, e.g., 1GB): ensure the progress remains stable.

## Resume Upload (TUS)
- Start uploading a relatively large file.
- Turn off Android Wi-Fi briefly, then turn it back on.
- Verify that the upload resumes (tus behavior) and does not restart from 0.

## Download (Desktop -> Android)
- On Android: `Refresh`, then click `Download` on a completed file.
- The download should start in a browser or new tab.

## Resume Download (Range)
- Start downloading a large file.
- Disconnect Wi-Fi, then reconnect.
- Resume behavior depends on the browser; at a minimum, the endpoint must support `Range` requests (verify with a download manager if needed).

## Upload Folder (Desktop -> Desktop Server, via ZIP)
- In the desktop app, enter the PIN (you can use the displayed PIN for consistency).
- Click `Pick Folder (zip)` and select a small folder.
- Once finished, `Refresh` and ensure a new `.zip` file is present.
- Download the ZIP to Android and verify the contents are correct.

## Regression/Edge Cases
- File names with spaces & special characters: upload + download should work.
- Uploading a file with the same name twice: should appear as separate uploads (due to unique TUS IDs).
