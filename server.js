const { randomUUID } = require("node:crypto");
const { mkdirSync, readFileSync, renameSync, writeFileSync } = require("node:fs");
const http = require("node:http");
const path = require("node:path");

const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || "127.0.0.1";
const dataDirectory = path.join(__dirname, ".data");
const dataFile = path.join(dataDirectory, "notes.json");
const fields = new Set([
  "Inxhinieri Softuerike",
  "Programim dhe Inteligjencë Artificiale",
  "Programim dhe Multimedia",
  "Inteligjencë Artificiale dhe FinTech",
]);
const types = new Set(["Shpjegim i thjeshtë", "Përmbledhje", "Ushtrime"]);
const staticFiles = new Map([
  ["/", ["index.html", "text/html; charset=utf-8"]],
  ["/index.html", ["index.html", "text/html; charset=utf-8"]],
  ["/app.js", ["app.js", "text/javascript; charset=utf-8"]],
  ["/styles.css", ["styles.css", "text/css; charset=utf-8"]],
  ["/favicon.svg", ["favicon.svg", "image/svg+xml"]],
]);

mkdirSync(dataDirectory, { recursive: true });

function readNotes() {
  try {
    return JSON.parse(readFileSync(dataFile, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

function saveNotes(notes) {
  const temporaryFile = `${dataFile}.tmp`;
  writeFileSync(temporaryFile, JSON.stringify(notes, null, 2));
  renameSync(temporaryFile, dataFile);
}

function sendJson(response, status, value) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  response.end(JSON.stringify(value));
}

function readRequestBody(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    request.on("data", (chunk) => {
      body += chunk;
      if (body.length > 16_384) {
        reject(new Error("Kërkesa është tepër e madhe"));
        request.destroy();
      }
    });
    request.on("end", () => resolve(body));
    request.on("error", reject);
  });
}

function validateNote(note) {
  if (!note || typeof note !== "object" || Array.isArray(note)) return "Materiali nuk është i vlefshëm.";
  if (typeof note.title !== "string" || !note.title.trim() || note.title.length > 90) return "Titulli duhet të ketë 1–90 karaktere.";
  if (typeof note.subject !== "string" || !note.subject.trim() || note.subject.length > 60) return "Lënda duhet të ketë 1–60 karaktere.";
  if (!fields.has(note.field)) return "Zgjidh një fushë të vlefshme studimi.";
  if (!Number.isInteger(note.year) || note.year < 1 || note.year > 6) return "Viti duhet të jetë nga 1 deri në 6.";
  if (!types.has(note.type)) return "Zgjidh një lloj të vlefshëm materiali.";
  if (typeof note.description !== "string" || !note.description.trim() || note.description.length > 600) return "Shënimet duhet të kenë 1–600 karaktere.";
  return null;
}

const server = http.createServer(async (request, response) => {
  try {
    const url = new URL(request.url, `http://${request.headers.host || "localhost"}`);
    if (url.pathname === "/api/notes" && request.method === "GET") {
      sendJson(response, 200, readNotes());
      return;
    }

    if (url.pathname === "/api/notes" && request.method === "POST") {
      let note;
      try {
        note = JSON.parse(await readRequestBody(request));
      } catch {
        sendJson(response, 400, { error: "Kërkesa nuk përmban JSON të vlefshëm." });
        return;
      }
      const validationError = validateNote(note);
      if (validationError) {
        sendJson(response, 400, { error: validationError });
        return;
      }

      const createdNote = {
        id: randomUUID(),
        title: note.title.trim(),
        subject: note.subject.trim(),
        field: note.field,
        year: note.year,
        type: note.type,
        description: note.description.trim(),
        author: "Student",
      };
      saveNotes([...readNotes(), createdNote]);
      sendJson(response, 201, createdNote);
      return;
    }

    const staticFile = staticFiles.get(url.pathname);
    if (request.method === "GET" && staticFile) {
      const [filename, contentType] = staticFile;
      response.writeHead(200, { "Content-Type": contentType, "Cache-Control": "no-cache" });
      response.end(readFileSync(path.join(__dirname, filename)));
      return;
    }

    sendJson(response, 404, { error: "Faqja nuk u gjet." });
  } catch (error) {
    console.error("Kërkesa dështoi:", error);
    if (!response.headersSent) sendJson(response, 500, { error: "Ndodhi një gabim gjatë përpunimit të kërkesës." });
    else response.destroy();
  }
});

server.listen(port, host, () => {
  console.log(`Fletore po dëgjon në http://${host}:${port}`);
});
