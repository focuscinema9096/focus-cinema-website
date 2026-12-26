(function () {
  var PASS_KEY = "fc_admin_pass_v1";
  var SESSION_KEY = "fc_admin_session_v1";
  var SHEET_KEY = "fc_admin_clients_v1";
  var PAGE_KEY = "fc_admin_page_" + (location.pathname.replace(/[^a-z0-9]/gi, "_") || "home");
  var DEFAULT_PASS = "focus2026";

  function getPass() {
    return localStorage.getItem(PASS_KEY) || DEFAULT_PASS;
  }
  function isAuthed() {
    return sessionStorage.getItem(SESSION_KEY) === "1";
  }

  function loadPageState() {
    try {
      return JSON.parse(localStorage.getItem(PAGE_KEY) || "{}");
    } catch (e) {
      return {};
    }
  }
  function savePageState(st) {
    localStorage.setItem(PAGE_KEY, JSON.stringify(st));
  }

  function getEditableNodes() {
    var main = document.getElementById("main");
    if (!main) return [];
    return Array.prototype.slice.call(main.querySelectorAll("h1, h2, h3, p, blockquote footer, .fc-custom-btn"));
  }

  function applySavedPageState() {
    var st = loadPageState();
    var main = document.getElementById("main");
    if (!main) return;

    if (Array.isArray(st.customSections)) {
      st.customSections.forEach(function (sec) {
        if (!document.getElementById(sec.id)) {
          appendCustomSectionDOM(sec, false);
        }
      });
    }

    if (Array.isArray(st.hiddenIds)) {
      st.hiddenIds.forEach(function (id) {
        var el = main.querySelector('[data-fc-sec-id="' + id + '"]') || document.getElementById(id);
        if (el) el.style.display = "none";
      });
    }

    if (st.texts && typeof st.texts === "object") {
      var nodes = getEditableNodes();
      nodes.forEach(function (el, idx) {
        if (st.texts[idx] !== undefined) {
          el.innerHTML = st.texts[idx];
        }
      });
    }
  }

  function assignSectionIds() {
    var main = document.getElementById("main");
    if (!main) return [];
    var secs = Array.prototype.slice.call(main.children).filter(function (el) {
      return el.tagName === "SECTION";
    });
    secs.forEach(function (s, i) {
      if (!s.getAttribute("data-fc-sec-id")) {
        s.setAttribute("data-fc-sec-id", s.id || "section_" + (i + 1));
      }
    });
    return secs;
  }

  function appendCustomSectionDOM(sec, persist) {
    var main = document.getElementById("main");
    if (!main) return;
    var el = document.createElement("section");
    el.id = sec.id;
    el.setAttribute("data-fc-sec-id", sec.id);
    el.style.cssText = "max-width:1280px;margin:0 auto;padding:0 32px 96px";

    var boxStyle = "border-radius:28px;padding:clamp(28px,5vw,64px);";
    if (sec.theme === "dark") {
      boxStyle += "background:#141210;color:#F1ECE6;border:1px solid rgba(255,255,255,.16);";
    } else if (sec.theme === "red") {
      boxStyle += "background:#D90000;color:#FFFFFF;";
    } else {
      boxStyle += "background:rgba(255,255,255,.55);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,.7);color:#141210;";
    }

    var tagColor = sec.theme === "red" ? "#FFFFFF" : "#D90000";
    var btnBg = sec.theme === "red" ? "#141210" : "#D90000";
    var btnHtml = sec.btnText
      ? '<div style="margin-top:28px"><a class="fc-custom-btn" href="' + escapeHtml(sec.btnUrl || "#contact") + '" style="display:inline-flex;align-items:center;min-height:50px;padding:0 28px;border-radius:999px;background:' + btnBg + ';color:#FFFFFF;font-weight:600;font-size:15px">' + escapeHtml(sec.btnText) + '</a></div>'
      : "";

    el.innerHTML =
      '<div style="' + boxStyle + '">' +
        (sec.tag ? '<div style="font-family:\'JetBrains Mono\',monospace;font-size:12.5px;letter-spacing:.1em;text-transform:uppercase;color:' + tagColor + ';margin-bottom:12px">' + escapeHtml(sec.tag) + '</div>' : '') +
        '<h2 style="margin:0;font-family:\'Outfit\',sans-serif;font-weight:800;font-size:clamp(32px,4.5vw,56px);line-height:1.05;letter-spacing:-0.03em">' + escapeHtml(sec.title) + '</h2>' +
        '<p style="margin:18px 0 0;font-size:17px;line-height:1.55;max-width:680px;opacity:.88">' + escapeHtml(sec.body) + '</p>' +
        btnHtml +
      '</div>';

    main.appendChild(el);
    if (persist) {
      var st = loadPageState();
      st.customSections = st.customSections || [];
      st.customSections.push(sec);
      savePageState(st);
    }
  }

  function escapeHtml(s) {
    return String(s || "").replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function getClients() {
    try {
      var raw = localStorage.getItem(SHEET_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [
      {
        client: "Fairfield by Marriott",
        project: "Hospitality & Property Film",
        date: "2026-11-10",
        location: "Vadodara",
        deliverables: "1x 4K Film + 3x Reels",
        fee: "₹45,000",
        payment: "Paid",
        status: "Delivered",
        notes: "Published on YouTube"
      },
      {
        client: "Suryoday Heights",
        project: "Real Estate Drone & Walkthrough",
        date: "2026-12-01",
        location: "Mumbai",
        deliverables: "Drone + Walkthrough + Stills",
        fee: "₹60,000",
        payment: "Pending",
        status: "In Edit",
        notes: "Color grading in progress"
      }
    ];
  }
  function saveClients(rows) {
    localStorage.setItem(SHEET_KEY, JSON.stringify(rows));
  }

  // Create Admin Modal + Floating Toolbar DOM
  var backdrop = document.createElement("div");
  backdrop.className = "fc-adm-backdrop";
  backdrop.id = "fc-adm-backdrop";
  backdrop.innerHTML = '<div class="fc-adm-panel" id="fc-adm-panel"></div>';
  document.body.appendChild(backdrop);

  var bar = document.createElement("div");
  bar.className = "fc-adm-bar";
  bar.id = "fc-adm-bar";
  bar.innerHTML =
    '<span style="font-family:\'JetBrains Mono\',monospace;color:#FF5A4D;font-weight:700">ADMIN</span>' +
    '<button type="button" class="fc-adm-btn ghost" id="fc-bar-edit" style="min-height:32px;padding:0 12px;font-size:12px">Edit Text: OFF</button>' +
    '<button type="button" class="fc-adm-btn" id="fc-bar-save" style="min-height:32px;padding:0 12px;font-size:12px">Save Page</button>' +
    '<button type="button" class="fc-adm-btn ghost" id="fc-bar-open" style="min-height:32px;padding:0 12px;font-size:12px">Control Panel</button>' +
    '<button type="button" class="fc-adm-btn ghost" id="fc-bar-logout" style="min-height:32px;padding:0 12px;font-size:12px">Logout</button>';
  document.body.appendChild(bar);

  var panel = document.getElementById("fc-adm-panel");
  var editMode = false;
  var activeTab = "page";

  function toggleInlineEdit(on) {
    editMode = on;
    document.body.classList.toggle("fc-editing", on);
    getEditableNodes().forEach(function (el) {
      el.setAttribute("data-fc-edit", on ? "true" : "false");
      el.contentEditable = on ? "true" : "false";
    });
    var btn = document.getElementById("fc-bar-edit");
    if (btn) btn.textContent = "Edit Text: " + (on ? "ON" : "OFF");
  }

  function saveInlineTexts() {
    var st = loadPageState();
    st.texts = {};
    getEditableNodes().forEach(function (el, idx) {
      st.texts[idx] = el.innerHTML;
    });
    savePageState(st);
  }

  function renderLogin() {
    panel.className = "fc-adm-panel is-login";
    panel.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">' +
        '<div style="font-family:\'JetBrains Mono\',monospace;font-size:12px;color:#D90000;font-weight:700">FOCUS ADMIN ACCESS</div>' +
        '<button type="button" id="fc-adm-close" class="fc-adm-btn ghost" style="min-height:32px;padding:0 12px">&times;</button>' +
      '</div>' +
      '<h2 style="margin:0 0 8px;font-family:\'Outfit\',sans-serif;font-weight:800;font-size:26px">Admin Login</h2>' +
      '<p style="margin:0 0 18px;font-size:14px;color:#55504A">Enter your Focus Admin passcode to edit website text, manage sections, and open your Client &amp; Shoots Sheet.</p>' +
      '<form id="fc-adm-login-form" style="display:grid;gap:12px">' +
        '<input type="password" id="fc-adm-pass" class="fc-adm-input" placeholder="Passcode (default: focus2026)" required>' +
        '<div id="fc-adm-err" style="display:none;color:#D90000;font-size:13px;font-weight:600">Incorrect passcode. Try again.</div>' +
        '<button type="submit" class="fc-adm-btn" style="min-height:44px;font-size:15px">Unlock Admin Control</button>' +
      '</form>';

    document.getElementById("fc-adm-close").onclick = closeModal;
    document.getElementById("fc-adm-login-form").onsubmit = function (e) {
      e.preventDefault();
      var val = document.getElementById("fc-adm-pass").value;
      if (val === getPass()) {
        sessionStorage.setItem(SESSION_KEY, "1");
        bar.classList.add("is-open");
        renderDashboard();
      } else {
        document.getElementById("fc-adm-err").style.display = "block";
      }
    };
  }

  function renderDashboard() {
    panel.className = "fc-adm-panel";
    panel.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px">' +
        '<div>' +
          '<div style="font-family:\'JetBrains Mono\',monospace;font-size:11.5px;color:#D90000;font-weight:700">PREMIUM ADMIN CONTROL</div>' +
          '<h2 style="margin:2px 0 0;font-family:\'Outfit\',sans-serif;font-weight:800;font-size:26px">Focus Cinema Studio OS</h2>' +
        '</div>' +
        '<div style="display:flex;gap:8px">' +
          '<button type="button" id="fc-adm-logout" class="fc-adm-btn ghost">Logout</button>' +
          '<button type="button" id="fc-adm-close" class="fc-adm-btn dark">Close</button>' +
        '</div>' +
      '</div>' +
      '<div class="fc-adm-tabs">' +
        '<button type="button" class="fc-adm-tab' + (activeTab === "page" ? " is-active" : "") + '" data-tab="page">1. Edit Text &amp; Sections</button>' +
        '<button type="button" class="fc-adm-tab' + (activeTab === "sheet" ? " is-active" : "") + '" data-tab="sheet">2. Client &amp; Shoots Sheet</button>' +
        '<button type="button" class="fc-adm-tab' + (activeTab === "settings" ? " is-active" : "") + '" data-tab="settings">3. Passcode &amp; Backup</button>' +
      '</div>' +
      '<div id="fc-adm-body"></div>';

    document.getElementById("fc-adm-close").onclick = closeModal;
    document.getElementById("fc-adm-logout").onclick = logout;
    panel.querySelectorAll(".fc-adm-tab").forEach(function (t) {
      t.onclick = function () {
        activeTab = t.getAttribute("data-tab");
        renderDashboard();
      };
    });

    var body = document.getElementById("fc-adm-body");
    if (activeTab === "page") renderPageTab(body);
    else if (activeTab === "sheet") renderSheetTab(body);
    else renderSettingsTab(body);
  }

  function renderPageTab(body) {
    var secs = assignSectionIds();
    var st = loadPageState();
    var hidden = st.hiddenIds || [];

    var secRows = secs.map(function (s) {
      var id = s.getAttribute("data-fc-sec-id");
      var label = (s.querySelector("h1,h2") && s.querySelector("h1,h2").textContent.trim().slice(0, 48)) || id;
      var isHidden = hidden.indexOf(id) !== -1 || s.style.display === "none";
      return (
        '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;border-radius:12px;background:rgba(255,255,255,.6);border:1px solid rgba(20,18,16,.1)">' +
          '<div><strong style="font-size:14px">' + escapeHtml(label) + '</strong> <span style="font-family:\'JetBrains Mono\',monospace;font-size:11px;color:#55504A">(' + escapeHtml(id) + ')</span></div>' +
          '<div style="display:flex;gap:6px">' +
            '<button type="button" class="fc-adm-btn ghost js-sec-toggle" data-id="' + escapeHtml(id) + '" style="min-height:32px;padding:0 12px;font-size:12px">' + (isHidden ? "Show Section" : "Remove / Hide") + '</button>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    body.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:20px">' +
        '<button type="button" id="fc-toggle-edit-btn" class="fc-adm-btn">' + (editMode ? "Disable Inline Text Editing" : "Enable Inline Text Editing on Page") + '</button>' +
        '<button type="button" id="fc-save-page-btn" class="fc-adm-btn dark">Save All Text Edits</button>' +
        '<button type="button" id="fc-reset-page-btn" class="fc-adm-btn ghost">Reset Page to Original</button>' +
      '</div>' +
      '<h3 style="margin:0 0 10px;font-family:\'Outfit\',sans-serif;font-size:18px">Manage Page Sections (Show / Remove)</h3>' +
      '<div style="display:grid;gap:8px;margin-bottom:24px">' + secRows + '</div>' +
      '<h3 style="margin:0 0 10px;font-family:\'Outfit\',sans-serif;font-size:18px">+ Add New Section to This Page</h3>' +
      '<form id="fc-add-sec-form" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;padding:16px;border-radius:16px;background:rgba(255,255,255,.55);border:1px solid rgba(20,18,16,.12)">' +
        '<input class="fc-adm-input" id="ns-tag" placeholder="Small Tag (e.g. NEW OFFER)">' +
        '<input class="fc-adm-input" id="ns-title" placeholder="Section Heading *" required>' +
        '<input class="fc-adm-input" id="ns-btn" placeholder="Button Text (optional)">' +
        '<input class="fc-adm-input" id="ns-url" placeholder="Button Link (e.g. #contact)">' +
        '<select class="fc-adm-input" id="ns-theme"><option value="glass">Apple Glass (Warm Cream)</option><option value="dark">Obsidian Black</option><option value="red">Focus Red</option></select>' +
        '<input class="fc-adm-input" id="ns-body" placeholder="Paragraph / Details *" required style="grid-column:1/-1">' +
        '<button type="submit" class="fc-adm-btn" style="grid-column:1/-1;min-height:44px">Add Section to Website</button>' +
      '</form>';

    document.getElementById("fc-toggle-edit-btn").onclick = function () {
      toggleInlineEdit(!editMode);
      closeModal();
    };
    document.getElementById("fc-save-page-btn").onclick = function () {
      saveInlineTexts();
      alert("Saved! Your text changes are stored on this browser.");
    };
    document.getElementById("fc-reset-page-btn").onclick = function () {
      if (confirm("Reset this page back to its original text and sections?")) {
        localStorage.removeItem(PAGE_KEY);
        location.reload();
      }
    };
    body.querySelectorAll(".js-sec-toggle").forEach(function (btn) {
      btn.onclick = function () {
        var id = btn.getAttribute("data-id");
        var sec = document.querySelector('[data-fc-sec-id="' + id + '"]');
        var st2 = loadPageState();
        st2.hiddenIds = st2.hiddenIds || [];
        var idx = st2.hiddenIds.indexOf(id);
        if (idx === -1) {
          st2.hiddenIds.push(id);
          if (sec) sec.style.display = "none";
        } else {
          st2.hiddenIds.splice(idx, 1);
          if (sec) sec.style.display = "";
        }
        savePageState(st2);
        renderPageTab(body);
      };
    });

    document.getElementById("fc-add-sec-form").onsubmit = function (e) {
      e.preventDefault();
      var sec = {
        id: "custom_" + Date.now(),
        tag: document.getElementById("ns-tag").value.trim(),
        title: document.getElementById("ns-title").value.trim(),
        body: document.getElementById("ns-body").value.trim(),
        btnText: document.getElementById("ns-btn").value.trim(),
        btnUrl: document.getElementById("ns-url").value.trim(),
        theme: document.getElementById("ns-theme").value
      };
      appendCustomSectionDOM(sec, true);
      renderPageTab(body);
    };
  }

  function renderSheetTab(body) {
    var rows = getClients();
    var q = "";

    function drawTable() {
      var filtered = rows.map(function (r, idx) { return { r: r, idx: idx }; }).filter(function (item) {
        if (!q) return true;
        return JSON.stringify(item.r).toLowerCase().indexOf(q) !== -1;
      });

      var trs = filtered.map(function (item) {
        var r = item.r;
        var i = item.idx;
        var cols = ["client", "project", "date", "location", "deliverables", "fee", "payment", "status", "notes"];
        var tds = cols.map(function (k) {
          return '<td contenteditable="true" data-row="' + i + '" data-col="' + k + '">' + escapeHtml(r[k] || "") + '</td>';
        }).join("");
        return '<tr>' + tds + '<td><button type="button" class="fc-adm-btn ghost js-del-row" data-row="' + i + '" style="min-height:28px;padding:0 10px;font-size:11px">Delete</button></td></tr>';
      }).join("");

      document.getElementById("fc-sheet-tbody").innerHTML = trs || '<tr><td colspan="10" style="text-align:center;padding:24px;color:#55504A">No client shoots yet. Click "+ Add Client / Shoot" above.</td></tr>';

      body.querySelectorAll("#fc-sheet-tbody td[contenteditable]").forEach(function (td) {
        td.onblur = function () {
          var ri = Number(td.getAttribute("data-row"));
          var ck = td.getAttribute("data-col");
          rows[ri][ck] = td.textContent.trim();
          saveClients(rows);
        };
      });
      body.querySelectorAll(".js-del-row").forEach(function (btn) {
        btn.onclick = function () {
          rows.splice(Number(btn.getAttribute("data-row")), 1);
          saveClients(rows);
          drawTable();
        };
      });
    }

    body.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px">' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px">' +
          '<button type="button" id="fc-add-row" class="fc-adm-btn">+ Add Client / Shoot</button>' +
          '<button type="button" id="fc-export-csv" class="fc-adm-btn dark">Export Excel / CSV</button>' +
          '<button type="button" id="fc-print-sheet" class="fc-adm-btn ghost">Print / Word PDF</button>' +
        '</div>' +
        '<input type="search" id="fc-sheet-search" class="fc-adm-input" placeholder="Search client, location, status..." style="max-width:260px">' +
      '</div>' +
      '<div class="fc-sheet-wrap">' +
        '<table class="fc-sheet">' +
          '<thead><tr><th>Client Name</th><th>Project / Shoot</th><th>Shoot Date</th><th>Location</th><th>Deliverables</th><th>Fee (₹)</th><th>Payment</th><th>Status</th><th>Notes</th><th>Action</th></tr></thead>' +
          '<tbody id="fc-sheet-tbody"></tbody>' +
        '</table>' +
      '</div>' +
      '<p style="margin:10px 0 0;font-size:12.5px;color:#55504A">Tip: Click any cell above to edit directly like Excel or Google Sheets. Changes save automatically.</p>';

    drawTable();

    document.getElementById("fc-add-row").onclick = function () {
      rows.unshift({
        client: "New Client",
        project: "Video Shoot",
        date: new Date().toISOString().slice(0, 10),
        location: "Mumbai",
        deliverables: "1x Film + Reels",
        fee: "₹25,000",
        payment: "Pending",
        status: "Scheduled",
        notes: ""
      });
      saveClients(rows);
      drawTable();
    };

    document.getElementById("fc-sheet-search").oninput = function (e) {
      q = e.target.value.trim().toLowerCase();
      drawTable();
    };

    document.getElementById("fc-export-csv").onclick = function () {
      var headers = ["Client Name", "Project / Shoot", "Shoot Date", "Location", "Deliverables", "Fee", "Payment", "Status", "Notes"];
      var keys = ["client", "project", "date", "location", "deliverables", "fee", "payment", "status", "notes"];
      var lines = [headers.join(",")].concat(rows.map(function (r) {
        return keys.map(function (k) {
          return '"' + String(r[k] || "").replace(/"/g, '""') + '"';
        }).join(",");
      }));
      var blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "focus-cinema-client-shoots.csv";
      a.click();
    };

    document.getElementById("fc-print-sheet").onclick = function () {
      var w = window.open("", "_blank");
      if (!w) return;
      var trs = rows.map(function (r) {
        return "<tr><td>" + escapeHtml(r.client) + "</td><td>" + escapeHtml(r.project) + "</td><td>" + escapeHtml(r.date) + "</td><td>" + escapeHtml(r.location) + "</td><td>" + escapeHtml(r.deliverables) + "</td><td>" + escapeHtml(r.fee) + "</td><td>" + escapeHtml(r.payment) + "</td><td>" + escapeHtml(r.status) + "</td><td>" + escapeHtml(r.notes) + "</td></tr>";
      }).join("");
      w.document.write("<!doctype html><html><head><title>Focus Cinema — Client & Shoots Sheet</title><style>body{font-family:Inter,sans-serif;padding:24px}table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccc;padding:8px;text-align:left}th{background:#141210;color:#fff}</style></head><body><h2>Focus Cinema — Client &amp; Shoots Sheet</h2><table><thead><tr><th>Client</th><th>Project</th><th>Date</th><th>Location</th><th>Deliverables</th><th>Fee</th><th>Payment</th><th>Status</th><th>Notes</th></tr></thead><tbody>" + trs + "</tbody></table></body></html>");
      w.document.close();
      w.print();
    };
  }

  function renderSettingsTab(body) {
    body.innerHTML =
      '<div style="display:grid;gap:20px;max-width:560px">' +
        '<form id="fc-pass-form" style="display:grid;gap:10px;padding:18px;border-radius:16px;background:rgba(255,255,255,.6);border:1px solid rgba(20,18,16,.12)">' +
          '<h3 style="margin:0;font-family:\'Outfit\',sans-serif">Change Admin Passcode</h3>' +
          '<input type="password" id="fc-new-pass" class="fc-adm-input" placeholder="Enter new passcode" required>' +
          '<button type="submit" class="fc-adm-btn">Update Passcode</button>' +
        '</form>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;padding:18px;border-radius:16px;background:rgba(255,255,255,.6);border:1px solid rgba(20,18,16,.12)">' +
          '<button type="button" id="fc-backup-export" class="fc-adm-btn dark">Export Full Backup (JSON)</button>' +
          '<label class="fc-adm-btn ghost" style="cursor:pointer">Import Backup (JSON)<input type="file" id="fc-backup-import" accept=".json" style="display:none"></label>' +
        '</div>' +
      '</div>';

    document.getElementById("fc-pass-form").onsubmit = function (e) {
      e.preventDefault();
      var np = document.getElementById("fc-new-pass").value.trim();
      if (np.length >= 4) {
        localStorage.setItem(PASS_KEY, np);
        alert("Passcode updated!");
        document.getElementById("fc-new-pass").value = "";
      }
    };

    document.getElementById("fc-backup-export").onclick = function () {
      var data = { clients: getClients(), pageState: loadPageState() };
      var blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "focus-cinema-backup.json";
      a.click();
    };

    document.getElementById("fc-backup-import").onchange = function (e) {
      var file = e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var parsed = JSON.parse(reader.result);
          if (parsed.clients) saveClients(parsed.clients);
          if (parsed.pageState) savePageState(parsed.pageState);
          alert("Backup restored! Reloading page.");
          location.reload();
        } catch (err) {
          alert("Invalid backup file.");
        }
      };
      reader.readAsText(file);
    };
  }

  function openModal() {
    backdrop.classList.add("is-open");
    if (isAuthed()) renderDashboard();
    else renderLogin();
  }
  function closeModal() {
    backdrop.classList.remove("is-open");
  }
  function logout() {
    sessionStorage.removeItem(SESSION_KEY);
    toggleInlineEdit(false);
    bar.classList.remove("is-open");
    closeModal();
  }

  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-fc-admin-open]")) openModal();
    if (e.target === backdrop) closeModal();
  });
  document.getElementById("fc-bar-edit").onclick = function () { toggleInlineEdit(!editMode); };
  document.getElementById("fc-bar-save").onclick = function () { saveInlineTexts(); alert("Saved!"); };
  document.getElementById("fc-bar-open").onclick = openModal;
  document.getElementById("fc-bar-logout").onclick = logout;

  applySavedPageState();
  if (isAuthed()) bar.classList.add("is-open");
})();
