import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap { const base='https://[YOUR-DOMAIN]'; const paths=['','/about','/research','/rnd','/innovation','/products','/ventures','/impact','/publications','/projects','/team','/collaborations','/news','/contact']; return paths.map(path=>({url:`${base}${path}`,lastModified:new Date()})); }
