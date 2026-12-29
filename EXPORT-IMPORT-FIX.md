# Export and import workflow fix

This release is based on the complete uploaded FolioForge source archive and includes the exact upgraded `package.json` and `package-lock.json` supplied separately by the user.

## Fixes
- Archiver 8 uses the named `ZipArchive` class; the old `archiver('zip')` factory caused `TypeError: archiver is not a function`.
- Archive warnings and errors now fail the export request instead of silently returning an incomplete ZIP.
- Resume and LinkedIn file uploads extract document text only. The user must click **Extract information** before parsed fields appear.
- **Save reviewed resume** checks the API response and closes the importer only after a successful save.
- **Create editable draft** now uses a template selected in the importer.

## Verify locally
Run `npm ci`, `npm run typecheck`, `npm test`, and `npm run build`.
Then test both a normal portfolio ZIP and a native 3D portfolio ZIP by downloading and extracting them.
