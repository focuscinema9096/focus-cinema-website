/* Focus AI — Voice-Controlled Admin Assistant (Admin-Only, Never Visible to Public) */
(function () {
  "use strict";

  var SESSION_KEY = "fc_admin_session_v1";
  var CLIENTS_KEY = "fc_admin_clients_v1";
  var PKGS_KEY = "fc_admin_pkg_pdfs_v1";
  var EDITS_KEY = "fc_editor_edits_v1";
  var PAGE_PREFIX = "fc_admin_page_v3_";

  var MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  var SHORT_MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

  var state = {
    open: false,
    listening: false,
    lang: "en-IN",
    recognition: null,
    logs: []
  };

  function isAuthed() {
    try {
      return sessionStorage.getItem(SESSION_KEY) === "1";
    } catch (_) {
      return false;
    }
  }

  function pageKey() {
    return PAGE_PREFIX + (location.pathname.replace(/\/+$/, "") || "/");
  }

  function loadJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  }

  function todayIndian() {
    var d = new Date();
    var dd = String(d.getDate()).padStart(2, "0");
    var mm = String(d.getMonth() + 1).padStart(2, "0");
    return dd + "/" + mm + "/" + d.getFullYear();
  }

  function parseAmountToken(str) {
    if (!str) return 0;
    var clean = String(str).replace(/,/g, "").trim().toLowerCase();
    var m = clean.match(/(\d+(?:\.\d+)?)\s*(k|lakh|lac)?/);
    if (!m) return 0;
    var num = parseFloat(m[1]);
    if (m[2] === "k") num *= 1000;
    if (m[2] === "lakh" || m[2] === "lac") num *= 100000;
    return Math.round(num);
  }

  function parseIndianDate(text) {
    var lower = text.toLowerCase();
    if (/\b(today|aaj|आज)\b/.test(lower)) {
      var d0 = new Date();
      return {
        date: todayIndian(),
        month: MONTHS[d0.getMonth()],
        year: String(d0.getFullYear())
      };
    }
    if (/\b(tomorrow|kal|कल)\b/.test(lower)) {
      var d1 = new Date(Date.now() + 86400000);
      return {
        date: String(d1.getDate()).padStart(2, "0") + "/" + String(d1.getMonth() + 1).padStart(2, "0") + "/" + d1.getFullYear(),
        month: MONTHS[d1.getMonth()],
        year: String(d1.getFullYear())
      };
    }

    // DD/MM/YYYY or DD-MM-YYYY
    var numMatch = text.match(/\b(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})\b/);
    if (numMatch) {
      var dd = numMatch[1].padStart(2, "0");
      var mmNum = parseInt(numMatch[2], 10);
      var yyyy = numMatch[3].length === 2 ? "20" + numMatch[3] : numMatch[3];
      var mIdx = Math.max(0, Math.min(11, mmNum - 1));
      return {
        date: dd + "/" + String(mIdx + 1).padStart(2, "0") + "/" + yyyy,
        month: MONTHS[mIdx],
        year: yyyy
      };
    }

    // "15 Jan 2027" or "5 December 2026"
    var wordMatch = lower.match(/\b(\d{1,2})(?:st|nd|rd|th)?\s+(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\s*(\d{4})?\b/);
    if (wordMatch) {
      var day = wordMatch[1].padStart(2, "0");
      var mShort = wordMatch[2].slice(0, 3);
      var idx = SHORT_MONTHS.indexOf(mShort);
      var yr = wordMatch[3] || String(new Date().getFullYear());
      return {
        date: day + "/" + String(idx + 1).padStart(2, "0") + "/" + yr,
        month: MONTHS[idx],
        year: yr
      };
    }

    var now = new Date();
    return {
      date: todayIndian(),
      month: MONTHS[now.getMonth()],
      year: String(now.getFullYear())
    };
  }

  function sortClientsDateWise(list) {
    return list.slice().sort(function (a, b) {
      function toKey(c) {
        var d = (c.date || "").match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
        if (d) return d[3] + d[2] + d[1];
        var mIdx = MONTHS.indexOf(c.month);
        return (c.year || "2026") + String(mIdx >= 0 ? mIdx + 1 : 1).padStart(2, "0") + "01";
      }
      return toKey(a).localeCompare(toKey(b));
    });
  }

  function notifyAppUpdate() {
    window.dispatchEvent(new CustomEvent("focusai:updated"));
    if (typeof window.fcRefreshControlPanel === "function") {
      window.fcRefreshControlPanel();
    }
    if (typeof window.fcRefreshEditorPortal === "function") {
      window.fcRefreshEditorPortal();
    }
  }

  function triggerClientPdfUpload(clientQuery) {
    var clients = loadJSON(CLIENTS_KEY, []);
    var idx = -1;
    if (clientQuery) {
      var q = clientQuery.toLowerCase();
      idx = clients.findIndex(function (c) {
        return (c.client || "").toLowerCase().indexOf(q) !== -1;
      });
    }
    if (idx === -1 && clients.length > 0) {
      idx = clients.length - 1;
    }
    if (idx === -1) {
      return { ok: false, msg: "No clients found in the sheet yet. Add a client first." };
    }

    var input = document.createElement("input");
    input.type = "file";
    input.accept = "application/pdf,.pdf";
    input.style.display = "none";
    document.body.appendChild(input);
    input.onchange = function () {
      var file = input.files && input.files[0];
      if (!file) {
        input.remove();
        return;
      }
      var reader = new FileReader();
      reader.onload = function (ev) {
        var fresh = loadJSON(CLIENTS_KEY, []);
        if (fresh[idx]) {
          fresh[idx].billData = ev.target.result;
          fresh[idx].billName = file.name;
          saveJSON(CLIENTS_KEY, fresh);
          notifyAppUpdate();
          addLog("ai", "PDF \"" + file.name + "\" attached to client #" + (idx + 1) + " (" + fresh[idx].client + ").");
        }
        input.remove();
      };
      reader.readAsDataURL(file);
    };
    input.click();
    return {
      ok: true,
      msg: "Select the PDF file for client #" + (idx + 1) + " (" + (clients[idx].client || "Client") + ")."
    };
  }

  function parseClientFields(text) {
    var lower = text.toLowerCase();
    var dateInfo = parseIndianDate(text);

    // Fee & Advance
    var feeMatch = lower.match(/(?:fee|total|amount|charge|rate|budget|पैसे|फीस|टोटल)\s*(?:is|of|:|=|₹|rs\.?)?\s*([₹\d,\.]+\s*(?:k|lakh|lac)?)/i);
    var advMatch = lower.match(/(?:advance|adv|paid\s+advance|एडवांस)\s*(?:is|of|:|=|₹|rs\.?)?\s*([₹\d,\.]+\s*(?:k|lakh|lac)?)/i);
    var fee = feeMatch ? parseAmountToken(feeMatch[1]) : 0;
    var advance = advMatch ? parseAmountToken(advMatch[1]) : 0;

    // Fallback bare rupee number if fee wasn't matched
    if (!fee) {
      var bareRs = text.match(/(?:₹|rs\.?)\s*([\d,]+(?:\.\d+)?\s*(?:k|lakh|lac)?)/i);
      if (bareRs) fee = parseAmountToken(bareRs[1]);
    }

    // Payment status
    var payment = "Pending";
    if (/\b(full\s*paid|paid\s*full|settled|complete\s*payment|पूरा\s*पेमेंट)\b/i.test(lower)) {
      payment = "Paid";
      if (fee && !advance) advance = fee;
    } else if (advance > 0 || /\badvance\b/i.test(lower)) {
      payment = "Advance";
    }

    // Project / Shoot type
    var project = "Video Production";
    var projExplicit = text.match(/(?:project|shoot|work|for\s+shoot|काम|शूट)\s*(?:is|:|=)?\s*([A-Za-z0-9 &+\-]{3,40}?)(?=\s+(?:on|at|in|date|fee|total|advance|adv|location|for|₹|\d{1,2}[\/\-])|$|,)/i);
    if (projExplicit) {
      project = projExplicit[1].trim();
    } else if (/wedding|शादी/i.test(lower)) project = "Wedding Shoot";
    else if (/drone|ड्रोन/i.test(lower)) project = "Drone Shoot";
    else if (/real\s*estate|property|प्रॉपर्टी/i.test(lower)) project = "Real Estate Shoot";
    else if (/reel|रील/i.test(lower)) project = "Reels Production";
    else if (/commercial|brand\s*film|ad\s*film/i.test(lower)) project = "Brand Film";
    else if (/website|software|digital/i.test(lower)) project = "Digital Solution";

    // Location
    var locationStr = "";
    var locMatch = text.match(/(?:location|at|in|लोकेशन)\s*(?:is|:|=)?\s*([A-Za-z][A-Za-z\s]{2,28}?)(?=\s+(?:on|date|fee|total|advance|adv|project|shoot|for|₹|\d{1,2}[\/\-])|$|,)/i);
    if (locMatch && !/^(january|february|march|april|may|june|july|august|september|october|november|december|sheet|website|admin)$/i.test(locMatch[1].trim())) {
      locationStr = locMatch[1].trim();
    }

    // Client Name
    var clientName = "";
    var clientMatch = text.match(/(?:client(?:\s+name)?|name|क्लाइंट(?:\s+का\s+नाम)?)\s*(?:is|:|=)?\s*([A-Za-z0-9][A-Za-z0-9\s.&()\-]{1,42}?)(?=\s+(?:for|project|shoot|on|at|in|date|fee|total|advance|adv|location|₹|\d{1,2}[\/\-])|$|,)/i);
    if (clientMatch) {
      clientName = clientMatch[1].trim();
    }

    var status = "Scheduled";
    if (/\bdelivered\b/i.test(lower)) status = "Delivered";
    else if (/\bin\s*edit|editing\b/i.test(lower)) status = "In Edit";
    else if (/\bshot\s*done|completed\b/i.test(lower)) status = "Shot Done";

    return {
      month: dateInfo.month,
      year: dateInfo.year,
      client: clientName || "New Client",
      project: project,
      date: dateInfo.date,
      bookingDate: todayIndian(),
      location: locationStr,
      deliverables: "",
      fee: fee,
      advance: advance,
      payment: payment,
      status: status,
      notes: "Added via Focus AI"
    };
  }

  function executeCommand(rawText) {
    var text = (rawText || "").trim();
    if (!text) return;
    addLog("user", text);
    var lower = text.toLowerCase();

    // 1. Open Control Panel / Sheet / Editor Portal
    if (/^(open|go to|show)\s+(sheet|control panel|admin studio|clients)$/i.test(lower)) {
      addLog("ai", "Opening Focus Control Panel...");
      window.location.href = "/admin-studio.html";
      return;
    }
    if (/^(open|go to|show)\s+(editor\s+portal|editor\s+dashboard|editors?)$/i.test(lower)) {
      addLog("ai", "Opening Editor Portal...");
      window.location.href = "/editor-portal.html";
      return;
    }

    // 1a. Create Editor Account (Admin only)
    if (/\b(create|add|new)\s+editor\b/i.test(lower)) {
      var nmM = text.match(/(?:create|add|new)\s+editor\s+([A-Za-z][A-Za-z\s]{1,28}?)(?=\s+(?:id|pass|password|role)|$)/i);
      var idM = text.match(/\bid\s+([A-Za-z0-9_\-]{2,24})/i);
      var psM = text.match(/\b(?:pass|password|passcode)\s+(\S{3,30})/i);
      var edName = nmM ? nmM[1].trim() : "New Editor";
      var edId = idM ? idM[1].trim() : edName.toLowerCase().replace(/[^a-z0-9]+/g, "");
      var edPass = psM ? psM[1].trim() : "editor2026";
      var accs = loadJSON("fc_editors_accounts_v1", []);
      accs.push({ id: edId, name: edName, role: "Video Editor", passcode: edPass });
      saveJSON("fc_editors_accounts_v1", accs);
      notifyAppUpdate();
      addLog("ai", "Created Editor Login — Name: " + edName + " | ID: " + edId + " | Password: " + edPass);
      return;
    }

    // 1b. Log / Assign Editor Work or Mark Editor Salary Received
    if (/\b(add|log|assign)\s+edit\b/i.test(lower)) {
      var dInfo = parseIndianDate(text);
      var edMatch = text.match(/\b(?:for|to|editor)\s+([A-Za-z][A-Za-z\s]{1,28}?)(?=\s+(?:client|work|on|salary|₹)|$|,)/i);
      var clMatch = text.match(/\bclient\s+([A-Za-z0-9\s.&()\-]{2,36}?)(?=\s+(?:work|on|salary|₹)|$|,)/i);
      var wkMatch = text.match(/\bwork\s+([A-Za-z0-9\s.&+\-]{2,40}?)(?=\s+(?:on|salary|₹|status)|$|,)/i);
      var salMatch = lower.match(/(?:salary|pay)\s*(?:is|of|:|=|₹|rs\.?)?\s*([₹\d,\.]+\s*(?:k|lakh|lac)?)/i);
      var salVal = salMatch ? parseAmountToken(salMatch[1]) : 0;
      var salDone = /\b(received|paid)\b/i.test(lower);
      var accList = loadJSON("fc_editors_accounts_v1", []);
      var rawEdName = edMatch ? edMatch[1].trim() : "Focus Editor";
      var matchedAcc = accList.find(function (a) {
        return a.name.toLowerCase().indexOf(rawEdName.toLowerCase()) !== -1 || a.id.toLowerCase() === rawEdName.toLowerCase();
      });
      var edits = loadJSON(EDITS_KEY, []);
      var entry = {
        id: "ed_" + Date.now(),
        editorId: matchedAcc ? matchedAcc.id : "editor1",
        editorName: matchedAcc ? matchedAcc.name : rawEdName,
        client: clMatch ? clMatch[1].trim() : "Studio Client",
        workName: wkMatch ? wkMatch[1].trim() : "Video Edit",
        date: dInfo.normalized || dInfo.date,
        month: dInfo.month,
        year: dInfo.year,
        status: /\bassign\b/i.test(lower) ? "Assigned" : (/\b(completed|done|delivered)\b/i.test(lower) ? "Completed" : "Editing Now"),
        salary: salVal,
        salaryStatus: salDone ? "Received" : "Pending",
        paymentDate: salDone ? todayIndian() : "",
        notes: "Added via Focus AI"
      };
      edits.push(entry);
      saveJSON(EDITS_KEY, edits);
      notifyAppUpdate();
      addLog("ai", "Logged edit for " + entry.editorName + ": " + entry.client + " — " + entry.workName + " (" + entry.date + ", Salary: ₹" + entry.salary + " " + entry.salaryStatus + ").");
      return;
    }

    if (/\b(mark|set)\s+salary\s+(received|paid)\b/i.test(lower)) {
      var targetEd = text.match(/(?:for|of)\s+([A-Za-z0-9\s.&()\-]{2,36}?)(?=\s+(?:on|₹)|$)/i);
      var qEd = targetEd ? targetEd[1].trim().toLowerCase() : "";
      var dPay = parseIndianDate(text).date;
      var listEd = loadJSON(EDITS_KEY, []);
      var updatedCount = 0;
      listEd.forEach(function (item) {
        if (!qEd || (item.editorName || "").toLowerCase().indexOf(qEd) !== -1 || (item.client || "").toLowerCase().indexOf(qEd) !== -1) {
          if (item.salaryStatus !== "Received") {
            item.salaryStatus = "Received";
            item.paymentDate = dPay;
            updatedCount++;
          }
        }
      });
      saveJSON(EDITS_KEY, listEd);
      notifyAppUpdate();
      addLog("ai", updatedCount ? ("Marked " + updatedCount + " edit salary entry(s) as Received on " + dPay + ".") : "No pending salary entries matched.");
      return;
    }

    // 2. Packages & Quotations Vault
    if (/(open|show|filter|go to).*?(package|quotation|vault|पैकेज)/i.test(lower)) {
      var cat = "all";
      if (/wedding|शादी/i.test(lower)) cat = "Wedding";
      else if (/monthly|मंथली/i.test(lower)) cat = "Monthly";
      else if (/real\s*estate|property/i.test(lower)) cat = "Real Estate";
      else if (/corporate|brand/i.test(lower)) cat = "Corporate";

      if (location.pathname.indexOf("admin-studio") !== -1 && typeof window.fcOpenVaultTab === "function") {
        window.fcOpenVaultTab(cat);
        addLog("ai", "Opened Packages & Quotations Vault" + (cat !== "all" ? " (" + cat + ")" : "") + ".");
      } else {
        window.location.href = "/admin-studio.html#vault";
        addLog("ai", "Navigating to Packages & Quotations Vault...");
      }
      return;
    }

    // 3. Attach / Upload Bill PDF for a client
    if (/(upload|attach|add)\s+(bill|pdf)|पीडीएफ/i.test(lower)) {
      var forClient = text.match(/(?:for|to|client)\s+([A-Za-z0-9\s.&()\-]{2,40})$/i);
      var res = triggerClientPdfUpload(forClient ? forClient[1].trim() : "");
      addLog("ai", res.msg);
      return;
    }

    // 4. Download Website HTML
    if (/(download|export)\s+(website\s+)?html/i.test(lower)) {
      if (typeof window.fcAdminDownloadHtml === "function") {
        window.fcAdminDownloadHtml();
        addLog("ai", "Downloaded full website HTML snapshot.");
      } else {
        addLog("ai", "HTML download is available from any public page's Admin bar.");
      }
      return;
    }

    // 5. Toggle Inline Edit Mode
    if (/(enable|start|toggle)\s+edit/i.test(lower)) {
      if (typeof window.fcAdminToggleEdit === "function") {
        window.fcAdminToggleEdit();
        addLog("ai", "Toggled live inline text editing on this page.");
      } else {
        addLog("ai", "Open any public page (e.g. Home) and unlock Admin to edit text inline.");
      }
      return;
    }

    // 6. Edit Headline / Hero Text
    var headMatch = text.match(/(?:change|edit|set|update)\s+(?:main\s+)?(?:heading|headline|title|hero)\s+(?:to\s+)?["“]?(.+?)["”]?$/i);
    if (headMatch) {
      var newHead = headMatch[1].trim();
      var h1 = document.querySelector("main h1, section h1, h1");
      if (h1) {
        h1.textContent = newHead;
        var st = loadJSON(pageKey(), { texts: {}, hiddenIds: [], customSections: [] });
        var eid = h1.getAttribute("data-fc-eid") || "h1-0";
        st.texts[eid] = newHead;
        saveJSON(pageKey(), st);
        addLog("ai", "Updated page headline to: \"" + newHead + "\".");
      } else {
        addLog("ai", "No main headline found on this view.");
      }
      return;
    }

    // 7. Hide / Show Section
    var secToggle = text.match(/^(hide|show)\s+section\s+(.+)$/i);
    if (secToggle) {
      var action = secToggle[1].toLowerCase();
      var target = secToggle[2].trim().toLowerCase();
      var sections = Array.from(document.querySelectorAll("section, [data-fc-sid]"));
      var found = sections.find(function (s) {
        var id = (s.id || "").toLowerCase();
        var txt = (s.querySelector("h1,h2,h3")?.textContent || "").toLowerCase();
        return id.indexOf(target) !== -1 || txt.indexOf(target) !== -1;
      });
      if (found) {
        var sid = found.getAttribute("data-fc-sid") || found.id;
        var pageSt = loadJSON(pageKey(), { texts: {}, hiddenIds: [], customSections: [] });
        if (action === "hide") {
          found.style.display = "none";
          if (sid && pageSt.hiddenIds.indexOf(sid) === -1) pageSt.hiddenIds.push(sid);
        } else {
          found.style.display = "";
          pageSt.hiddenIds = pageSt.hiddenIds.filter(function (x) { return x !== sid; });
        }
        saveJSON(pageKey(), pageSt);
        addLog("ai", (action === "hide" ? "Hidden" : "Shown") + " section matching \"" + target + "\".");
      } else {
        addLog("ai", "Could not find a section matching \"" + target + "\" on this page.");
      }
      return;
    }

    // 8. Add Custom Section
    var addSec = text.match(/^add\s+section\s+(.+)$/i);
    if (addSec) {
      if (typeof window.fcAdminAddSection === "function") {
        window.fcAdminAddSection(addSec[1].trim());
        addLog("ai", "Added new section: \"" + addSec[1].trim() + "\".");
      } else {
        addLog("ai", "Navigate to a public page to insert a new website section.");
      }
      return;
    }

    // 9. Update Existing Client or Add New Client (Number-wise & Date-wise)
    var isUpdate = /\b(update|edit|modify)\s+client\b/i.test(lower);
    var isAddClient = /\b(add|new|create|save|book)\s+(client|shoot|booking|entry)\b|क्लाइंट|शूट/i.test(lower) ||
      (/(?:fee|advance|₹|\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4})/i.test(lower) && /\b(client|for)\b/i.test(lower));

    if (isUpdate || isAddClient) {
      var parsed = parseClientFields(text);
      var clients = loadJSON(CLIENTS_KEY, []);

      if (isUpdate && parsed.client && parsed.client !== "New Client") {
        var matchIdx = clients.findIndex(function (c) {
          return (c.client || "").toLowerCase().indexOf(parsed.client.toLowerCase()) !== -1;
        });
        if (matchIdx !== -1) {
          var existing = clients[matchIdx];
          if (parsed.fee) existing.fee = parsed.fee;
          if (parsed.advance) existing.advance = parsed.advance;
          if (parsed.payment !== "Pending" || parsed.advance > 0) existing.payment = parsed.payment;
          if (parsed.location) existing.location = parsed.location;
          if (/\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}/.test(text)) {
            existing.date = parsed.date;
            existing.month = parsed.month;
            existing.year = parsed.year;
          }
          clients = sortClientsDateWise(clients);
          saveJSON(CLIENTS_KEY, clients);
          notifyAppUpdate();
          addLog("ai", "Updated client \"" + existing.client + "\" (" + existing.date + ", Fee: ₹" + (existing.fee || 0) + ", Adv: ₹" + (existing.advance || 0) + ", " + existing.payment + ").");
          return;
        }
      }

      clients.push(parsed);
      clients = sortClientsDateWise(clients);
      saveJSON(CLIENTS_KEY, clients);
      notifyAppUpdate();
      var rowNum = clients.indexOf(parsed) + 1;
      addLog(
        "ai",
        "Saved Client #" + rowNum + ": " + parsed.client + " | " + parsed.project +
        " | Date: " + parsed.date + " (" + parsed.month + " " + parsed.year + ")" +
        " | Fee: ₹" + parsed.fee + " | Adv: ₹" + parsed.advance + " (" + parsed.payment + ")."
      );
      return;
    }

    addLog(
      "ai",
      "Try commands like: \"Add client Sharma Wedding for Wedding Shoot on 18/01/2027 fee 25000 advance 8000 at Vasai\", \"Upload PDF for Sharma\", \"Open Wedding Packages\", or \"Change headline to Focus Cinema Studio\"."
    );
  }

  function addLog(role, msg) {
    state.logs.push({ role: role, msg: msg, time: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }) });
    renderLogs();
  }

  function renderLogs() {
    var box = document.getElementById("fc-ai-logs");
    if (!box) return;
    box.innerHTML = "";
    state.logs.slice(-14).forEach(function (item) {
      var div = document.createElement("div");
      div.style.cssText =
        "padding:10px 12px;border-radius:14px;font-size:12.5px;line-height:1.45;margin-bottom:8px;" +
        (item.role === "user"
          ? "background:#111111;color:#ffffff;margin-left:24px;"
          : "background:rgba(255,255,255,0.85);color:#111111;border:1px solid rgba(0,0,0,0.08);margin-right:16px;");
      var tag = document.createElement("div");
      tag.style.cssText = "font-size:10px;opacity:0.6;margin-bottom:3px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;";
      tag.textContent = (item.role === "user" ? "You" : "Focus AI") + " · " + item.time;
      var body = document.createElement("div");
      body.textContent = item.msg;
      div.appendChild(tag);
      div.appendChild(body);
      box.appendChild(div);
    });
    box.scrollTop = box.scrollHeight;
  }

  function toggleVoice() {
    var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      addLog("ai", "Voice recognition is not supported in this browser. Type your command below instead.");
      return;
    }

    if (state.listening && state.recognition) {
      state.recognition.stop();
      return;
    }

    var rec = new SpeechRec();
    rec.lang = state.lang;
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    state.recognition = rec;
    state.listening = true;
    updateMicUi();

    var inputEl = document.getElementById("fc-ai-input");
    var finalTranscript = "";

    rec.onresult = function (event) {
      var interim = "";
      for (var i = event.resultIndex; i < event.results.length; i++) {
        var t = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalTranscript += t + " ";
        else interim += t;
      }
      if (inputEl) inputEl.value = (finalTranscript + interim).trim();
    };

    rec.onerror = function (ev) {
      state.listening = false;
      updateMicUi();
      addLog("ai", "Mic error (" + (ev.error || "blocked") + "). You can type your command below.");
    };

    rec.onend = function () {
      state.listening = false;
      updateMicUi();
      var cmd = (finalTranscript || (inputEl ? inputEl.value : "")).trim();
      if (cmd) {
        if (inputEl) inputEl.value = "";
        executeCommand(cmd);
      }
    };

    rec.start();
  }

  function updateMicUi() {
    var btn = document.getElementById("fc-ai-mic");
    if (!btn) return;
    if (state.listening) {
      btn.textContent = "Listening... Tap to Stop";
      btn.style.background = "#b91c1c";
      btn.style.color = "#ffffff";
    } else {
      btn.textContent = "Speak to Work (" + (state.lang === "hi-IN" ? "Hindi" : "English") + ")";
      btn.style.background = "#111111";
      btn.style.color = "#ffffff";
    }
  }

  function ensureDrawer() {
    if (!isAuthed()) return null;
    var existing = document.getElementById("fc-ai-drawer");
    if (existing) return existing;

    var wrap = document.createElement("div");
    wrap.id = "fc-ai-drawer";
    wrap.style.cssText =
      "position:fixed;right:20px;bottom:84px;width:min(410px,calc(100vw - 32px));max-height:76vh;" +
      "display:none;flex-direction:column;border-radius:24px;z-index:2147483644;" +
      "background:rgba(248,247,244,0.92);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);" +
      "border:1px solid rgba(17,17,17,0.12);box-shadow:0 24px 60px rgba(0,0,0,0.22);" +
      "font-family:Inter,-apple-system,BlinkMacSystemFont,sans-serif;overflow:hidden;";

    wrap.innerHTML =
      '<div style="padding:14px 16px;border-bottom:1px solid rgba(0,0,0,0.08);display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
        '<div style="display:flex;align-items:center;gap:8px;">' +
          '<span style="width:9px;height:9px;border-radius:999px;background:#b91c1c;display:inline-block;"></span>' +
          '<div>' +
            '<div style="font-size:13px;font-weight:700;color:#111111;letter-spacing:-0.01em;">Focus AI</div>' +
            '<div style="font-size:10.5px;color:#666666;">Admin Speak-to-Work Assistant</div>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:6px;">' +
          '<button id="fc-ai-lang" type="button" style="border:1px solid rgba(0,0,0,0.14);background:#ffffff;color:#111111;border-radius:999px;padding:4px 9px;font-size:11px;font-weight:600;cursor:pointer;">EN-IN</button>' +
          '<button id="fc-ai-close" type="button" style="border:none;background:rgba(0,0,0,0.07);color:#111111;border-radius:999px;width:26px;height:26px;font-size:14px;cursor:pointer;">×</button>' +
        '</div>' +
      '</div>' +
      '<div style="padding:10px 14px 4px;display:flex;flex-wrap:wrap;gap:6px;">' +
        '<button type="button" data-ai-chip="Add client Demo Shoot for Drone Shoot on 20/01/2027 fee 15000 advance 5000 at Mumbai" style="border:1px solid rgba(0,0,0,0.1);background:#fff;border-radius:999px;padding:4px 10px;font-size:11px;cursor:pointer;">+ Add Client</button>' +
        '<button type="button" data-ai-chip="Upload PDF" style="border:1px solid rgba(0,0,0,0.1);background:#fff;border-radius:999px;padding:4px 10px;font-size:11px;cursor:pointer;">Attach Bill PDF</button>' +
        '<button type="button" data-ai-chip="Open Packages Vault" style="border:1px solid rgba(0,0,0,0.1);background:#fff;border-radius:999px;padding:4px 10px;font-size:11px;cursor:pointer;">Packages Vault</button>' +
        '<button type="button" data-ai-chip="Open Sheet" style="border:1px solid rgba(0,0,0,0.1);background:#fff;border-radius:999px;padding:4px 10px;font-size:11px;cursor:pointer;">Client Sheet</button>' +
      '</div>' +
      '<div id="fc-ai-logs" style="flex:1;overflow-y:auto;padding:12px 14px;min-height:170px;max-height:320px;"></div>' +
      '<div style="padding:10px 14px 14px;border-top:1px solid rgba(0,0,0,0.08);background:rgba(255,255,255,0.65);">' +
        '<button id="fc-ai-mic" type="button" style="width:100%;padding:9px 12px;border:none;border-radius:12px;background:#111111;color:#ffffff;font-size:12px;font-weight:600;cursor:pointer;margin-bottom:8px;">Speak to Work (English)</button>' +
        '<form id="fc-ai-form" style="display:flex;gap:6px;">' +
          '<input id="fc-ai-input" type="text" placeholder="Speak or type command..." style="flex:1;padding:9px 12px;border-radius:12px;border:1px solid rgba(0,0,0,0.15);background:#ffffff;font-size:12.5px;color:#111111;outline:none;" />' +
          '<button type="submit" style="padding:9px 14px;border:none;border-radius:12px;background:#b91c1c;color:#ffffff;font-size:12px;font-weight:600;cursor:pointer;">Run</button>' +
        '</form>' +
      '</div>';

    document.body.appendChild(wrap);

    document.getElementById("fc-ai-close").onclick = close;
    document.getElementById("fc-ai-mic").onclick = toggleVoice;
    document.getElementById("fc-ai-lang").onclick = function () {
      state.lang = state.lang === "en-IN" ? "hi-IN" : "en-IN";
      this.textContent = state.lang.toUpperCase();
      updateMicUi();
    };
    document.getElementById("fc-ai-form").onsubmit = function (e) {
      e.preventDefault();
      var inp = document.getElementById("fc-ai-input");
      if (inp && inp.value.trim()) {
        var val = inp.value.trim();
        inp.value = "";
        executeCommand(val);
      }
    };
    wrap.querySelectorAll("[data-ai-chip]").forEach(function (chip) {
      chip.onclick = function () {
        var cmd = chip.getAttribute("data-ai-chip");
        if (cmd.indexOf("Add client Demo") === 0) {
          var inp = document.getElementById("fc-ai-input");
          if (inp) {
            inp.value = cmd;
            inp.focus();
          }
          return;
        }
        executeCommand(cmd);
      };
    });

    if (state.logs.length === 0) {
      addLog("ai", "Focus AI ready. Speak or type to add clients date-wise, attach bill PDFs, open Packages Vault, or edit website sections.");
    } else {
      renderLogs();
    }
    return wrap;
  }

  function open() {
    if (!isAuthed()) return;
    var d = ensureDrawer();
    if (!d) return;
    state.open = true;
    d.style.display = "flex";
    var inp = document.getElementById("fc-ai-input");
    if (inp) inp.focus();
  }

  function close() {
    state.open = false;
    var d = document.getElementById("fc-ai-drawer");
    if (d) d.style.display = "none";
  }

  function toggle() {
    if (!isAuthed()) return;
    if (state.open) close();
    else open();
  }

  window.FocusAI = {
    open: open,
    close: close,
    toggle: toggle,
    runCommand: executeCommand
  };
})();
