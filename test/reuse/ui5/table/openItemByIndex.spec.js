"use strict";
const { BASE_URL } = require("../../../../src/reuse/constants.ts");
const { handleCookiesConsent } = require("../../../helper/utils.js");
const smartTableSelector = {
  elementProperties: {
    viewName: "sap.suite.ui.generic.template.ListReport.view.ListReport",
    metadata: "sap.ui.comp.smarttable.SmartTable",
    id: "*listReport-1"
  }
};
const goButtonSelector = {
  elementProperties: {
    viewName: "sap.suite.ui.generic.template.ListReport.view.ListReport",
    metadata: "sap.m.Button",
    id: "*listReportFilter-btnGo"
  }
};
const mTableSelector = {
  elementProperties: {
    metadata: "sap.m.Table",
    id: "*--productsTable"
  }
};
const samplesTableSelector = {
  elementProperties: {
    viewName: "sap.ui.documentation.sdk.view.Entity",
    metadata: "sap.m.Table",
    id: "sdk---entity--table"
  }
};
const sampleTitleSelector = {
  elementProperties: {
    metadata: "sap.m.Title",
    text: "Sample: Smart Table"
  }
};

describe("table - openItemByIndex - smartTable - open first item", function () {
  it("Preparation", async function () {
    const url = `${BASE_URL}/test-resources/sap/suite/ui/generic/template/demokit/demokit.html?responderOn=true&demoApp=sttasalesordertt#`;
    await common.navigation.navigateToUrl(url);
    await ui5.userInteraction.click(goButtonSelector);
  });

  it("Execution", async function () {
    await ui5.table.openItemByIndex(smartTableSelector, 0);
  });

  it("Verification", async function () {
    const pageTitle = "500000001";
    const selector = {
      elementProperties: {
        viewName: "sap.suite.ui.generic.template.ObjectPage.view.Details",
        metadata: "sap.uxap.ObjectPageHeader",
        id: "*objectPageHeader"
      }
    };
    const objectTitleValue = await ui5.element.getPropertyValue(selector, "objectTitle");
    expect(objectTitleValue).toEqual(pageTitle);
  });
});

describe("table - openItemByIndex - smartTable - open third item", function () {
  it("Preparation", async function () {
    const url = `${BASE_URL}/test-resources/sap/suite/ui/generic/template/demokit/demokit.html?responderOn=true&demoApp=sttasalesordertt#`;
    await common.navigation.navigateToUrl(url);
    await util.browser.refresh();
    await ui5.userInteraction.click(goButtonSelector);
  });

  it("Execution", async function () {
    await ui5.table.openItemByIndex(smartTableSelector, 2);
  });

  it("Verification", async function () {
    const pageTitle = "500000007";
    const selector = {
      elementProperties: {
        viewName: "sap.suite.ui.generic.template.ObjectPage.view.Details",
        metadata: "sap.uxap.ObjectPageHeader",
        id: "*objectPageHeader"
      }
    };
    const objectTitleValue = await ui5.element.getPropertyValue(selector, "objectTitle");
    expect(objectTitleValue).toEqual(pageTitle);
  });
});

describe("table - openItemByIndex - smartTable - unhappy case - try to open not existing item", function () {
  it("Preparation", async function () {
    const url = `${BASE_URL}/test-resources/sap/suite/ui/generic/template/demokit/demokit.html?responderOn=true&demoApp=sttasalesordertt#`;
    await common.navigation.navigateToUrl(url);
    await util.browser.refresh();
    await ui5.userInteraction.click(goButtonSelector);
  });

  it("Execution & Verification", async function () {
    await expect(ui5.table.openItemByIndex(smartTableSelector, 10)).rejects.toThrow(/No item found with index 10/);
  });
});

describe("table - openItemByIndex - mTable - with no arrow icon", function () {
  it("Preparation", async function () {
    const url = `${BASE_URL}/#/entity/sap.m.Table/sample/sap.m.sample.TableNavigated`;
    await common.navigation.navigateToUrl(url);
    await handleCookiesConsent();
    await util.browser.switchToIframe("[id='sampleFrame']");
  });

  it("Execution", async function () {
    await ui5.table.openItemByIndex(mTableSelector, 0);
  });

  it("Verification", async function () {
    const selector = {
      elementProperties: {
        metadata: "sap.m.ColumnListItem",
        id: "*productsTable-0"
      }
    };
    const navigationState = await ui5.element.getPropertyValue(selector, "navigated");
    expect(navigationState).toEqual(true);
  });
});

describe("table - openItemByIndex - open by nested icon", function () {
  it("Preparation", async function () {
    await common.navigation.navigateToUrl(`${BASE_URL}/#/entity/sap.ui.comp.smarttable.SmartTable`);
    await handleCookiesConsent();
    // Block any clicks except icons to exclude ui5.table.openItemByIndex fallback
    await util.browser.executeScript(
      () => { document.addEventListener("click", (e) => { if (!e.target.closest(`[id*="imgNav-img"]`)) e.stopImmediatePropagation(); }, true); }
    );
  });

  it("Execution", async function () {
    await ui5.table.openItemByIndex(samplesTableSelector, 0);
  });

  it("Verification", async function () {
    await ui5.assertion.expectToBeVisible(sampleTitleSelector);
  });
});
