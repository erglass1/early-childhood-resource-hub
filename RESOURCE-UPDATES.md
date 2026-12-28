# Updating the Early Childhood Resource Hub

This is a manual, review-before-publication workflow. The live Site does not read Google Sheets or GitHub automatically. Do not put tokens or credentials in this repository.

## Sources

- Live site: https://early-childhood-resource-hub-emily.mit-chatgpte-5156.chatgpt.site
- Editing spreadsheet (personal Google Drive): https://docs.google.com/spreadsheets/d/1g2ly-MQLW_TAaWiL4WEXLsWa2u3_axXk5jUx_I-Hpe4/edit
- Resource repository (private): https://github.com/erglass1/early-childhood-resource-hub

The spreadsheet contains Instructions, Curriculum, PD, and Site Visits. Curriculum project IDs and PD workshop codes are stable identifiers. The Site Visits sheet was empty when this workflow was established even though the live site already had visits. The sheet and this repository may be older than the live Site; neither is an authoritative replacement for all current site content.

## Add or revise material

1. Edit the relevant spreadsheet row in Curriculum, PD, or Site Visits. Keep both languages and existing identifiers when applicable. For a new visit, provide its name, location, descriptions, date and link where available.
2. If adding a document, upload it to a clearly named folder in this private repository. Record its repository path, language, and the page or workshop where it belongs. Avoid overwriting files unintentionally.
3. In ChatGPT, say: “Update the Early Childhood Resource Hub from my Website Resources sheet and GitHub repository. Please update [name or ID] and use [file path].” Identify the changed rows and files so that older spreadsheet content does not replace unrelated site updates.
4. The editor reads the latest sheet rows and GitHub files, checks the current Site source and audience, compares the requested changes, and applies only the confirmed changes. Newer or conflicting content must be reconciled before replacement. Preserve existing URLs and both languages where possible.
5. Check links, language variants, and affected pages, then publish through the existing Site workflow. Report what was published and any files or links that could not be verified.

## File access

Private GitHub links require the visitor to have access to the repository. To make a document available through the Site itself, the editor must obtain the file using an authorized method and add it to the Site deployment; that increases deployment size. The available GitHub connector may not download binary files. If a file cannot be obtained, ask for an accessible copy rather than publishing a broken link. For larger files, consider a separate approved file host with permissions appropriate for the Site audience.

The sheet and GitHub are not connected live to the Site. A spreadsheet edit or GitHub upload alone does not update the published Site.

## Edits made in Netlify

Edits that Netlify agent runs made directly in `dist` were not saved. Pages edited there are kept in `page-updates` instead, at the same path they have in `dist`. When Netlify publishes, each one replaces the page at that path in `dist`.

`page-updates/whitepaper/index.html` is therefore the current white paper page. Make changes to that page there; changes to `dist/whitepaper/index.html` do not appear on the Netlify site.
