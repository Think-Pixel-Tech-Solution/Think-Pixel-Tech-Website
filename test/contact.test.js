const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "pages", "contact.html"), "utf8");
const script = fs.readFileSync(path.join(root, "js", "script.js"), "utf8");
const contactScript = script.slice(script.indexOf('const callbackDialog = document.querySelector(".callback-dialog");'));

function setup(fetchImpl) {
  function element() {
    return {
      listeners: {},
      classList: { add() {}, remove() {} },
      addEventListener(type, handler) { this.listeners[type] = handler; },
      setCustomValidity() {}, reportValidity() { return true; },
      setAttribute() {}, focus() { this.focused = true; }
    };
  }
  const callback = element();
  const callbackForm = element();
  const callbackFeedback = element();
  const callbackButton = element();
  const closeButton = element();
  const openButton = element();
  const entry = element();
  const success = Object.assign(element(), { hidden: true });
  const successTitle = element();
  const doneButton = element();
  const form = element();
  const phone = Object.assign(element(), { value: "+919999999999" });
  const feedback = element();
  let link;
  const document = {
    querySelector(selector) {
      return {
        ".callback-dialog": callback, "#callback-form": callbackForm,
        ".callback-open": openButton, "#contact-form": form
      }[selector];
    },
    createElement() {
      link = { click() { this.clicked = true; } };
      return link;
    }
  };
  callback.querySelector = (selector) => ({
    ".callback-close": closeButton, ".callback-entry": entry,
    ".callback-success": success, "#callback-success-title": successTitle,
    ".callback-done": doneButton
  })[selector];
  callback.showModal = () => { callback.open = true; };
  callback.close = () => { callback.open = false; };
  callback.getBoundingClientRect = () => ({ left: 10, right: 100, top: 10, bottom: 100 });
  callbackForm.querySelector = (selector) => selector === ".callback-feedback" ? callbackFeedback : callbackButton;
  callbackForm.action = "https://formspree.io/f/xwlojjzl";
  callbackForm.values = { name: "Alex", email: "alex@example.com", phone: "123", whatsapp: "456", message: "Hello" };
  callbackForm.reset = () => { callbackForm.wasReset = true; };
  form.querySelector = (selector) => ({
    'select[name="service"]': { options: [] },
    'input[name="phone"]': phone,
    ".form-feedback": feedback
  })[selector];
  form.values = {
    name: "Alex", email: "alex@example.com", phone: "+919999999999", location: "Madurai",
    service: "Backend & API Development", message: "Need a site & API", timeline: "Soon", attachment: { name: "brief.pdf" }
  };
  class MockFormData {
    constructor(form) { this.values = new Map(Object.entries(form.values)); }
    get(key) { return this.values.get(key); }
    set(key, value) { this.values.set(key, value); }
  }
  const window = { location: { search: "", href: "" } };
  vm.runInNewContext(contactScript, { document, window, URLSearchParams, FormData: MockFormData, fetch: fetchImpl });
  return { callback, callbackForm, callbackFeedback, callbackButton, openButton, closeButton, entry, success, successTitle, doneButton, form, feedback, window, getLink: () => link };
}

