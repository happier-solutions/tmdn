function initializeDashboard(dashboard) {
  const DOM = [
    ["Sự nghiệp", "#1d4ed8"],
    ["Gia đình", "#c2410c"],
    ["Mối quan hệ", "#db2777"],
    ["Tu tập", "#7c3aed"],
    ["Tài chính", "#047857"],
    ["Sức khỏe", "#dc2626"],
    ["Phát triển bản thân", "#0e7490"],
    ["Đời sống thường nhật", "#a16207"],
    ["Dự án cá nhân/đầu tư", "#4d7c0f"],
  ];
  const ST = {
    todo: "Chưa làm",
    doing: "Đang làm",
    paused: "Tạm dừng",
    done: "Hoàn thành",
    cancelled: "Hủy",
  };
  const MO = {
    M: ["Must have", "Bắt buộc phải có", "#8e1b1b"],
    S: ["Should have", "Nên có", "#c2410c"],
    C: ["Could have", "Có thì tốt", "#0e7490"],
    W: ["Won't have", "Không làm lúc này", "#57534e"],
  };
  const EIS = {
    do: ["Làm ngay", "Quan trọng · Khẩn cấp", "#b91c1c"],
    plan: ["Lên lịch", "Quan trọng · Không khẩn cấp", "#1d4ed8"],
    delegate: ["Ủy quyền", "Không quan trọng · Khẩn cấp", "#a16207"],
    drop: ["Loại bỏ", "Không quan trọng · Không khẩn cấp", "#57534e"],
  };
  const IE = {
    quick: ["Ưu tiên thực hiện", "Impact cao · Effort thấp", "#047857"],
    major: ["Dự án quan trọng", "Impact cao · Effort cao", "#1d4ed8"],
    fill: ["Công việc nhỏ", "Impact thấp · Effort thấp", "#a16207"],
    avoid: ["Hạn chế / loại bỏ", "Impact thấp · Effort cao", "#57534e"],
  };
  const GTD = {
    next: ["Việc có thể làm tiếp", "Đã xác định hành động cụ thể", "#047857"],
    waiting: [
      "Đang chờ",
      "Cần phản hồi hoặc điều kiện từ bên ngoài",
      "#1d4ed8",
    ],
    project: ["Cần chia nhỏ", "Xác định bước làm tiếp theo", "#7c3aed"],
    someday: ["Có thể làm sau", "Xem lại khi có thời gian", "#57534e"],
  };
  const KEY = "tmdn-qtcd-v1";
  const $ = (s) => dashboard.querySelector(s);
  const esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const t0 = () => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  };
  const ymd = (d) =>
    d.getFullYear() +
    "-" +
    String(d.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(d.getDate()).padStart(2, "0");
  const left = (t) =>
    t.due ? (Date.parse(t.due) - Date.parse(ymd(t0()))) / 864e5 : null;
  const isOpen = (t) => t.status !== "done" && t.status !== "cancelled";
  const imp = (t) => t.impact >= 4,
    urg = (t) => {
      const d = left(t);
      return d !== null && d <= 3;
    };
  const eis = (t) =>
    imp(t) ? (urg(t) ? "do" : "plan") : urg(t) ? "delegate" : "drop";
  const ie = (t) =>
    t.impact >= 4
      ? t.effort >= 4
        ? "major"
        : "quick"
      : t.effort >= 4
        ? "avoid"
        : "fill";
  const fmtD = (t) => {
    if (!t.due) return "—";
    const d = left(t),
      [y, m, dd] = t.due.split("-");
    const s = dd + "/" + m;
    if (!isOpen(t)) return s;
    return d < 0
      ? `<span class="late">${s} · trễ ${-d}n</span>`
      : d === 0
        ? `<span class="late">Hôm nay</span>`
        : d <= 3
          ? `${s} · còn ${d}n`
          : s;
  };

  const allowedViews = ["list", "eis", "ie", "mo", "gtd"];
  let items = [];
  let view = "ie";
  let fDom = 0;
  let storageError = false;

  function storageMessage(message) {
    const status = $("#stateMessage");
    status.textContent = message;
    status.hidden = !message;
  }

  function readStored() {
    const stored = localStorage.getItem(KEY);
    return stored === null ? [] : validateItems(JSON.parse(stored));
  }

  function save(next) {
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
      items = next;
      storageError = false;
      storageMessage("");
      render();
      return true;
    } catch {
      storageMessage(
        "Trình duyệt không lưu được dữ liệu. Hãy thử lại hoặc xuất bản sao JSON.",
      );
      return false;
    }
  }

  function normalizeSearch(value) {
    return value
      .toLocaleLowerCase("vi")
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .replaceAll("đ", "d");
  }

  $("#fD").innerHTML =
    '<option value="0">Tất cả lĩnh vực</option>' +
    DOM.map((d, i) => `<option value="${i + 1}">${d[0]}</option>`).join("");
  $("#fS").innerHTML =
    '<option value="open">Đang mở</option><option value="all">Mọi trạng thái</option>' +
    Object.entries(ST)
      .map(([k, v]) => `<option value="${k}">${v}</option>`)
      .join("");
  const og = (lb, o, p) =>
    `<optgroup label="${lb}">` +
    Object.entries(o)
      .map(([k, v]) => `<option value="${p}:${k}">${v[0]}</option>`)
      .join("") +
    "</optgroup>";
  $("#fP").innerHTML =
    '<option value="">Mọi mức ưu tiên</option>' +
    og("Eisenhower", EIS, "e") +
    og("Impact – Effort", IE, "i") +
    og("MoSCoW", MO, "m") +
    og("GTD", GTD, "g");
  $("#iD").innerHTML = DOM.map(
    (d, i) => `<option value="${i + 1}">${d[0]}</option>`,
  ).join("");
  $("#iS").innerHTML = Object.entries(ST)
    .map(([k, v]) => `<option value="${k}">${v}</option>`)
    .join("");

  const dBadge = (n) =>
    `<span class="badge" style="background:${DOM[n - 1][1]}">${DOM[n - 1][0]}</span>`;
  const pBadge = (o, k) =>
    `<span class="badge" style="background:${o[k][2]}">${o[k][0]}</span>`;
  const prog = (g) => {
    const c = items.filter(
      (x) => x.parent === g.id && x.status !== "cancelled",
    );
    return c.length
      ? `${c.filter((x) => x.status === "done").length}/${c.length} việc`
      : "chưa có việc";
  };
  const score = (t) =>
    ({ do: 0, plan: 1, delegate: 2, drop: 3 })[eis(t)] * 100 +
    "MSCW".indexOf(t.moscow) * 10 +
    (5 - t.impact);

  function filtered() {
    const q = normalizeSearch($("#q").value.trim()),
      s = $("#fS").value,
      p = $("#fP").value,
      so = $("#sO").value;
    let r = items.filter(
      (t) =>
        (!fDom || t.domain === fDom) &&
        (s === "all" || (s === "open" ? isOpen(t) : t.status === s)) &&
        (!q || normalizeSearch(t.title + " " + t.note).includes(q)),
    );
    if (p) {
      const [a, k] = p.split(":");
      r = r.filter((t) =>
        a === "e"
          ? eis(t) === k
          : a === "i"
            ? ie(t) === k
            : a === "m"
              ? t.moscow === k
              : t.readiness === k,
      );
    }
    const cmp = {
      pri: (a, b) => score(a) - score(b),
      due: (a, b) => (a.due || "9999").localeCompare(b.due || "9999"),
      upd: (a, b) => b.updatedAt - a.updatedAt,
      imp: (a, b) => b.impact - a.impact || a.effort - b.effort,
      az: (a, b) => a.title.localeCompare(b.title, "vi"),
    }[so];
    return r.sort(cmp);
  }

  function renderTop() {
    const op = items.filter(isOpen),
      act = items.filter((t) => t.status !== "cancelled"),
      dn = act.filter((t) => t.status === "done").length;
    $("#kpi").innerHTML =
      `<div><b>${op.length}</b><span>Việc đang mở</span></div><div class="hot"><b>${op.filter((t) => eis(t) === "do").length}</b><span>Cần làm ngay</span></div><div class="late"><b>${op.filter((t) => left(t) !== null && left(t) < 0).length}</b><span>Quá hạn</span></div><div><b>${act.length ? Math.round((dn / act.length) * 100) : 0}%</b><span>Hoàn thành</span></div>`;
    $("#doms").innerHTML = DOM.map((d, i) => {
      const a = items.filter(
          (t) => t.domain === i + 1 && t.status !== "cancelled",
        ),
        o = a.filter(isOpen).length,
        pc = a.length ? Math.round(((a.length - o) / a.length) * 100) : 0;
      return `<button class="dom${fDom === i + 1 ? " on" : ""}" data-d="${i + 1}" aria-pressed="${fDom === i + 1}"><span style="display:flex;gap:6px;align-items:center"><span class="dot" style="background:${d[1]}"></span><span class="dn">${d[0]}</span></span><span class="dc">${o} đang mở · ${pc}% xong</span><span class="bar"><i style="width:${pc}%;background:${d[1]}"></i></span></button>`;
    }).join("");
  }

  function card(t) {
    return `<button type="button" class="card" data-id="${t.id}"><span class="dot" style="background:${DOM[t.domain - 1][1]}"></span><span><span class="ct">${esc(t.title)}${t.type === "goal" ? '<span class="tag">MỤC TIÊU</span>' : ""}</span><span class="cm">${DOM[t.domain - 1][0]} · I${t.impact}/E${t.effort} · ${MO[t.moscow][0]} · ${fmtD(t)}</span></span></button>`;
  }
  function grid(map, keyFn, cls, axis) {
    const r = filtered();
    return `<div class="mx ${cls}">${axis || ""}${Object.entries(map)
      .map(([k, v]) => {
        const xs = r.filter((t) => keyFn(t) === k);
        return `<div class="q" style="--qc:${v[2]}"><h3>${v[0]} <span class="num" style="color:var(--mu)">(${xs.length})</span></h3><div class="qs">${v[1]}</div>${xs.map(card).join("") || '<div class="qs">Trống</div>'}</div>`;
      })
      .join("")}</div>`;
  }

  function renderView() {
    dashboard.querySelectorAll("#tabs button").forEach((b) => {
      b.classList.toggle("on", b.dataset.v === view);
      b.setAttribute("aria-pressed", b.dataset.v === view);
    });
    const v = $("#view");
    if (view === "eis")
      v.innerHTML = grid(
        EIS,
        eis,
        "",
        '<div class="axis"><span>← Khẩn cấp: hạn ≤ 3 ngày hoặc quá hạn</span><span>Quan trọng: Impact ≥ 4</span></div>',
      );
    else if (view === "ie")
      v.innerHTML = grid(
        { quick: IE.quick, major: IE.major, fill: IE.fill, avoid: IE.avoid },
        ie,
        "",
        '<div class="axis"><span>Impact cao: ≥ 4</span><span>Effort cao: ≥ 4 →</span></div>',
      );
    else if (view === "mo") v.innerHTML = grid(MO, (t) => t.moscow, "mo");
    else if (view === "gtd") v.innerHTML = grid(GTD, (t) => t.readiness, "");
    else {
      const r = filtered();
      v.innerHTML = `<div class="list"><div class="row hd"><span>Công việc</span><span>Lĩnh vực</span><span>Trạng thái</span><span>Impact/Effort · Hạn</span><span>Ưu tiên</span><span></span></div>${r.map((t) => `<div class="row${t.status === "done" ? " done" : ""}" data-id="${t.id}"><button type="button" class="tt" data-ed>${esc(t.title)}${t.type === "goal" ? '<span class="tag">MỤC TIÊU</span>' : ""}<small>${t.type === "goal" ? prog(t) + " · " : ""}${t.parent && items.find((g) => g.id === t.parent) ? "↳ " + esc(items.find((g) => g.id === t.parent).title) : esc(t.note.slice(0, 80))}</small></button><span class="c-dom">${dBadge(t.domain)}</span><span class="c-st"><button class="st ${t.status}" data-st title="Bấm để chuyển trạng thái">${ST[t.status]}</button></span><span class="c-due num">I${t.impact} · E${t.effort}<br>${fmtD(t)}</span><span class="c-pr">${pBadge(EIS, eis(t))} ${pBadge(MO, t.moscow).replace(MO[t.moscow][0], t.moscow)}</span><span class="ic"><button data-ed aria-label="Sửa">✎</button><button data-rm aria-label="Xóa">✕</button></span></div>`).join("") || '<div class="empty">Không có việc nào khớp bộ lọc.</div>'}</div>`;
    }
  }
  const render = () => {
    renderTop();
    renderView();
  };

  /* form */
  const dF = $("#dF"),
    fm = $("#fm");
  let editing = null;
  function derive() {
    const t = {
      impact: +fm.impact.value || 3,
      effort: +fm.effort.value || 3,
      due: fm.due.value,
    };
    $("#dv").innerHTML =
      `<span>Tự xếp vào:</span>${pBadge(EIS, eis(t))}${pBadge(IE, ie(t))}`;
  }
  function openForm(t) {
    editing = t || null;
    $("#fTitle").textContent = t ? "Sửa việc" : "Thêm việc";
    $("#fDel").style.display = t ? "" : "none";
    const goals = items.filter(
      (g) => g.type === "goal" && (!t || g.id !== t.id),
    );
    $("#iP").innerHTML =
      '<option value="">— Không —</option>' +
      goals
        .map((g) => `<option value="${g.id}">${esc(g.title)}</option>`)
        .join("");
    const d = t || {
      title: "",
      type: "task",
      domain: fDom || 1,
      parent: "",
      status: "todo",
      due: "",
      impact: 3,
      effort: 3,
      moscow: "S",
      readiness: "next",
      note: "",
    };
    for (const k of [
      "title",
      "type",
      "domain",
      "status",
      "due",
      "impact",
      "effort",
      "moscow",
      "readiness",
      "note",
    ])
      fm[k].value = d[k] ?? "";
    fm.parent.value = d.parent || "";
    $("#lPar").style.display = fm.type.value === "goal" ? "none" : "";
    derive();
    dF.showModal();
    fm.title.focus();
  }
  fm.addEventListener("input", (e) => {
    derive();
    if (e.target.name === "type")
      $("#lPar").style.display = fm.type.value === "goal" ? "none" : "";
  });
  fm.addEventListener("submit", (e) => {
    e.preventDefault();
    const cl = (v) => Math.min(5, Math.max(1, Math.round(+v || 3)));
    const d = {
      title: fm.title.value.trim(),
      type: fm.type.value,
      domain: +fm.domain.value,
      status: fm.status.value,
      due: fm.due.value,
      impact: cl(fm.impact.value),
      effort: cl(fm.effort.value),
      moscow: fm.moscow.value,
      readiness: fm.readiness.value,
      note: fm.note.value.trim(),
      parent: fm.type.value === "goal" ? null : fm.parent.value || null,
      updatedAt: Date.now(),
    };
    if (!d.title || (d.due && !isValidDate(d.due))) {
      $("#dv").textContent = "Kiểm tra tên công việc và hạn chót.";
      return;
    }
    const current = editing && items.find((item) => item.id === editing.id);
    if (editing && current !== editing) {
      $("#dv").textContent =
        "Công việc đã thay đổi ở thẻ khác. Hãy mở lại để cập nhật.";
      return;
    }
    const task = { id: editing?.id ?? crypto.randomUUID(), ...d };
    const next = editing
      ? items.map((item) =>
          item.id === editing.id
            ? task
            : item.parent === editing.id && task.type !== "goal"
              ? { ...item, parent: null, updatedAt: d.updatedAt }
              : item,
        )
      : [...items, task];
    if (storageError || !save(next)) {
      $("#dv").textContent =
        "Chưa lưu được. Hãy kiểm tra quyền lưu dữ liệu hoặc khôi phục từ bản sao.";
      return;
    }
    dF.close();
    toast(editing ? "Đã cập nhật" : "Đã thêm");
  });
  $("#fCancel").onclick = () => dF.close();
  $("#fDel").onclick = () => {
    if (editing) {
      dF.close();
      remove(editing.id);
    }
  };

  let undo = null;
  let toastTimer;
  function remove(id) {
    if (storageError) return;
    const previous = items;
    const task = previous.find((item) => item.id === id);
    if (!task) return;
    const next = previous
      .filter((item) => item.id !== id)
      .map((item) =>
        item.parent === id
          ? { ...item, parent: null, updatedAt: Date.now() }
          : item,
      );
    if (!save(next)) return;
    undo = () => {
      if (items === next) save(previous);
    };
    toast("Đã xóa “" + task.title.slice(0, 40) + "”", true);
  }
  function toast(message, canUndo = false) {
    $("#tMsg").textContent = message;
    $("#tUndo").hidden = !canUndo;
    $("#toast").style.display = "flex";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      $("#toast").style.display = "none";
      undo = null;
    }, 5000);
  }
  $("#tUndo").onclick = () => {
    if (undo) undo();
    undo = null;
    $("#toast").style.display = "none";
  };

  /* interactions */
  const order = ["todo", "doing", "done"];
  dashboard.addEventListener("click", (e) => {
    const el = e.target;
    const dm = el.closest(".dom");
    if (dm) {
      const d = +dm.dataset.d;
      fDom = fDom === d ? 0 : d;
      $("#fD").value = fDom;
      render();
      return;
    }
    const tb = el.closest("#tabs button");
    if (tb) {
      view = tb.dataset.v;
      try {
        localStorage.setItem(KEY + "-v", view);
      } catch (_) {}
      renderView();
      return;
    }
    const row = el.closest("[data-id]");
    if (!row) return;
    const t = items.find((x) => x.id === row.dataset.id);
    if (!t) return;
    if (el.closest("[data-st]")) {
      const i = order.indexOf(t.status);
      if (!storageError)
        save(
          items.map((item) =>
            item.id === t.id
              ? {
                  ...item,
                  status: order[(i + 1) % order.length],
                  updatedAt: Date.now(),
                }
              : item,
          ),
        );
    } else if (el.closest("[data-rm]")) remove(t.id);
    else if (el.closest("[data-ed]") || row.classList.contains("card"))
      openForm(t);
  });
  ["q", "fS", "fP", "sO"].forEach((id) =>
    $("#" + id).addEventListener("input", renderView),
  );
  $("#fD").addEventListener("input", (e) => {
    fDom = +e.target.value;
    render();
  });
  $("#bAdd").onclick = () => openForm();

  /* export / import */
  const dIO = $("#dIO");
  $("#bExp").onclick = () => {
    $("#ioH").textContent = "Sao lưu JSON";
    $("#ioHint").textContent = "Tải tệp JSON hoặc sao chép để lưu dữ liệu.";
    $("#ioTxt").value = JSON.stringify(
      { schemaVersion: 1, exportedAt: new Date().toISOString(), items },
      null,
      2,
    );
    $("#ioTxt").readOnly = true;
    $("#ioFoot").innerHTML =
      '<button class="btn" id="ioClose">Đóng</button><button class="btn" id="ioCopy">Sao chép</button><button class="btn pri" id="ioDownload">Tải tệp JSON</button>';
    dIO.showModal();
  };
  $("#bImp").onclick = () => {
    $("#ioH").textContent = "Khôi phục từ JSON";
    $("#ioHint").textContent =
      "Dán nội dung file sao lưu hoặc chọn file. Gộp: giữ bản cập nhật mới hơn theo id. Thay thế: xóa toàn bộ dữ liệu hiện tại.";
    $("#ioTxt").value = "";
    $("#ioTxt").readOnly = false;
    $("#ioFoot").innerHTML =
      '<label class="btn l" style="display:inline-flex;align-items:center">Chọn file<input type="file" id="ioFile" accept=".json,application/json" hidden></label><button class="btn" id="ioClose">Hủy</button><button class="btn" id="ioMerge">Gộp</button><button class="btn pri" id="ioRep">Thay thế</button>';
    dIO.showModal();
  };

  function validateItems(list) {
    if (!Array.isArray(list)) throw new Error("Invalid item list");
    const byId = new Map();
    for (const item of list) {
      if (
        !item ||
        typeof item.id !== "string" ||
        !/^[a-z0-9-]+$/i.test(item.id) ||
        byId.has(item.id) ||
        typeof item.title !== "string" ||
        !item.title.trim() ||
        item.title.length > 160 ||
        !["task", "goal"].includes(item.type) ||
        !Number.isInteger(item.domain) ||
        !DOM[item.domain - 1] ||
        !Object.hasOwn(ST, item.status) ||
        !Object.hasOwn(MO, item.moscow) ||
        ![item.impact, item.effort].every(
          (score) => Number.isInteger(score) && score >= 1 && score <= 5,
        ) ||
        typeof item.note !== "string" ||
        item.note.length > 2000 ||
        !Number.isFinite(item.updatedAt) ||
        (item.due !== "" && !isValidDate(item.due)) ||
        (item.readiness !== undefined && !Object.hasOwn(GTD, item.readiness))
      )
        throw new Error("Invalid item");
      const {
        id,
        title,
        type,
        domain,
        status,
        moscow,
        impact,
        effort,
        note,
        updatedAt,
        due,
        readiness = "next",
        parent,
      } = item;
      byId.set(id, {
        id,
        title,
        type,
        domain,
        status,
        moscow,
        impact,
        effort,
        note,
        updatedAt,
        due,
        readiness,
        parent,
      });
    }
    return Array.from(byId.values(), (item) => ({
      ...item,
      parent:
        item.type === "task" && byId.get(item.parent)?.type === "goal"
          ? item.parent
          : null,
    }));
  }
  function isValidDate(value) {
    return (
      typeof value === "string" &&
      /^\d{4}-\d{2}-\d{2}$/.test(value) &&
      Number.isFinite(Date.parse(value)) &&
      new Date(value).toISOString().slice(0, 10) === value
    );
  }

  dIO.addEventListener("click", async (event) => {
    const button = event.target;
    switch (button.id) {
      case "ioClose":
        dIO.close();
        return;
      case "ioCopy":
        try {
          await navigator.clipboard.writeText($("#ioTxt").value);
          button.textContent = "Đã sao chép";
        } catch {
          $("#ioTxt").select();
          button.textContent = "Đã chọn văn bản";
        }
        return;
      case "ioDownload": {
        const url = URL.createObjectURL(
          new Blob([$("#ioTxt").value], { type: "application/json" }),
        );
        const link = document.createElement("a");
        link.href = url;
        link.download = "quan-tri-cuoc-doi.json";
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        return;
      }
      case "ioMerge":
      case "ioRep": {
        const replace = button.id === "ioRep";
        let incoming;
        try {
          const data = JSON.parse($("#ioTxt").value);
          if (!Array.isArray(data) && data?.schemaVersion !== 1)
            throw new Error("Invalid backup version");
          incoming = validateItems(Array.isArray(data) ? data : data.items);
        } catch {
          $("#ioHint").textContent = "Tệp JSON có dữ liệu không hợp lệ.";
          return;
        }
        if (
          replace &&
          (items.length || storageError) &&
          !window.confirm("Thay dữ liệu hiện tại bằng bản sao này?")
        )
          return;
        if (!replace && storageError) {
          $("#ioHint").textContent =
            "Hãy chọn Thay thế để khôi phục dữ liệu khi trình duyệt không đọc được bản hiện tại.";
          return;
        }
        const merged = new Map(
          (replace ? [] : items).map((item) => [item.id, item]),
        );
        for (const item of incoming) {
          const current = merged.get(item.id);
          if (!current || item.updatedAt > current.updatedAt)
            merged.set(item.id, item);
        }
        if (!save(validateItems([...merged.values()]))) {
          $("#ioHint").textContent = "Trình duyệt không lưu được dữ liệu.";
          return;
        }
        dIO.close();
        toast(`Đã nhập ${incoming.length} mục`);
      }
    }
  });
  dIO.addEventListener("change", async (event) => {
    const file = event.target.id === "ioFile" && event.target.files[0];
    if (!file) return;
    try {
      $("#ioTxt").value = await file.text();
    } catch {
      $("#ioHint").textContent = "Không đọc được tệp.";
    }
  });

  function load() {
    try {
      items = readStored();
      storageError = false;
      storageMessage("");
    } catch {
      storageError = true;
      storageMessage(
        "Không đọc được dữ liệu trong trình duyệt. Anh có thể khôi phục từ bản sao JSON.",
      );
    }
    render();
  }

  try {
    const savedView = localStorage.getItem(KEY + "-v");
    if (allowedViews.includes(savedView)) view = savedView;
  } catch {
    /* The default view works without stored preferences. */
  }
  window.addEventListener("storage", (event) => {
    if (event.key === KEY || event.key === null) load();
  });
  load();
  $("[data-life-board]").hidden = false;
}

document.querySelectorAll("life-dashboard").forEach(initializeDashboard);
