/// <reference types="@cloudflare/workers-types" />

// D1 is an optional binding in .openai/hosting.json.
declare namespace Cloudflare {
  interface Env {
    DB?: D1Database;
  }
}
