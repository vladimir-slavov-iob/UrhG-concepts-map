/*
 * Statutory text: German Federal Ministry of Justice and Consumer Protection
 * German: https://www.gesetze-im-internet.de/urhg/
 * English translation by Ute Reusch (amendments through 23 October 2024):
 * https://www.gesetze-im-internet.de/englisch_urhg/
 */
(function exposeUrhGData(root) {
  const englishActUrl = "https://www.gesetze-im-internet.de/englisch_urhg/englisch_urhg.html";
  const germanSectionUrl = (section) => `https://www.gesetze-im-internet.de/urhg/__${section}.html`;

  const concepts = [
    {
      id: "element",
      nameEn: "Element",
      nameDe: "Element",
      section: "§ 4(1)",
      color: "slate",
      excerpts: [{
        sectionDe: "§ 4 Abs. 1",
        de: "Sammlungen von Werken, Daten oder anderen unabhängigen Elementen, die aufgrund der Auswahl oder Anordnung der Elemente eine persönliche geistige Schöpfung sind (Sammelwerke), werden, unbeschadet eines an den einzelnen Elementen gegebenenfalls bestehenden Urheberrechts oder verwandten Schutzrechts, wie selbständige Werke geschützt.",
        sourceDe: germanSectionUrl(4),
        sourceEn: englishActUrl
      }]
    },
    {
      id: "work",
      nameEn: "Work",
      nameDe: "Werk",
      section: "§ 2(2)",
      color: "green",
      excerpts: [{
        sectionDe: "§ 2 Abs. 2",
        de: "Werke im Sinne dieses Gesetzes sind nur persönliche geistige Schöpfungen.",
        sourceDe: germanSectionUrl(2),
        sourceEn: englishActUrl
      }]
    },
    {
      id: "data",
      nameEn: "Data",
      nameDe: "Daten",
      section: "§ 4(1)",
      color: "slate",
      excerpts: [{
        sectionDe: "§ 4 Abs. 1",
        de: "Sammlungen von Werken, Daten oder anderen unabhängigen Elementen, die aufgrund der Auswahl oder Anordnung der Elemente eine persönliche geistige Schöpfung sind (Sammelwerke), werden, unbeschadet eines an den einzelnen Elementen gegebenenfalls bestehenden Urheberrechts oder verwandten Schutzrechts, wie selbständige Werke geschützt.",
        sourceDe: germanSectionUrl(4),
        sourceEn: englishActUrl
      }]
    },
    {
      id: "literary-work",
      nameEn: "Literary work",
      nameDe: "Sprachwerk",
      section: "§ 2(1) no. 1",
      color: "green",
      excerpts: [{
        sectionDe: "§ 2 Abs. 1 Nr. 1",
        de: "Zu den geschützten Werken der Literatur, Wissenschaft und Kunst gehören insbesondere: Sprachwerke, wie Schriftwerke, Reden und Computerprogramme.",
        sourceDe: germanSectionUrl(2),
        sourceEn: englishActUrl
      }]
    },
    {
      id: "computer-program",
      nameEn: "Computer program",
      nameDe: "Computerprogramm",
      section: "§ 69a",
      color: "green",
      excerpts: [{
        sectionDe: "§ 69a Abs. 1, 3 und 4",
        de: "(1) Computerprogramme im Sinne dieses Gesetzes sind Programme in jeder Gestalt, einschließlich des Entwurfsmaterials.\n\n(3) Computerprogramme werden geschützt, wenn sie individuelle Werke in dem Sinne darstellen, daß sie das Ergebnis der eigenen geistigen Schöpfung ihres Urhebers sind. Zur Bestimmung ihrer Schutzfähigkeit sind keine anderen Kriterien, insbesondere nicht qualitative oder ästhetische, anzuwenden.\n\n(4) Auf Computerprogramme finden die für Sprachwerke geltenden Bestimmungen Anwendung, soweit in diesem Abschnitt nichts anderes bestimmt ist.",
        sourceDe: germanSectionUrl("69a"),
        sourceEn: englishActUrl
      }]
    },
    {
      id: "collection",
      nameEn: "Collection",
      nameDe: "Sammelwerk",
      section: "§ 4(1)",
      color: "gold",
      excerpts: [{
        sectionDe: "§ 4 Abs. 1",
        de: "Sammlungen von Werken, Daten oder anderen unabhängigen Elementen, die aufgrund der Auswahl oder Anordnung der Elemente eine persönliche geistige Schöpfung sind (Sammelwerke), werden, unbeschadet eines an den einzelnen Elementen gegebenenfalls bestehenden Urheberrechts oder verwandten Schutzrechts, wie selbständige Werke geschützt.",
        sourceDe: germanSectionUrl(4),
        sourceEn: englishActUrl
      }]
    },
    {
      id: "database-work",
      nameEn: "Database work",
      nameDe: "Datenbankwerk",
      section: "§ 4(2)",
      color: "gold",
      excerpts: [{
        sectionDe: "§ 4 Abs. 2",
        de: "Datenbankwerk im Sinne dieses Gesetzes ist ein Sammelwerk, dessen Elemente systematisch oder methodisch angeordnet und einzeln mit Hilfe elektronischer Mittel oder auf andere Weise zugänglich sind. Ein zur Schaffung des Datenbankwerkes oder zur Ermöglichung des Zugangs zu dessen Elementen verwendetes Computerprogramm (§ 69a) ist nicht Bestandteil des Datenbankwerkes.",
        sourceDe: germanSectionUrl(4),
        sourceEn: englishActUrl
      }]
    },
    {
      id: "database",
      nameEn: "Database",
      nameDe: "Datenbank",
      section: "§ 87a(1)",
      color: "purple",
      excerpts: [{
        sectionDe: "§ 87a Abs. 1",
        de: "(1) Datenbank im Sinne dieses Gesetzes ist eine Sammlung von Werken, Daten oder anderen unabhängigen Elementen, die systematisch oder methodisch angeordnet und einzeln mit Hilfe elektronischer Mittel oder auf andere Weise zugänglich sind und deren Beschaffung, Überprüfung oder Darstellung eine nach Art oder Umfang wesentliche Investition erfordert. Eine Datenbank, deren Inhalt nach Art oder Umfang wesentlich geändert wird, gilt als neue Datenbank, sofern diese Änderung eine nach Art oder Umfang wesentliche Investition erfordert.",
        sourceDe: germanSectionUrl("87a"),
        sourceEn: englishActUrl
      }],
      related: [
        { label: "§ 87b", url: germanSectionUrl("87b") },
        { label: "§ 87d", url: germanSectionUrl("87d") }
      ]
    }
  ];

  const api = {
    concepts,
    meta: {
      englishVersion: "23 October 2024",
      translator: "Ute Reusch",
      germanActUrl: "https://www.gesetze-im-internet.de/urhg/",
      englishActUrl
    }
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    root.UrhGData = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
