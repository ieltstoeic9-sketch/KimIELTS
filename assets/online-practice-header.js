/* KimIELTS — Online Practice MASTER HEADER v1.2
   Menu, branding and styles are maintained in this file.
   Uses an isolated shadow tree to avoid changing existing test CSS and JS. */
(() => {
  'use strict';
  const script = document.currentScript;
  if (!script || customElements.get('kim-practice-header')) return;
  const root = new URL('../', script.src);
  const urls = [
    ['A1', 'online-practice/a1/'],
    ['A2', 'a2/'],
    ['B1', 'b1/'],
    ['GLOBAL SUCCESS', 'global-success/'],
    ['IELTS ACADEMIC', 'ielts-academic/'],
    ['PRE-IELTS', 'ielts-academic/pre-ielts/'],
    ['TOEIC', 'online-practice/toeic/'],
    ['TIẾNG ANH GIAO TIẾP', 'online-practice/communication/'],
    ['TỐT NGHIỆP THPT', 'online-practice/thpt/']
  ];
  const href = path => new URL(path, root).href;
  // Original images supplied by Anh ngữ Ms. Kim (self-contained, no missing image paths).
  const logoIcon = 'data:image/webp;base64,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';
  const logoBanner = 'data:image/webp;base64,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';
  const current = location.pathname.replace(/index\.html$/i, '');
  // Longest path wins, so the PRE-IELTS branch never highlights IELTS ACADEMIC.
  const currentEntry = urls.filter(([, path]) => current.startsWith(new URL(path, root).pathname))
    .sort((a,b) => b[1].length - a[1].length)[0];
  const active = currentEntry?.[1] || '';
  const isHub = current === new URL('online-practice/', root).pathname;
  const hubLink = '<a class="hub-link' + (isHub ? ' active' : '') + '" href="' + href('online-practice/') + '"' + (isHub ? ' aria-current="page"' : '') + '>Online Practice</a>';
  const navLinks = urls.map(([label,path]) => 
    '<a href="' + href(path) + '"' + (active === path ? ' class="active" aria-current="' + (current === new URL(path,root).pathname ? 'page' : 'location') + '"' : '') + '>' + label + '</a>'
  ).join('');
  class KimPracticeHeader extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      const shadow = this.attachShadow({mode:'open'});
      shadow.innerHTML = `
        <style>
          :host{display:block;position:relative;z-index:60;flex:none;background:white;color:#0B1F4D;font:14px/1.4 Arial,Helvetica,sans-serif}
          :host([hidden]),:host-context(body.exam-mode),:host-context(body.mode-exam),:host-context(body[data-mode="exam"]){display:none!important}
          *,*::before,*::after{box-sizing:border-box}
          a{color:inherit;text-decoration:none}
          a:focus-visible,button:focus-visible{outline:3px solid #779be5;outline-offset:2px}
          .contact-strip{background:#102440;color:white;font-family:"Be Vietnam Pro",Arial,Helvetica,sans-serif;font-size:13px;font-weight:500;line-height:1.65}
          .contact-inner{max-width:1180px;margin:auto;padding:7px 26px;display:flex;align-items:center;justify-content:space-between;gap:16px}
          .contact-links a:hover{text-decoration:underline}
          .top{background:#fff;font-family:"Be Vietnam Pro",Arial,Helvetica,sans-serif;line-height:1.65}
          .brand-row{max-width:1180px;margin:auto;padding:12px 26px;min-height:74px;display:flex;align-items:center;justify-content:space-between;gap:16px}
          .brand-link{display:flex;align-items:center;gap:10px;min-width:0;flex-shrink:1}
          .brand-icon{width:55px;height:auto;flex:none;display:block}
          .brand-banner{width:260px;max-width:100%;height:auto;display:block;min-width:0;object-fit:contain}
          .utility{display:flex;align-items:center;gap:10px;flex:none}
          .utility a{display:inline-block;font-size:14px;font-weight:600;white-space:nowrap;border:1px solid #102440;padding:11px 18px;border-radius:7px;color:#102440;background:#fff}
          .utility a.consult{background:#B72232;border-color:#B72232;color:white}
          .utility a:hover{filter:brightness(.94)}
          .nav-wrap{background:#0B1F4D}
          .menu-bar{max-width:1400px;margin:auto;display:flex;align-items:stretch;justify-content:center;min-height:44px;padding:0 12px;gap:2px}
          .menu-bar a{display:flex;align-items:center;justify-content:center;color:#fff;font-size:13px;font-weight:700;padding:11px clamp(6px,1vw,15px);line-height:1.2;white-space:nowrap;text-align:center}
          .menu-bar a.active{background:#D71920}
          .menu-bar .hub-link{border-right:1px solid #ffffff30;padding-right:14px}
          .menu-bar a:not(.active):hover{background:#173A7A}
          .menu-toggle{display:none;border:0;background:transparent;color:white;font:700 14px/1.4 Arial,Helvetica,sans-serif;width:100%;padding:10px 16px;align-items:center;justify-content:space-between;gap:8px;cursor:pointer;text-align:left}
          .menu-toggle .left{display:flex;align-items:center;gap:10px}
          .menu-toggle .hamburger{font-size:21px;line-height:1}
          .menu-toggle .current{font-size:11px;text-align:right;font-weight:600;opacity:.92;max-width:55%}
          :host([compact]) .brand-row,:host-context(body.test-active) .brand-row{min-height:56px;padding-top:5px;padding-bottom:5px}
          :host([compact]) .brand-icon,:host-context(body.test-active) .brand-icon{width:40px}
          :host([compact]) .brand-banner,:host-context(body.test-active) .brand-banner{width:220px}
          :host([compact]) .utility a,:host-context(body.test-active) .utility a{padding:6px 10px;font-size:13px}
          :host([compact]) .menu-bar,:host-context(body.test-active) .menu-bar{min-height:38px}
          :host([compact]) .menu-bar a,:host-context(body.test-active) .menu-bar a{padding-top:9px;padding-bottom:9px}
          @media(max-width:1200px){
            .menu-toggle{display:flex}
            .menu-bar{display:none;position:absolute;left:0;right:0;top:100%;z-index:100;max-height:calc(100vh - var(--kim-header-height, 190px) - 8px);max-height:calc(100dvh - var(--kim-header-height, 190px) - 8px);overflow-y:auto;background:#0B1F4D;padding:6px 12px 12px;box-shadow:0 12px 24px #0B1F4D33}
            .menu-bar.open{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}
            .menu-bar a{white-space:normal;min-height:44px;justify-content:flex-start;text-align:left;border-radius:6px;padding:10px 12px;background:#173A7A}
            .menu-bar a.active{background:#D71920}
          }
          @media(max-width:760px){
            .contact-inner{padding:6px 18px;flex-wrap:wrap;justify-content:center;gap:3px 16px;text-align:center;font-size:11px}
            .brand-row{padding-inline:18px}
            .brand-banner{width:210px}
            .utility a{padding:8px 12px;font-size:13px}
          }
          @media(max-width:620px){
            .brand-row{min-height:0;padding:8px 12px;flex-wrap:wrap;gap:7px;justify-content:center}
            .brand-link{justify-content:center;gap:7px;max-width:100%}
            .brand-icon{width:38px}
            .brand-banner{width:min(64vw,210px)}
            .utility{width:100%;justify-content:center;gap:6px}
            .utility a{font-size:12px;padding:5px 12px}
            :host([compact]) .brand-row,:host-context(body.test-active) .brand-row{min-height:0;padding:6px 10px;gap:4px}
            :host([compact]) .brand-icon,:host-context(body.test-active) .brand-icon{width:32px}
            :host([compact]) .brand-banner,:host-context(body.test-active) .brand-banner{width:min(62vw,220px)}
            :host([compact]) .utility a,:host-context(body.test-active) .utility a{font-size:12px;padding:4px 10px}
          }
        </style>
        <div role="banner">
          <div class="contact-strip">
            <div class="contact-inner">
              <span>28 Trần Phú, Cam Lộ, Quảng Trị</span>
              <span class="contact-links">Hotline: <a href="tel:0964457009">0964 457 009</a> | <a href="tel:0935382770">0935 382 770</a> · <a href="https://www.facebook.com/profile.php?id=61573625457941">Facebook</a></span>
            </div>
          </div>
          <div class="top">
            <div class="brand-row">
              <a class="brand-link" href="${href('')}" aria-label="Trang chủ Anh ngữ Ms. Kim">
                <img class="brand-icon" alt="" src="${logoIcon}" width="173" height="157">
                <img class="brand-banner" alt="Anh ngữ Ms. Kim — Key to IELTS Mastery" src="${logoBanner}" width="741" height="122">
              </a>
              <nav class="utility" aria-label="Điều hướng chính">
                <a href="https://ieltstoeic9-sketch.github.io/AnhnguMsKimTestPrep/">Đăng nhập</a>
                <a class="consult" href="${href('?consult=1')}">Đăng ký tư vấn</a>
              </nav>
            </div>
          </div>
          <div class="nav-wrap">
            <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="programmes">
              <span class="left"><span class="hamburger" aria-hidden="true">☰</span> Chương trình luyện tập</span>
              <span class="current">${currentEntry?.[0] || ''}</span>
            </button>
            <nav class="menu-bar" id="programmes" aria-label="Chương trình luyện tập">${hubLink}${navLinks}</nav>
          </div>
        </div>
      `;
      const toggle = shadow.querySelector('.menu-toggle');
      const menu = shadow.querySelector('.menu-bar');
      const setOpen = open => {
        toggle.setAttribute('aria-expanded', String(open));
        menu.classList.toggle('open', open);
      };
      toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
      shadow.addEventListener('keydown', event => {
        if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
          setOpen(false); toggle.focus();
        }
      });
      shadow.addEventListener('focusout', event => {
        if (event.relatedTarget && !shadow.contains(event.relatedTarget)) setOpen(false);
      });
      document.addEventListener('click', event => {
        if (!event.composedPath().includes(this)) setOpen(false);
      });
      // Account for the contact strip and responsive wrapping, including existing Reading layouts.
      const update = () => {
        const height = this.getBoundingClientRect().height + 'px';
        this.style.setProperty('--kim-header-height', height);
        if (this.hasAttribute('data-measure')) document.documentElement.style.setProperty('--kim-master-header-height', height);
      };
      update();
      if ('ResizeObserver' in window) new ResizeObserver(update).observe(this);
    }
  }
  customElements.define('kim-practice-header', KimPracticeHeader);
})();
