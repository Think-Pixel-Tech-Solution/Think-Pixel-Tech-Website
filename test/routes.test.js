const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const config = JSON.parse(fs.readFileSync(path.join(root, "vercel.json"), "utf8"));
const redirects = new Map(config.redirects.map(({ source, destination }) => [source, destination]));

test("homepage and redirects target existing pages", () => {
  assert.equal(config.cleanUrls, true);
  assert.equal(config.rewrites.find(({ source }) => source === "/").destination, "/site/index");
  assert.equal(redirects.size, config.redirects.length, "redirect sources must be unique");
  for (const { source, destination } of config.redirects) {
    assert.ok(fs.existsSync(path.join(root, ...destination.slice(1).split("/")) + ".html"), `${source} targets missing ${destination}`);
  }
});

test("homepage page links resolve from both root and the clean site URL", () => {
  const homepage = fs.readFileSync(path.join(root, "site", "index.html"), "utf8");
  const links = [...homepage.matchAll(/href="([^"]+\.html(?:[?#][^"]*)?)"/g)].map((match) => match[1]);
  assert.ok(links.length);
  for (const base of ["https://example.com/", "https://example.com/site"]) {
    for (const link of links) {
      const source = new URL(link, base).pathname.replace(/\.html$/, "");
      if (source === "/index") {
        assert.equal(config.rewrites.find(({ source }) => source === "/").destination, "/site/index");
        continue;
      }
      const destination = redirects.get(source);
      assert.equal(destination, `/site/${source.slice(1)}`, `${base} + ${link}`);
    }
  }
});
