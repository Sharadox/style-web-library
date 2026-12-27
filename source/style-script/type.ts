import type { StyleConfiguration } from "@sharadox/style-web-library/definition/type";

export interface StyleScriptProperties {
  configuration: StyleConfiguration;
  /** The request's Content-Security-Policy nonce, put on the inline `<style>` and `<script>`. */
  nonce?: string;
}
