import {getHostnames} from "./content/strategies/strategyFactory.ts";

let hostnames = getHostnames();

hostnames = hostnames
    .map(value => "https://" + value + "/*")

const manifest = {
  "manifest_version": 3,
  "name": "IchSchwoerIchHabDieDokuSelbstGemacht",
  "version": "1.0",
  "description": "Inoffizielles Erweiterungstool zum Exportieren von ChatGPT-Unterhaltungen als PDF-Dateien mit Nordakademie-Vorlagen.",
  "permissions": ["storage", "tabs"],
  "host_permissions": hostnames,
  "action": { "default_title": "IchSchwoerIchHabDieDokuSelbstGemacht" },
  "background": {
    "service_worker": "__BACKGROUND_SCRIPT__"
  },
  "content_scripts": [
    {
      "matches": hostnames,
      "js": ["__CONTENT_SCRIPT__"],
      "run_at": "document_idle"
    }
  ],
  "web_accessible_resources": [
    {
      "resources": "__WEB_ACCESSIBLE_RESOURCES__",
      "matches": hostnames
    }
  ]
};

export default manifest;
