import { applyStyles, styleApplyData } from "@sharadox/style-web-library/apply";
import { StyleKeeper } from "@sharadox/style-web-library/style-keeper";
import { styleSheet } from "@sharadox/style-web-library/style-sheet";
import type { StyleConfiguration } from "@sharadox/style-web-library/definition/type";
import type { StyleScriptProperties } from "@sharadox/style-web-library/style-script/type";

/**
 * The inline script: applies every group's remembered style before the first paint, then follows the device (for
 * groups on "system") and other tabs while the page is open.
 */
export function styleScript(configuration: StyleConfiguration): string {
  const data = JSON.stringify(styleApplyData(configuration)).replace(/</g, "\\u003c");
  return `(function(){var apply=${applyStyles.toString()};var groups=${data};apply(groups);try{matchMedia("(prefers-color-scheme: light)").addEventListener("change",function(){apply(groups)});addEventListener("storage",function(event){for(var index=0;index<groups.length;index++){if(groups[index].storageKey===event.key)apply(groups)}})}catch(error){}})();`;
}

/**
 * Put in `<head>` (and add `suppressHydrationWarning` to `<html>`): the CSS custom properties of every style, and
 * the script that picks each group's style before the first paint, and `StyleKeeper`, which picks it again when a
 * navigation replaces `<html>` (for example switching language). Under a nonce-based Content-Security-Policy, pass
 * the request's `nonce`: it goes on the inline `<style>` and `<script>` (without one they carry no attribute).
 *
 * @example
 * <html lang="en" suppressHydrationWarning><head><StyleScript configuration={STYLES} /></head>…</html>
 * @example
 * <head><StyleScript configuration={STYLES} nonce={(await headers()).get("x-nonce") ?? undefined} /></head>
 */
export function StyleScript({ configuration, nonce }: StyleScriptProperties) {
  return (
    <>
      <style nonce={nonce} dangerouslySetInnerHTML={{ __html: styleSheet(configuration) }} />
      <script nonce={nonce} dangerouslySetInnerHTML={{ __html: styleScript(configuration) }} />
      <StyleKeeper groups={styleApplyData(configuration)} />
    </>
  );
}
