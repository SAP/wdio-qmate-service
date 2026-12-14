const { BASE_URL } = require("../../../../src/reuse/constants.ts");
const { handleCookiesConsent } = require("../../../helper/utils");

const selector = {
  elementProperties: {
    viewName: "sap.m.sample.Select.Page",
    metadata: "sap.m.Select",
    items: [
      {
        path: "/ProductCollection2"
      }
    ]
  }
};

describe("userInteraction - selectByKey", function () {
  it("Preparation", async function () {
    await common.navigation.navigateToUrl(`${BASE_URL}/#/entity/sap.m.Select/sample/sap.m.sample.Select`);
    await handleCookiesConsent();
    await util.browser.switchToIframe("[id='sampleFrame']");
  });

  it("Execution", async function () {
    await ui5.userInteraction.selectByKey(selector, "HT-1003");
  });

  it("Verification", async function () {
    await ui5.assertion.expectAttributeToBe(selector, "selectedKey", "HT-1003");
  });
});

describe("userInteraction - selectByKey - unknown key", function () {
  it("Preparation", async function () {
    await common.navigation.navigateToUrl(`${BASE_URL}/#/entity/sap.m.Select/sample/sap.m.sample.Select`);
    await handleCookiesConsent();
    await util.browser.switchToIframe("[id='sampleFrame']");
  });

  it("Execution & Verification", async function () {
    await expect(ui5.userInteraction.selectByKey(selector, "NOT-EXISTING")).rejects.toThrow(/No visible elements found/);
  });
});
