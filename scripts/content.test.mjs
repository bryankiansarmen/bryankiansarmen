import { test } from "node:test";
import assert from "node:assert/strict";
import fixture from "../src/content/portfolio.json" with { type: "json" };
import { validatePortfolio } from "../src/content/model.ts";

test("accepts the public fixture without optional certifications or PDF", () => {
  const content = validatePortfolio(fixture);
  assert.equal(content.profile.resumeUrl, undefined);
  assert.equal(content.certifications.length, 0);
  assert.equal(content.projects.filter(project => project.caseStudy?.length).length, 2);
});

test("rejects duplicate routes, unsafe links and incomplete records", () => {
  const duplicate = structuredClone(fixture);
  duplicate.projects[1].slug = duplicate.projects[0].slug;
  assert.throws(() => validatePortfolio(duplicate), /duplicate/);
  const unsafe = structuredClone(fixture);
  unsafe.profile.github = "javascript:alert(1)";
  assert.throws(() => validatePortfolio(unsafe), /HTTPS/);
  const incomplete = structuredClone(fixture);
  delete incomplete.profile.seoTitle;
  assert.throws(() => validatePortfolio(incomplete), /seoTitle/);
});

test("accepts removed highlights and rejects invalid items", () => {
  const content = structuredClone(fixture);
  for (const highlights of [undefined, null, []]) {
    content.profile.highlights = highlights;
    assert.deepEqual(validatePortfolio(content).profile.highlights, []);
  }
  content.profile.highlights = [123];
  assert.throws(() => validatePortfolio(content), /profile.highlights/);
});
