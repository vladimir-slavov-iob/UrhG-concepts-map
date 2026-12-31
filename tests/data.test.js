const test = require("node:test");
const assert = require("node:assert/strict");
const { concepts, meta } = require("../data.js");

const expectedIds = [
  "element",
  "work",
  "data",
  "literary-work",
  "computer-program",
  "collection",
  "database-work",
  "database"
];

test("all eight source-diagram concepts are present exactly once", () => {
  assert.deepEqual(concepts.map((concept) => concept.id).sort(), [...expectedIds].sort());
  assert.equal(new Set(concepts.map((concept) => concept.id)).size, concepts.length);
});

test("each concept has bilingual names and only German statutory text", () => {
  for (const concept of concepts) {
    assert.ok(concept.nameEn, `${concept.id}: English name`);
    assert.ok(concept.nameDe, `${concept.id}: German name`);
    assert.ok(concept.excerpts.length > 0, `${concept.id}: excerpts`);
    for (const excerpt of concept.excerpts) {
      assert.ok(excerpt.de.length > 20, `${concept.id}: German statutory text`);
      assert.ok(excerpt.sectionDe.startsWith("§"), `${concept.id}: German section label`);
      assert.ok(!("en" in excerpt), `${concept.id}: no English statutory excerpt`);
      assert.ok(!("sectionEn" in excerpt), `${concept.id}: no English excerpt heading`);
    }
  }
});

test("statutory source links use HTTPS and the government host", () => {
  for (const concept of concepts) {
    for (const excerpt of concept.excerpts) {
      for (const url of [excerpt.sourceDe, excerpt.sourceEn]) {
        const source = new URL(url);
        assert.equal(source.protocol, "https:");
        assert.equal(source.hostname, "www.gesetze-im-internet.de");
      }
      assert.match(excerpt.sourceDe, /\/urhg\/__\w+\.html$/);
      assert.equal(excerpt.sourceEn, meta.englishActUrl);
    }
  }
});

test("repeated section 4 quotations do not drift", () => {
  const collection = concepts.find((concept) => concept.id === "collection").excerpts[0];
  for (const id of ["element", "data"]) {
    assert.deepEqual(concepts.find((concept) => concept.id === id).excerpts[0], collection);
  }
});

test("explanatory notes and type descriptors are not stored", () => {
  for (const concept of concepts) {
    for (const field of ["noteEn", "noteDe", "kindEn", "kindDe"]) {
      assert.ok(!(field in concept), `${concept.id}: no ${field}`);
    }
  }
});

test("database provisions and neutral related-section links remain intact", () => {
  assert.match(concepts.find((concept) => concept.id === "database-work").excerpts[0].sourceDe, /__4\.html$/);
  assert.match(concepts.find((concept) => concept.id === "database").excerpts[0].sourceDe, /__87a\.html$/);
  assert.deepEqual(concepts.find((concept) => concept.id === "database").related.map((item) => item.label), [
    "§ 87b",
    "§ 87d"
  ]);
});
