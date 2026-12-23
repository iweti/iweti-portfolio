/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly BLOG_CONTENT_URL?: string;
  readonly BLOG_CONTENT_AUTOMATION_SECRET?: string;
  readonly PUBLIC_API_URL?: string;
  readonly PUBLIC_WHATSAPP_NUMBER?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
