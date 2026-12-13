/**
 * StackAudit — SaaS Stack & Kill-or-Replace Audit Calculator
 *
 * 100% client-side, zero-trust architecture. No financial data or CSV payloads
 * are ever transmitted to or stored on any server.
 */

function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('StackAudit — SaaS Stack & Kill-or-Replace Audit Calculator')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
