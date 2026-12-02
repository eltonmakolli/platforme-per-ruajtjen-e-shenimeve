# Fletore

Fletore është një platformë e thjeshtë për studentët që ndajnë shënime, përmbledhje dhe shpjegime të qarta.

## Fushat e studimit

- Inxhinieri Softuerike
- Programim dhe Inteligjencë Artificiale
- Programim dhe Multimedia
- Inteligjencë Artificiale dhe FinTech

Materialet mund të filtrohen sipas fushës dhe vitit të studimit (1–6), ose të kërkohen sipas titullit, lëndës dhe përmbajtjes. Studentët mund të publikojnë materiale dhe t’i ruajnë të preferuarat në këtë shfletues.

## Nisja

Kërkohet Node.js 18 ose më i ri.

Nisni serverin nga dosja e projektit:

```sh
node server.js
```

Pastaj hapni <http://localhost:3000>. Materialet e publikuara ruhen në `.data/notes.json` dhe janë të dukshme për të gjithë që përdorin të njëjtin server. Të preferuarat ruhen lokalisht në shfletues.

Ky është një prototip pa llogari përdoruesi; për përdorim publik duhet shtuar autentikimi dhe moderimi i materialeve.