test("callback form has only the five requested fields and the enquiry has manual attachment guidance", () => {
  const callback = html.match(/<form id="callback-form"[\s\S]*?<\/form>/)[0];
  assert.match(callback, /action="https:\/\/formspree\.io\/f\/xwlojjzl"/);
  assert.deepEqual([...callback.matchAll(/name="([^"]+)"/g)].map((match) => match[1]), ["name", "email", "phone", "whatsapp", "message"]);
  const enquiry = html.match(/<form class="contact-form reveal"[\s\S]*?<\/form>/)[0];
  assert.doesNotMatch(enquiry, /formspree/);
  assert.match(enquiry, /name="attachment"/);
  assert.match(enquiry, /Attach the selected file manually/);
});

test("callback opens on entry, closes outside and can be reopened", () => {
  const ui = setup();
  assert.equal(ui.callback.open, true);
  ui.callback.listeners.click({ target: ui.callback, clientX: 50, clientY: 50 });
  assert.equal(ui.callback.open, true);
  ui.callback.listeners.click({ target: ui.callback, clientX: 1, clientY: 1 });
  assert.equal(ui.callback.open, false);
  ui.openButton.listeners.click();
  assert.equal(ui.callback.open, true);
  ui.closeButton.listeners.click();
  assert.equal(ui.callback.open, false);
});

test("callback submits only callback fields to Formspree and acknowledges success", async () => {
  let request;
  const ui = setup(async (url, options) => {
    request = { url, options };
    return { ok: true, headers: new Headers({ "content-type": "application/json" }), json: async () => ({ ok: true }) };
  });
  await ui.callbackForm.listeners.submit({ preventDefault() {} });
  assert.equal(request.url, ui.callbackForm.action);
  assert.equal(request.options.headers.Accept, "application/json");
  assert.deepEqual([...request.options.body.values.keys()], ["name", "email", "phone", "whatsapp", "message"]);
  assert.equal(ui.callbackForm.wasReset, true);
  assert.equal(ui.entry.hidden, true);
  assert.equal(ui.success.hidden, false);
  assert.equal(ui.successTitle.focused, true);
  ui.doneButton.listeners.click();
  assert.equal(ui.callback.open, false);
  ui.openButton.listeners.click();
  assert.equal(ui.entry.hidden, false);
  assert.equal(ui.success.hidden, true);
});

test("callback displays failures without losing data", async () => {
  const ui = setup(async () => ({
    ok: false, headers: new Headers({ "content-type": "application/json" }),
    json: async () => ({ errors: [{ message: "Form unavailable." }] })
  }));
  await ui.callbackForm.listeners.submit({ preventDefault() {} });
  assert.equal(ui.callbackForm.wasReset, undefined);
  assert.equal(ui.success.hidden, true);
  assert.match(ui.callbackFeedback.textContent, /Form unavailable/);
  assert.equal(ui.callbackButton.disabled, false);
});

test("callback does not claim success on network or malformed responses", async () => {
  const failures = [
    async () => { throw new TypeError("network unavailable"); },
    async () => ({ ok: true, headers: new Headers({ "content-type": "application/json" }), json: async () => ({}) })
  ];
  for (const fetchImpl of failures) {
    const ui = setup(fetchImpl);
    await ui.callbackForm.listeners.submit({ preventDefault() {} });
    assert.equal(ui.callbackForm.wasReset, undefined);
    assert.match(ui.callbackFeedback.textContent, /try again/);
    assert.equal(ui.callbackButton.disabled, false);
  }
});

test("email draft has subject and omits visitor email", () => {
  const ui = setup();
  ui.form.listeners.submit({ preventDefault() {}, submitter: { value: "email" } });
  const [address, query] = ui.window.location.href.split("?");
  const params = new URLSearchParams(query);
  assert.equal(address, "mailto:thinkpixeltechsolution@gmail.com");
  assert.equal(params.get("subject"), "Website enquiry: Backend & API Development");
  assert.match(params.get("body"), /Phone: \+919999999999/);
  assert.doesNotMatch(params.get("body"), /alex@example\.com/);
  assert.match(params.get("body"), /Need a site & API/);
  assert.match(ui.feedback.textContent, /attach your file manually/);
});

test("WhatsApp draft omits visitor phone and includes email", () => {
  const ui = setup();
  ui.form.listeners.submit({ preventDefault() {}, submitter: { value: "whatsapp" } });
  const link = ui.getLink();
  const url = new URL(link.href);
  assert.equal(url.origin + url.pathname, "https://wa.me/918870914028");
  assert.match(url.searchParams.get("text"), /Email: alex@example\.com/);
  assert.doesNotMatch(url.searchParams.get("text"), /Phone:|\+919999999999/);
  assert.match(url.searchParams.get("text"), /Need a site & API/);
  assert.equal(link.clicked, true);
  assert.equal(link.rel, "noopener noreferrer");
});
