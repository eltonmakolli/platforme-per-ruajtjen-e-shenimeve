# Fletore

Fletore është një platformë e thjeshtë për studentët që ndajnë shënime, përmbledhje dhe shpjegime të qarta.

## Fushat e studimit

- Inxhinieri Softuerike
- Programim dhe Inteligjencë Artificiale
- Programim dhe Multimedia
- Inteligjencë Artificiale dhe FinTech

Materialet mund të filtrohen sipas fushës dhe vitit të studimit (1–6), ose të kërkohen sipas titullit, lëndës dhe përmbajtjes. Studentët mund të publikojnë materiale dhe t’i ruajnë të preferuarat në këtë shfletues.

## Demo statike

Faqja statike publikohet në GitHub Pages. Në këtë demo, materialet e reja dhe të preferuarat ruhen vetëm në `localStorage` të shfletuesit; ato nuk ndahen mes përdoruesve ose pajisjeve.

## Serveri lokal me materiale të përbashkëta

Për funksionin origjinal të materialeve të përbashkëta kërkohet Node.js 18 ose më i ri.

Niseni serverin nga dosja e projektit:

```sh
node server.js
```

Pastaj hapni <http://localhost:3000>. Materialet e publikuara ruhen në `.data/notes.json` dhe janë të dukshme për të gjithë që përdorin të njëjtin server.

Ky është një prototip pa llogari përdoruesi; për përdorim publik duhet shtuar autentikimi dhe moderimi i materialeve.
