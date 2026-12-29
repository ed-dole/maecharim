/* LP360 central site configuration — แม่จริม
 * FAST V5.1: อำเภอ 1 + ตำบล/ศูนย์ 11 + ห้องสมุด 1 + User 11
 * Excel คอลัมน์ E: User EXEC_URL และ STUDENT_PROFILE_EXEC_URL
 * Excel คอลัมน์ F: MAIN_EXEC_URL (เว้นว่างเมื่อระบุว่าเว้นไว้)
 */
(() => {
  'use strict';
  // ===== Global shared icon =====
  // แก้ URL รูปที่นี่จุดเดียว แล้วใช้ร่วมกันกับเว็บอำเภอ/ตำบล/ห้องสมุด และ /user/*.html
  const GLOBAL_ICON_URL = 'https://static.wixstatic.com/media/a503e5_6ad1ddf406274e8b942cd9ddc1112968~mv2.png';

  // ===== User iframe pages =====
  // เพิ่มไฟล์ใหม่: copy /user/1.html -> /user/2.html แล้วเพิ่ม entry "2" ที่นี่
  // User 1-11: EXEC_URL จาก Excel คอลัมน์ E
  const USER_PAGES = Object.freeze({
    "1": Object.freeze({
      EXEC_URL: "",
      SEO_TITLE: "",
      SEO_DESCRIPTION: "",
    }),
    "2": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbzcPidvb_pRUorqCjnuTsIfr9ap1aXV4NygmGGZFQJUm8dQtPLS7rhS18QIL1yGvp_3Qw/exec",
      SEO_TITLE: "ครูหน่อย",
      SEO_DESCRIPTION: "ครูหน่อย",
    }),
    "3": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbyantkDgS0JdzcNXr1ZE401OIti4zQ_LEIIK_peHQjwHB01zQmDlSS6j9-cQEMtK-w/exec",
      SEO_TITLE: "ครูนัทวัฒน์",
      SEO_DESCRIPTION: "ครูนัทวัฒน์",
    }),
    "4": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbyc7Gi3axEJqfYauDDwsBEOjHtsP5Ke_TELF2Fzltjf75UBCe65vVCnbShGlDVZPq_d/exec",
      SEO_TITLE: "ครูจริม",
      SEO_DESCRIPTION: "ครูจริม",
    }),
    "5": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbxyL_Hqi0JFMS2L8zCAH6S-XhetD_0X8zr-aPwpISRnvElgZWY8N4g1h90TqtC7rjIxKw/exec",
      SEO_TITLE: "ครูอรวรรณ์",
      SEO_DESCRIPTION: "ครูอรวรรณ์",
    }),
    "6": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbzK0xmNVfA7_W7s6UGb5gmAcsJdbyEBu0tUANvDoMbdsmKCeoXxIxxsjWw75Jd4BGpI/exec",
      SEO_TITLE: "ครูเจี๊ยบ",
      SEO_DESCRIPTION: "ครูเจี๊ยบ",
    }),
    "7": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbx31YBTikqxaseuarRO_Q0tw3pqSEU42Lj7htaEOM_f3MI4KOu1pa1CB7JvpWzyfUY9OQ/exec",
      SEO_TITLE: "ครูปราการ",
      SEO_DESCRIPTION: "ครูปราการ",
    }),
    "8": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbzh6OENPRst0ehDHg83BZlSWp85jN2tYBXyk3y5gISlITOFeW3oi2yVHErvLgXOiRB9/exec",
      SEO_TITLE: "ครูปราชัญ",
      SEO_DESCRIPTION: "ครูปราชัญ",
    }),
    "9": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbytykna5KaU7ucv6ZIXl0pkIfigEz0mRY4mmVuKUyATNr2rT7qcgSVaZl58v15icqiY/exec",
      SEO_TITLE: "ครูเจียว",
      SEO_DESCRIPTION: "ครูเจียว",
    }),
    "10": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbwTedL-5qa6JpnAFbLVS2bvqFn9yDdQ9ZDZQ_vvKesliSXzxqDrbKI6oGPjOF2OvwBibg/exec",
      SEO_TITLE: "ครูฟ้า",
      SEO_DESCRIPTION: "ครูฟ้า",
    }),
    "11": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbwQjc3IgN8-939l21SoHdk5uULnT5FgKtsn8M4ZOTVNg0Y_m-vuH0d8Un90a-HgWUHBrQ/exec",
      SEO_TITLE: "ครูภัทรานิษฐ์",
      SEO_DESCRIPTION: "ครูภัทรานิษฐ์",
    }),
  });

  const SITES = Object.freeze({
    "district": Object.freeze({
      SITE_TYPE: "DISTRICT",
      SEO_TITLE: "เว็บไซต์ สกร.ระดับอำเภอแม่จริม",
      SEO_DESCRIPTION: "เว็บไซต์ สกร.ระดับอำเภอแม่จริม",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbwEep90Aw6uTkJ-FMivZKjgU_uVYwBwJvuGFEbZMyhenVgciwL6KM9UVQXIg_aH1Uu1/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbxF2AZqIaPfUU1u1MLqCAOqdybBWsTnfEqCrlYM0rstXMXohCfX0PlPeOVigRhbwYS5/exec",
      CACHE_PREFIX: "LP360:DISTRICT:MAECHARIM-DISTRICT:",
    }),
    // ใช้ชื่อโฟลเดอร์ชั่วคราว user1–user11 เพราะ Excel คอลัมน์ D ยังว่าง
    "user1": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "",
      SEO_DESCRIPTION: "",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: "LP360:TAMBOL:MAECHARIM-USER1:",
    }),
    "user2": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ครูหน่อย",
      SEO_DESCRIPTION: "ครูหน่อย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbzcPidvb_pRUorqCjnuTsIfr9ap1aXV4NygmGGZFQJUm8dQtPLS7rhS18QIL1yGvp_3Qw/exec",
      CACHE_PREFIX: "LP360:TAMBOL:MAECHARIM-USER2:",
    }),
    "user3": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ครูนัทวัฒน์",
      SEO_DESCRIPTION: "ครูนัทวัฒน์",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbyantkDgS0JdzcNXr1ZE401OIti4zQ_LEIIK_peHQjwHB01zQmDlSS6j9-cQEMtK-w/exec",
      CACHE_PREFIX: "LP360:TAMBOL:MAECHARIM-USER3:",
    }),
    "user4": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ครูจริม",
      SEO_DESCRIPTION: "ครูจริม",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbyc7Gi3axEJqfYauDDwsBEOjHtsP5Ke_TELF2Fzltjf75UBCe65vVCnbShGlDVZPq_d/exec",
      CACHE_PREFIX: "LP360:TAMBOL:MAECHARIM-USER4:",
    }),
    "user5": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ครูอรวรรณ์",
      SEO_DESCRIPTION: "ครูอรวรรณ์",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbxyL_Hqi0JFMS2L8zCAH6S-XhetD_0X8zr-aPwpISRnvElgZWY8N4g1h90TqtC7rjIxKw/exec",
      CACHE_PREFIX: "LP360:TAMBOL:MAECHARIM-USER5:",
    }),
    "user6": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ครูเจี๊ยบ",
      SEO_DESCRIPTION: "ครูเจี๊ยบ",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbzK0xmNVfA7_W7s6UGb5gmAcsJdbyEBu0tUANvDoMbdsmKCeoXxIxxsjWw75Jd4BGpI/exec",
      CACHE_PREFIX: "LP360:TAMBOL:MAECHARIM-USER6:",
    }),
    "user7": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ครูปราการ",
      SEO_DESCRIPTION: "ครูปราการ",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbx31YBTikqxaseuarRO_Q0tw3pqSEU42Lj7htaEOM_f3MI4KOu1pa1CB7JvpWzyfUY9OQ/exec",
      CACHE_PREFIX: "LP360:TAMBOL:MAECHARIM-USER7:",
    }),
    "user8": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ครูปราชัญ",
      SEO_DESCRIPTION: "ครูปราชัญ",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbzh6OENPRst0ehDHg83BZlSWp85jN2tYBXyk3y5gISlITOFeW3oi2yVHErvLgXOiRB9/exec",
      CACHE_PREFIX: "LP360:TAMBOL:MAECHARIM-USER8:",
    }),
    "user9": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ครูเจียว",
      SEO_DESCRIPTION: "ครูเจียว",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbytykna5KaU7ucv6ZIXl0pkIfigEz0mRY4mmVuKUyATNr2rT7qcgSVaZl58v15icqiY/exec",
      CACHE_PREFIX: "LP360:TAMBOL:MAECHARIM-USER9:",
    }),
    "user10": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ครูฟ้า",
      SEO_DESCRIPTION: "ครูฟ้า",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbwTedL-5qa6JpnAFbLVS2bvqFn9yDdQ9ZDZQ_vvKesliSXzxqDrbKI6oGPjOF2OvwBibg/exec",
      CACHE_PREFIX: "LP360:TAMBOL:MAECHARIM-USER10:",
    }),
    "user11": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ครูภัทรานิษฐ์",
      SEO_DESCRIPTION: "ครูภัทรานิษฐ์",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbwQjc3IgN8-939l21SoHdk5uULnT5FgKtsn8M4ZOTVNg0Y_m-vuH0d8Un90a-HgWUHBrQ/exec",
      CACHE_PREFIX: "LP360:TAMBOL:MAECHARIM-USER11:",
    }),
    "library": Object.freeze({
      SITE_TYPE: "LIBRARY",
      SEO_TITLE: "ห้องสมุดประชาชนอำเภอแม่จริม",
      SEO_DESCRIPTION: "ห้องสมุดประชาชนอำเภอแม่จริม",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbzE1cxdpbUbXqqgn0hIJi0SHnjP4kX3VNCPcBedAnUK0HGzJ8zg0IrTrd_Rbfrf_rvvkg/exec",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: "LP360:LIBRARY:MAECHARIM-LIBRARY:",
    }),
  });

  // URL เพิ่มเติมของหน้า iframe เดิม (เฉพาะกรณีใช้งาน)
  // info.html ใช้ BACKOFFICE_EXEC_URL และ mode=dbadmin โดยอัตโนมัติ
  const AUX_EXEC_URLS = Object.freeze({
    LOGIN009_EXEC_URL: '',
    LOGIN512_EXEC_URL: '',
    BACKOFFICE_EXEC_URL: '',
    SUPERADMIN_EXEC_URL: '',
    PROFILE_EXEC_URL: '',
    PAGE_458753_EXEC_URL: '',
    LIBRARY_QUIZ_EXEC_URL: '',
    LIBRARY_CLASSROOM_EXEC_URL: '',
  });

  function detectSiteKey() {
    const script = document.currentScript;
    let basePath = '/';
    try {
      if (script && script.src) basePath = new URL('.', script.src).pathname;
    } catch (_) {}
    let path = location.pathname || '/';
    if (path.startsWith(basePath)) path = path.slice(basePath.length);
    path = path.replace(/^\/+/, '');
    const first = (path.split('/')[0] || '').toLowerCase();
    if (first && Object.prototype.hasOwnProperty.call(SITES, first)) return first;
    return 'district';
  }

  const SITE_KEY = detectSiteKey();
  const site = SITES[SITE_KEY] || SITES.district;
  // Isolate data/theme/login caches from previous deployments.
  function endpointFingerprint(value) {
    let hash = 2166136261;
    for (let i = 0; i < value.length; i++) { hash ^= value.charCodeAt(i); hash = Math.imul(hash, 16777619); }
    return (hash >>> 0).toString(36);
  }
  const runtimePrefix = site.CACHE_PREFIX + 'V51:' + endpointFingerprint(String(site.MAIN_EXEC_URL || '') + '|' + String(site.STUDENT_PROFILE_EXEC_URL || '')) + ':';
  const cfg = Object.freeze({
    SITE_KEY,
    SITE_TYPE: site.SITE_TYPE,
    SEO_TITLE: site.SEO_TITLE || '',
    SEO_DESCRIPTION: site.SEO_DESCRIPTION || '',
    EXEC_URL: site.MAIN_EXEC_URL,
    API_URL: site.MAIN_EXEC_URL,
    MAIN_EXEC_URL: site.MAIN_EXEC_URL,
    STUDENT_PROFILE_EXEC_URL: site.STUDENT_PROFILE_EXEC_URL || '',
    CACHE_PREFIX: runtimePrefix,
    BASE_CACHE_PREFIX: site.CACHE_PREFIX,
    GLOBAL_ICON_URL: GLOBAL_ICON_URL
  });

  function applyGlobalIcon_() {
    if (!GLOBAL_ICON_URL || !document || !document.head) return;
    const defs = [
      ['icon', 'image/png'],
      ['shortcut icon', 'image/png'],
      ['apple-touch-icon', ''],
      ['apple-touch-icon-precomposed', '']
    ];
    defs.forEach(([rel, type]) => {
      let el = document.head.querySelector('link[data-lp360-global-icon="' + rel + '"]');
      if (!el) {
        el = document.createElement('link');
        el.rel = rel;
        el.setAttribute('data-lp360-global-icon', rel);
        document.head.appendChild(el);
      }
      if (type) el.type = type;
      el.href = GLOBAL_ICON_URL;
    });
  }

  window.LP360_AUX_EXEC_URLS = AUX_EXEC_URLS;
  window.LP360_SITES_CONFIG = SITES;
  window.LP360_USER_PAGES_CONFIG = USER_PAGES;
  window.LP360_GLOBAL_ICON_URL = GLOBAL_ICON_URL;
  window.LP360_CURRENT_SITE_KEY = SITE_KEY;
  window.APP_CONFIG = cfg;
  if (cfg.STUDENT_PROFILE_EXEC_URL) {
    window.STUDENT_PROFILE_WEB_APP_URL = cfg.STUDENT_PROFILE_EXEC_URL;
  }
  applyGlobalIcon_();
})();
