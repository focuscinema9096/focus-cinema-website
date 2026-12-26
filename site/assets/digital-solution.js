(function () {
  var WEBSITES = [
    {
      id: "WEB-01", cat: "real-estate", catLabel: "Real Estate",
      title: "Skyline Luxury Residences",
      url: "skyline-residences.focusdigital.in",
      bg: "#0F1418", fg: "#F5F2EC", accent: "#D4AF37",
      desc: "High-converting luxury tower launch site with hero aerial video slot, floor plan tabs, RERA footer, and instant site-visit booking.",
      stack: "Next.js · GSAP · Interactive Floor Plans · Lead CRM Webhook",
      layout: "hero-split", headline: "SKYLINE RESIDENCES", sub: "3 & 4 BHK Sea-Facing Sky Villas · Worli, Mumbai", badge: "RERA REGISTERED"
    },
    {
      id: "WEB-02", cat: "real-estate", catLabel: "Architecture",
      title: "Meridian Architecture Studio",
      url: "meridian-arch.focusdigital.in",
      bg: "#F3EFEA", fg: "#161514", accent: "#B85D3B",
      desc: "Editorial portfolio website for architects and interior designers featuring full-bleed project grids, material specs, and press index.",
      stack: "Static HTML/CSS · WebP/AVIF Gallery · Smooth Scroll",
      layout: "editorial", headline: "SPACES SHAPED BY LIGHT", sub: "Residential · Commercial · Interior Architecture", badge: "STUDIO 2026"
    },
    {
      id: "WEB-03", cat: "hospitality", catLabel: "Hospitality",
      title: "Saffron & Oak Resort",
      url: "saffronoak.focusdigital.in",
      bg: "#1B241E", fg: "#F4EFE6", accent: "#E0A96D",
      desc: "Boutique resort & hotel website with direct room availability bar, dining showcase, spa experiences, and wedding venue inquiry.",
      stack: "Booking Engine Integration · Multi-Currency · SEO Schema",
      layout: "booking-hero", headline: "SAFFRON & OAK", sub: "Luxury Hill Retreat · Suites · Private Villas", badge: "BOOK DIRECT"
    },
    {
      id: "WEB-04", cat: "hospitality", catLabel: "Spa & Wellness",
      title: "Aura Wellness & Spa",
      url: "auraspa.focusdigital.in",
      bg: "#EFECE6", fg: "#23201D", accent: "#6B7F6E",
      desc: "Calm, sensory spa and wellness website with treatment menu filters, therapist profiles, gift cards, and WhatsApp slot booking.",
      stack: "Treatment Filter · Appointment Sync · Mobile First",
      layout: "minimal-cards", headline: "RESTORE YOUR STILLNESS", sub: "Ayurveda · Deep Tissue · Hydrotherapy", badge: "WELLNESS"
    },
    {
      id: "WEB-05", cat: "hospitality", catLabel: "Fine Dining",
      title: "Velvet & Co. Bistro",
      url: "velvetbistro.focusdigital.in",
      bg: "#161110", fg: "#FAF5EE", accent: "#D90000",
      desc: "Modern restaurant & cafe website with interactive QR/web menu, chef tasting notes, table reservation, and private dining.",
      stack: "Interactive Menu · Table Booking · Google Maps Schema",
      layout: "split-menu", headline: "FIRE, FLAVOUR & CRAFT", sub: "Bandra West · Chef's Tasting & Cocktail Bar", badge: "OPEN TILL 1 AM"
    },
    {
      id: "WEB-06", cat: "real-estate", catLabel: "Commercial",
      title: "Apex Commercial Towers",
      url: "apextowers.focusdigital.in",
      bg: "#0B1622", fg: "#F0F4F8", accent: "#38BDF8",
      desc: "Grade-A commercial office leasing website with floor-plate sq.ft. calculator, metro connectivity map, and corporate brochure download.",
      stack: "Area Calculator · Interactive Map · Corporate Lead Form",
      layout: "data-hero", headline: "APEX BUSINESS DISTRICT", sub: "12,000 – 85,000 Sq.Ft. Grade-A Office Plates", badge: "LEED PLATINUM"
    },
    {
      id: "WEB-07", cat: "business", catLabel: "Creative Agency",
      title: "Kinetic Production Studio",
      url: "kineticstudio.focusdigital.in",
      bg: "#ECE7E2", fg: "#141210", accent: "#D90000",
      desc: "Bold agency website with auto-playing showreel stage, case study drawers, retainer packages, and custom cursor micro-interactions.",
      stack: "Vanilla JS · Self-Hosted Fonts · 99 Lighthouse Score",
      layout: "agency-bold", headline: "FILMS THAT MOVE BRANDS", sub: "Commercials · Brand Identity · Digital Campaigns", badge: "SHOWREEL"
    },
    {
      id: "WEB-08", cat: "commerce", catLabel: "Luxury E-Commerce",
      title: "Noir Atelier Fashion",
      url: "noiratelier.focusdigital.in",
      bg: "#111111", fg: "#FFFFFF", accent: "#E5E5E5",
      desc: "High-fashion D2C storefront with lookbook slider, quick-add size selector, slide-out cart drawer, and Razorpay/Stripe checkout.",
      stack: "Shopify / Custom Cart · Size Guide · Fast Checkout",
      layout: "shop-grid", headline: "AUTUMN / WINTER '26", sub: "Tailored Outerwear · Limited Capsule Drop", badge: "NEW DROP"
    },
    {
      id: "WEB-09", cat: "hospitality", catLabel: "Fitness Club",
      title: "Pulse Performance Club",
      url: "pulseclub.focusdigital.in",
      bg: "#0F0F12", fg: "#F8FAFC", accent: "#22C55E",
      desc: "High-energy gym, Pilates, and athletic club website with class timetable, membership tier switcher, and trainer booking.",
      stack: "Class Schedule · Membership Tiers · Trial Pass Flow",
      layout: "stats-hero", headline: "TRAIN BEYOND LIMITS", sub: "Strength · Reformer Pilates · Recovery Lab", badge: "7-DAY PASS"
    },
    {
      id: "WEB-10", cat: "hospitality", catLabel: "Villas & Travel",
      title: "Horizon Private Villas",
      url: "horizonvillas.focusdigital.in",
      bg: "#F6F3EE", fg: "#1C1917", accent: "#0EA5E9",
      desc: "Luxury villa rental platform for Goa, Alibaug, and Lonavala stays with date-range search, amenity icons, and concierge chat.",
      stack: "Date Picker · Villa Gallery · Instant Quote",
      layout: "booking-hero", headline: "PRIVATE COASTAL VILLAS", sub: "Alibaug · Goa · Lonavala · Curated Stays", badge: "VERIFIED STAYS"
    },
    {
      id: "WEB-11", cat: "business", catLabel: "Healthcare",
      title: "MedCore Aesthetic Clinic",
      url: "medcore.focusdigital.in",
      bg: "#F0F6F7", fg: "#0F2933", accent: "#0284C7",
      desc: "Clean medical, dental, and dermatology clinic website with before/after slider, doctor credentials, and online consultation booking.",
      stack: "Doctor Directory · Slot Booking · HIPAA/Privacy Ready",
      layout: "minimal-cards", headline: "PRECISION CARE & TRUST", sub: "Dermatology · Dental · Cosmetic Aesthetics", badge: "BOOK VISIT"
    },
    {
      id: "WEB-12", cat: "business", catLabel: "Industrial",
      title: "Forge Infra & Engineering",
      url: "forgeinfra.focusdigital.in",
      bg: "#18181B", fg: "#F4F4F5", accent: "#F59E0B",
      desc: "Corporate B2B website for manufacturing, EPC, and infrastructure firms with project capacity stats, certifications, and RFQ form.",
      stack: "B2B RFQ Form · Spec Downloads · Multi-Region SEO",
      layout: "data-hero", headline: "ENGINEERING AT SCALE", sub: "Turnkey EPC · Steel Fabrication · Solar Infra", badge: "ISO 9001:2015"
    },
    {
      id: "WEB-13", cat: "hospitality", catLabel: "Weddings & Events",
      title: "Lumina Luxury Weddings",
      url: "luminaweddings.focusdigital.in",
      bg: "#F8F2EE", fg: "#2B1E1A", accent: "#C2410C",
      desc: "Destination wedding & luxury event planner showcase with editorial story galleries, venue partner list, and budget planner.",
      stack: "Story Galleries · Inquiry Wizard · Video Highlights",
      layout: "editorial", headline: "CELEBRATIONS IN CINEMA", sub: "Udaipur · Jaipur · Mumbai · Destination Events", badge: "2026–27 DATES"
    },
    {
      id: "WEB-14", cat: "business", catLabel: "Finance & Legal",
      title: "FinEdge Wealth Advisory",
      url: "finedge.focusdigital.in",
      bg: "#0C1821", fg: "#F8FAFC", accent: "#10B981",
      desc: "Authoritative advisory website for wealth managers, CA firms, and legal practices with interactive SIP/ROI calculator and insights blog.",
      stack: "ROI Calculator · Client Login · Trust Badges",
      layout: "stats-hero", headline: "CLARITY FOR YOUR CAPITAL", sub: "Wealth Management · Tax Structuring · Family Office", badge: "SEBI REGISTERED"
    },
    {
      id: "WEB-15", cat: "commerce", catLabel: "Tech & SaaS",
      title: "LaunchPad Product Site",
      url: "launchpad.focusdigital.in",
      bg: "#09090B", fg: "#FAFAFA", accent: "#8B5CF6",
      desc: "Modern SaaS & tech product launch website with interactive pricing toggle, feature bento grid, API code snippet, and waitlist.",
      stack: "Bento Grid · Pricing Toggle · High-Speed Static",
      layout: "agency-bold", headline: "SHIP SOFTWARE FASTER", sub: "Automation · Analytics · Real-Time Collaboration", badge: "V2.4 LIVE"
    }
  ];

  var SOFTWARE = [
    {
      id: "SOFT-01", cat: "real-estate", catLabel: "Real Estate Showcase",
      title: "EstateView 3D Tower Explorer",
      appName: "EstateView_3D_Tower.app",
      accent: "#FF5A4D",
      desc: "Interactive building elevation software where buyers click any floor or wing to inspect 2BHK/3BHK/Penthouse availability, views, and pricing.",
      stack: "WebGL / Interactive SVG · Live Unit Sync · Touch & Web",
      uiType: "tower-3d"
    },
    {
      id: "SOFT-02", cat: "real-estate", catLabel: "Real Estate Showcase",
      title: "Township Masterplan & Plot Finder",
      appName: "Masterplan_PlotFinder.exe",
      accent: "#2ECC71",
      desc: "Interactive masterplan map software for plotted developments and townships with zone filters, plot dimensions, facing, and instant hold.",
      stack: "SVG Map Engine · Plot Area Filter · Instant PDF Quote",
      uiType: "masterplan"
    },
    {
      id: "SOFT-03", cat: "real-estate", catLabel: "Real Estate Showcase",
      title: "Sales Lounge Touch-Kiosk Suite",
      appName: "ExperienceCenter_Kiosk.app",
      accent: "#66D9EF",
      desc: "Fullscreen 4K touchscreen experience-center software for developer sales lounges with 360° tour, amenities, connectivity & instant booking.",
      stack: "Electron / 4K Kiosk Mode · Offline Cache · Dual Screen",
      uiType: "kiosk"
    },
    {
      id: "SOFT-04", cat: "real-estate", catLabel: "Real Estate Showcase",
      title: "FloorPlan Pro & Sun-Path Viewer",
      appName: "FloorPlan_Pro_Vastu.app",
      accent: "#FFB400",
      desc: "Interactive 2D/3D apartment floor plan software with room-by-room carpet area, Vastu compass orientation, and live EMI calculator.",
      stack: "Interactive CAD Overlay · EMI Engine · WhatsApp Share",
      uiType: "floorplan"
    },
    {
      id: "SOFT-05", cat: "real-estate", catLabel: "Real Estate Software",
      title: "Channel Partner & Broker Portal",
      appName: "CP_Broker_Portal.web",
      accent: "#A78BFA",
      desc: "Dedicated web/mobile software for real estate brokers to register leads, schedule site visits, track brokerage payouts, and download reels.",
      stack: "Role-Based Auth · Lead Tagging · Payout Ledger",
      uiType: "kanban"
    },
    {
      id: "SOFT-06", cat: "real-estate", catLabel: "Real Estate Software",
      title: "Inventory & Unit Booking Matrix",
      appName: "Unit_Inventory_Matrix.sys",
      accent: "#38BDF8",
      desc: "Real-time wing-by-wing stacking chart showing Available, Blocked, Tokened, and Sold units with one-click cost sheet generation.",
      stack: "Real-Time WebSocket · Cost Sheet PDF · Audit Log",
      uiType: "matrix"
    },
    {
      id: "SOFT-07", cat: "business", catLabel: "Real Estate & Sales CRM",
      title: "SiteVisit CRM & Lead Pipeline",
      appName: "SiteVisit_CRM_v3.app",
      accent: "#FF5A4D",
      desc: "Custom sales CRM built for property & agency teams with Kanban stages, automated WhatsApp follow-ups, and site-visit reminders.",
      stack: "Kanban Pipeline · WhatsApp API · Call Recording Logs",
      uiType: "kanban"
    },
    {
      id: "SOFT-08", cat: "hospitality", catLabel: "Hospitality Software",
      title: "Resort & Hotel Booking Engine",
      appName: "DirectBook_PMS.cloud",
      accent: "#E0A96D",
      desc: "Commission-free direct room booking & property management dashboard with seasonal rate rules, room calendar, and spa slot sync.",
      stack: "Calendar Engine · Razorpay · Channel Manager API",
      uiType: "calendar"
    },
    {
      id: "SOFT-09", cat: "business", catLabel: "Production Software",
      title: "Client Approval & Media Review Hub",
      appName: "FocusReview_Studio.app",
      accent: "#FF5A4D",
      desc: "Frame-accurate video & design review portal where clients leave timestamped feedback on cuts, approve reels, and download 4K masters.",
      stack: "Timecode Comments · Version History · 4K Delivery",
      uiType: "media-review"
    },
    {
      id: "SOFT-10", cat: "business", catLabel: "Analytics SaaS",
      title: "Executive ROI & Ad Command",
      appName: "ROI_Command_Center.bi",
      accent: "#2ECC71",
      desc: "Unified analytics software tracking Meta/Google ad spend, cost-per-lead, site visits, and revenue attribution across all campaigns.",
      stack: "Meta & Google Ads API · Live Charts · Export CSV/PDF",
      uiType: "analytics"
    },
    {
      id: "SOFT-11", cat: "business", catLabel: "Billing Software",
      title: "Invoice, Quote & Retainer OS",
      appName: "FocusBilling_GST.app",
      accent: "#FFB400",
      desc: "Automated quotation, GST invoicing, and monthly retainer tracking software with branded PDF export and payment status alerts.",
      stack: "GST Ready · PDF Engine · Recurring Retainers",
      uiType: "billing"
    },
    {
      id: "SOFT-12", cat: "hospitality", catLabel: "Healthcare Software",
      title: "Clinic & Appointment Scheduler",
      appName: "MedSlot_Scheduler.app",
      accent: "#38BDF8",
      desc: "Multi-doctor appointment, patient history, and automated WhatsApp reminder software for clinics, salons, and wellness studios.",
      stack: "Slot Queue · Patient CRM · Automated Reminders",
      uiType: "calendar"
    },
    {
      id: "SOFT-13", cat: "commerce", catLabel: "Retail & Inventory",
      title: "Multi-Store Inventory & POS",
      appName: "RetailPOS_Sync.exe",
      accent: "#F59E0B",
      desc: "Fast billing POS and stock management software with low-stock alerts, barcode scanning, and multi-branch sales reporting.",
      stack: "Offline-First POS · Barcode Support · Stock Ledger",
      uiType: "matrix"
    },
    {
      id: "SOFT-14", cat: "business", catLabel: "AI Software",
      title: "AI Content & Campaign Studio",
      appName: "FocusAI_Studio.app",
      accent: "#A78BFA",
      desc: "Custom internal AI software for generating brand-consistent ad hooks, reel scripts, property descriptions, and campaign calendars.",
      stack: "LLM Workflows · Brand Voice Memory · Team Queue",
      uiType: "ai-studio"
    },
    {
      id: "SOFT-15", cat: "business", catLabel: "Enterprise Portal",
      title: "Custom Internal Ops & Team OS",
      appName: "TeamOps_Portal.web",
      accent: "#66D9EF",
      desc: "All-in-one company operations portal with role-based permissions, shoot/project timelines, task checklists, and client handoff.",
      stack: "RBAC Auth · Project Timelines · Slack/WhatsApp Hooks",
      uiType: "analytics"
    }
  ];

  function renderWebPreview(w) {
    return (
      '<div class="tpl-stage" style="background:' + w.bg + ';color:' + w.fg + '">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;font-family:\'JetBrains Mono\',monospace;font-size:9.5px;opacity:.85">' +
          '<span style="font-weight:700;letter-spacing:.06em">' + w.title.split(" ")[0].toUpperCase() + '</span>' +
          '<span style="display:flex;gap:8px;opacity:.7"><span>Work</span><span>About</span><span style="padding:2px 7px;border-radius:999px;background:' + w.accent + ';color:' + (w.bg === "#F3EFEA" || w.bg === "#EFECE6" || w.bg === "#F6F3EE" || w.bg === "#F0F6F7" || w.bg === "#F8F2EE" || w.bg === "#ECE7E2" ? "#fff" : "#111") + '">Contact</span></span>' +
        '</div>' +
        '<div style="margin:auto 0">' +
          '<span style="display:inline-block;font-family:\'JetBrains Mono\',monospace;font-size:8.5px;letter-spacing:.08em;padding:2px 7px;border-radius:4px;border:1px solid ' + w.accent + ';color:' + w.accent + ';margin-bottom:6px">' + w.badge + '</span>' +
          '<div style="font-family:\'Outfit\',sans-serif;font-weight:800;font-size:17px;line-height:1.05;letter-spacing:-.02em">' + w.headline + '</div>' +
          '<div style="font-size:10.5px;opacity:.75;margin-top:4px">' + w.sub + '</div>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">' +
          '<div style="height:26px;border-radius:6px;background:rgba(128,128,128,.16);border:1px solid rgba(128,128,128,.2)"></div>' +
          '<div style="height:26px;border-radius:6px;background:rgba(128,128,128,.16);border:1px solid rgba(128,128,128,.2)"></div>' +
          '<div style="height:26px;border-radius:6px;background:' + w.accent + ';opacity:.85"></div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderSoftwarePreview(s) {
    var inner = "";
    if (s.uiType === "tower-3d" || s.uiType === "matrix") {
      inner =
        '<div style="display:grid;grid-template-columns:1.1fr 1fr;gap:10px;height:100%;align-items:center">' +
          '<div style="display:grid;gap:3px">' +
            '<div style="font-family:\'JetBrains Mono\',monospace;font-size:9px;color:' + s.accent + ';margin-bottom:2px">TOWER A · 42 FLOORS</div>' +
            '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px">' +
              '<span style="height:12px;border-radius:2px;background:#2ECC71"></span><span style="height:12px;border-radius:2px;background:#2ECC71"></span><span style="height:12px;border-radius:2px;background:#FF5A4D"></span><span style="height:12px;border-radius:2px;background:#2ECC71"></span>' +
              '<span style="height:12px;border-radius:2px;background:#FFB400"></span><span style="height:12px;border-radius:2px;background:#2ECC71"></span><span style="height:12px;border-radius:2px;background:#2ECC71"></span><span style="height:12px;border-radius:2px;background:#FF5A4D"></span>' +
              '<span style="height:12px;border-radius:2px;background:#2ECC71"></span><span style="height:12px;border-radius:2px;background:#FF5A4D"></span><span style="height:12px;border-radius:2px;background:#2ECC71"></span><span style="height:12px;border-radius:2px;background:#FFB400"></span>' +
              '<span style="height:12px;border-radius:2px;background:#FF5A4D"></span><span style="height:12px;border-radius:2px;background:#2ECC71"></span><span style="height:12px;border-radius:2px;background:#2ECC71"></span><span style="height:12px;border-radius:2px;background:#2ECC71"></span>' +
            '</div>' +
          '</div>' +
          '<div style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:8px;padding:8px;font-family:\'JetBrains Mono\',monospace;font-size:9px">' +
            '<div style="color:#66D9EF">UNIT 1402 · 3BHK</div>' +
            '<div style="margin-top:4px;color:#fff;font-weight:700">1,680 SQ.FT</div>' +
            '<div style="margin-top:4px;color:#2ECC71">● AVAILABLE</div>' +
          '</div>' +
        '</div>';
    } else if (s.uiType === "masterplan" || s.uiType === "floorplan") {
      inner =
        '<div style="display:grid;grid-template-columns:1.2fr .8fr;gap:8px;height:100%;align-items:center">' +
          '<div style="height:100%;border-radius:8px;border:1px dashed ' + s.accent + ';background:rgba(255,255,255,.03);display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:6px">' +
            '<div style="border:1px solid rgba(255,255,255,.2);border-radius:4px;background:rgba(46,204,113,.25)"></div>' +
            '<div style="border:1px solid rgba(255,255,255,.2);border-radius:4px;background:rgba(255,90,77,.25)"></div>' +
            '<div style="border:1px solid rgba(255,255,255,.2);border-radius:4px;background:rgba(46,204,113,.25)"></div>' +
            '<div style="border:1px solid rgba(255,255,255,.2);border-radius:4px;background:rgba(255,180,0,.25)"></div>' +
            '<div style="grid-column:span 2;border:1px solid ' + s.accent + ';border-radius:4px;display:flex;align-items:center;justify-content:center;font-family:\'JetBrains Mono\',monospace;font-size:8.5px;color:' + s.accent + '">CLUBHOUSE</div>' +
          '</div>' +
          '<div style="font-family:\'JetBrains Mono\',monospace;font-size:8.5px;display:grid;gap:4px">' +
            '<div style="padding:4px 6px;border-radius:4px;background:rgba(255,255,255,.07)">East Facing</div>' +
            '<div style="padding:4px 6px;border-radius:4px;background:rgba(255,255,255,.07)">2,400 Sq.Ft</div>' +
            '<div style="padding:4px 6px;border-radius:4px;background:' + s.accent + ';color:#111;font-weight:700">Hold Plot</div>' +
          '</div>' +
        '</div>';
    } else if (s.uiType === "kiosk" || s.uiType === "media-review") {
      inner =
        '<div style="display:flex;flex-direction:column;justify-content:space-between;height:100%">' +
          '<div style="flex:1;border-radius:8px;background:linear-gradient(135deg,rgba(255,255,255,.1),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.15);display:flex;align-items:center;justify-content:center;font-family:\'JetBrains Mono\',monospace;font-size:10px;color:' + s.accent + '">360° INTERACTIVE STAGE</div>' +
          '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-top:6px;font-family:\'JetBrains Mono\',monospace;font-size:8px;text-align:center">' +
            '<span style="padding:4px;border-radius:4px;background:' + s.accent + ';color:#111;font-weight:700">3D Tour</span>' +
            '<span style="padding:4px;border-radius:4px;background:rgba(255,255,255,.08)">Floors</span>' +
            '<span style="padding:4px;border-radius:4px;background:rgba(255,255,255,.08)">Amenities</span>' +
            '<span style="padding:4px;border-radius:4px;background:rgba(255,255,255,.08)">Book</span>' +
          '</div>' +
        '</div>';
    } else if (s.uiType === "kanban") {
      inner =
        '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;height:100%">' +
          '<div style="background:rgba(255,255,255,.05);border-radius:6px;padding:6px"><div style="font-family:\'JetBrains Mono\',monospace;font-size:8px;color:#66D9EF;margin-bottom:4px">NEW LEADS</div><div style="height:18px;border-radius:4px;background:rgba(255,255,255,.1);margin-bottom:4px"></div><div style="height:18px;border-radius:4px;background:rgba(255,255,255,.1)"></div></div>' +
          '<div style="background:rgba(255,255,255,.05);border-radius:6px;padding:6px"><div style="font-family:\'JetBrains Mono\',monospace;font-size:8px;color:#FFB400;margin-bottom:4px">SITE VISIT</div><div style="height:18px;border-radius:4px;background:rgba(255,255,255,.1);margin-bottom:4px"></div><div style="height:18px;border-radius:4px;background:' + s.accent + ';opacity:.7"></div></div>' +
          '<div style="background:rgba(255,255,255,.05);border-radius:6px;padding:6px"><div style="font-family:\'JetBrains Mono\',monospace;font-size:8px;color:#2ECC71;margin-bottom:4px">BOOKED</div><div style="height:18px;border-radius:4px;background:rgba(46,204,113,.35)"></div></div>' +
        '</div>';
    } else {
      inner =
        '<div style="display:flex;flex-direction:column;justify-content:space-between;height:100%">' +
          '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">' +
            '<div style="padding:6px;border-radius:6px;background:rgba(255,255,255,.06);font-family:\'JetBrains Mono\',monospace"><div style="font-size:8px;opacity:.6">ACTIVE</div><div style="font-size:13px;font-weight:700;color:' + s.accent + '">98.4%</div></div>' +
            '<div style="padding:6px;border-radius:6px;background:rgba(255,255,255,.06);font-family:\'JetBrains Mono\',monospace"><div style="font-size:8px;opacity:.6">REVENUE</div><div style="font-size:13px;font-weight:700">+42%</div></div>' +
            '<div style="padding:6px;border-radius:6px;background:rgba(255,255,255,.06);font-family:\'JetBrains Mono\',monospace"><div style="font-size:8px;opacity:.6">SYNC</div><div style="font-size:13px;font-weight:700;color:#2ECC71">LIVE</div></div>' +
          '</div>' +
          '<div style="display:flex;align-items:flex-end;gap:5px;height:44px;padding:6px;border-radius:8px;background:rgba(255,255,255,.04)">' +
            '<span style="flex:1;height:40%;background:rgba(255,255,255,.2);border-radius:2px"></span>' +
            '<span style="flex:1;height:65%;background:rgba(255,255,255,.2);border-radius:2px"></span>' +
            '<span style="flex:1;height:52%;background:rgba(255,255,255,.2);border-radius:2px"></span>' +
            '<span style="flex:1;height:85%;background:' + s.accent + ';border-radius:2px"></span>' +
            '<span style="flex:1;height:100%;background:' + s.accent + ';border-radius:2px"></span>' +
          '</div>' +
        '</div>';
    }

    return (
      '<div class="tpl-stage" style="background:#0B0A09;color:#F1ECE6">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;font-family:\'JetBrains Mono\',monospace;font-size:9px;opacity:.75;margin-bottom:6px">' +
          '<span>' + s.appName + '</span>' +
          '<span style="color:' + s.accent + '">● RUNNING</span>' +
        '</div>' +
        '<div style="flex:1;min-height:0">' + inner + '</div>' +
      '</div>'
    );
  }

  function buildCard(item, isSoftware) {
    var waMsg = encodeURIComponent("Hi Focus Digital Solution, I like template " + item.id + " (" + item.title + "). Let's discuss building this!");
    return (
      '<article class="tpl-card' + (isSoftware ? ' is-software' : '') + '" data-type="' + (isSoftware ? 'software' : 'website') + '" data-cat="' + item.cat + '" data-search="' + (item.id + ' ' + item.title + ' ' + item.catLabel + ' ' + item.desc + ' ' + item.stack).toLowerCase() + '">' +
        '<div class="tpl-chrome">' +
          '<div class="tpl-dots"><span style="background:#FF5F56"></span><span style="background:#FFBD2E"></span><span style="background:#27C93F"></span></div>' +
          '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + (isSoftware ? item.appName : item.url) + '</span>' +
        '</div>' +
        (isSoftware ? renderSoftwarePreview(item) : renderWebPreview(item)) +
        '<div class="tpl-body">' +
          '<div class="tpl-meta"><span class="tpl-id">' + item.id + '</span><span class="tpl-cat">' + item.catLabel + '</span></div>' +
          '<h3 class="tpl-title">' + item.title + '</h3>' +
          '<p class="tpl-desc">' + item.desc + '</p>' +
          '<div class="tpl-actions">' +
            '<button type="button" class="tpl-btn js-preview" data-id="' + item.id + '">Live Preview</button>' +
            '<a class="tpl-btn sec" href="https://wa.me/919096012144?text=' + waMsg + '" target="_blank" rel="noopener noreferrer">Request</a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  var webGrid = document.getElementById("websites-grid");
  var softGrid = document.getElementById("software-grid");
  if (!webGrid || !softGrid) return;

  webGrid.innerHTML = WEBSITES.map(function (w) { return buildCard(w, false); }).join("");
  softGrid.innerHTML = SOFTWARE.map(function (s) { return buildCard(s, true); }).join("");

  // Filtering & Search
  var state = { type: "all", cat: "all", q: "" };
  var tabs = document.querySelectorAll(".ds-tab");
  var chips = document.querySelectorAll(".ds-chip");
  var searchInput = document.getElementById("ds-search-input");
  var webSec = document.getElementById("websites");
  var softSec = document.getElementById("software");

  function applyFilter() {
    var wVis = 0, sVis = 0;
    document.querySelectorAll(".tpl-card").forEach(function (card) {
      var t = card.getAttribute("data-type");
      var c = card.getAttribute("data-cat");
      var txt = card.getAttribute("data-search");
      var okType = state.type === "all" || state.type === t;
      var okCat = state.cat === "all" || state.cat === c;
      var okQ = !state.q || txt.indexOf(state.q) !== -1;
      var show = okType && okCat && okQ;
      card.style.display = show ? "flex" : "none";
      if (show && t === "website") wVis++;
      if (show && t === "software") sVis++;
    });

    webSec.style.display = state.type === "software" ? "none" : "block";
    softSec.style.display = state.type === "website" ? "none" : "block";
    document.getElementById("websites-count").textContent = "Showing " + wVis + " of 15 templates";
    document.getElementById("software-count").textContent = "Showing " + sVis + " of 15 designs";
    document.getElementById("websites-empty").style.display = wVis === 0 ? "block" : "none";
    document.getElementById("software-empty").style.display = sVis === 0 ? "block" : "none";
  }

  tabs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      tabs.forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      state.type = btn.getAttribute("data-type");
      applyFilter();
    });
  });

  chips.forEach(function (btn) {
    btn.addEventListener("click", function () {
      chips.forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      state.cat = btn.getAttribute("data-cat");
      applyFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      state.q = searchInput.value.trim().toLowerCase();
      applyFilter();
    });
  }

  // Interactive Preview Modal
  var modal = document.getElementById("ds-modal");
  var modalBox = document.getElementById("ds-modal-box");
  var previewFrame = document.getElementById("ds-preview-frame");
  var vpButtons = document.querySelectorAll(".ds-vp-btn");
  var allItems = WEBSITES.map(function (w) { return { isSoft: false, data: w }; })
    .concat(SOFTWARE.map(function (s) { return { isSoft: true, data: s }; }));

  function openModal(id) {
    var found = allItems.find(function (x) { return x.data.id === id; });
    if (!found) return;
    var d = found.data;
    modalBox.className = "ds-modal-box" + (found.isSoft ? " is-software" : "");
    document.getElementById("ds-modal-id").textContent = d.id + " · " + d.catLabel.toUpperCase();
    document.getElementById("ds-modal-title").textContent = d.title;
    document.getElementById("ds-modal-desc").textContent = d.desc;
    document.getElementById("ds-modal-tags").textContent = "STACK: " + d.stack;
    document.getElementById("ds-modal-cta").href = "https://wa.me/919096012144?text=" + encodeURIComponent("Hi Focus Digital Solution, I want to build " + d.id + " (" + d.title + ") for my business.");
    previewFrame.classList.remove("is-mobile");
    vpButtons.forEach(function (b) { b.classList.toggle("is-active", b.getAttribute("data-vp") === "desktop"); });

    previewFrame.innerHTML =
      '<div class="tpl-chrome">' +
        '<div class="tpl-dots"><span style="background:#FF5F56"></span><span style="background:#FFBD2E"></span><span style="background:#27C93F"></span></div>' +
        '<span>' + (found.isSoft ? d.appName + " — Interactive Preview" : "https://" + d.url) + '</span>' +
      '</div>' +
      '<div style="min-height:320px">' +
        (found.isSoft ? renderSoftwarePreview(d) : renderWebPreview(d)) +
      '</div>';

    // Scale up stage inside modal for crisp large view
    var st = previewFrame.querySelector(".tpl-stage");
    if (st) {
      st.style.aspectRatio = "auto";
      st.style.minHeight = "340px";
      st.style.padding = "28px";
    }
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest(".js-preview");
    if (btn) { openModal(btn.getAttribute("data-id")); }
    if (e.target === modal) { closeModal(); }
  });
  document.getElementById("ds-modal-close").addEventListener("click", closeModal);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal(); });

  vpButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      vpButtons.forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      previewFrame.classList.toggle("is-mobile", btn.getAttribute("data-vp") === "mobile");
    });
  });
})();
