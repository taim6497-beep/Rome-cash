import React, { useState, useRef } from "react";

/* ============ بيانات وهمية ============ */
const INITIAL_BALANCE = 2450000; // IQD
const CONTACTS = [
  { id: 1, name: "أحمد الجبوري", phone: "0790 123 4567", initials: "أج" },
  { id: 2, name: "سارة محمود", phone: "0770 987 6543", initials: "سم" },
  { id: 3, name: "ليث العزاوي", phone: "0750 456 7890", initials: "لع" },
  { id: 4, name: "نور الهاشمي", phone: "0781 222 3344", initials: "نه" },
];
const INITIAL_HISTORY = [
  { id: "t1", type: "out", name: "أحمد الجبوري", amount: 150000, date: "اليوم، 10:24 ص", status: "مكتملة" },
  { id: "t2", type: "in", name: "إيداع - بطاقة ماستركارد", amount: 500000, date: "أمس، 6:10 م", status: "مكتملة" },
  { id: "t3", type: "out", name: "سارة محمود", amount: 75000, date: "أمس، 2:45 م", status: "مكتملة" },
  { id: "t4", type: "out", name: "فاتورة الكهرباء", amount: 42000, date: "18 يونيو", status: "مكتملة" },
  { id: "t5", type: "in", name: "تحويل من ليث العزاوي", amount: 90000, date: "15 يونيو", status: "مكتملة" },
];

function formatIQD(n) {
  return n.toLocaleString("en-US") + " د.ع";
}

/* ============ الأيقونة الجديدة: سهم الحوالة + زخرفة هندسية ============ */
function LogoMark({ size = 56 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <defs>
        <linearGradient id="logoGrad" x1="0" y1="0" x2="64" y2="64">
          <stop offset="0%" stopColor="#1F6FB2" />
          <stop offset="100%" stopColor="#0A3D62" />
        </linearGradient>
      </defs>
      {/* إطار مثمّن (8 أضلاع) كزخرفة إسلامية */}
      <path
        d="M22 4H42L60 22V42L42 60H22L4 42V22Z"
        fill="url(#logoGrad)"
        stroke="#C9A876"
        strokeWidth="1.4"
      />
      {/* مسار الحوالة: نقطتان متصلتان بسهم منحني */}
      <circle cx="20" cy="42" r="4.2" fill="#FAF8F3" />
      <circle cx="44" cy="22" r="4.2" fill="#C9A876" />
      <path
        d="M20 42C24 30 34 30 41 24"
        stroke="#FAF8F3"
        strokeWidth="2.6"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M41 24L35 23.4M41 24L39.6 30" stroke="#FAF8F3" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

/* ============ أيقونات بسيطة (سطر واحد، بدون مكتبة) ============ */
const Icon = {
  home: (a) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={a ? 2.4 : 1.8}><path d="M3 11l9-7 9 7" /><path d="M5 10v10h14V10" /></svg>
  ),
  send: (a) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={a ? 2.4 : 1.8}><path d="M5 12h13M13 6l6 6-6 6" /></svg>
  ),
  history: (a) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={a ? 2.4 : 1.8}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l4 2" /></svg>
  ),
  user: (a) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={a ? 2.4 : 1.8}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" /></svg>
  ),
  back: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M15 18l-6-6 6-6" /></svg>
  ),
  bell: () => (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.7 21a2 2 0 0 1-3.4 0" /></svg>
  ),
  eye: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></svg>
  ),
  eyeOff: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 3l18 18" /><path d="M10.6 5.1A10.4 10.4 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.4 4.1M6.5 6.6C4 8.3 2 12 2 12s4 7 10 7c1 0 2-.2 2.9-.5" /><path d="M9.5 9.8a3 3 0 0 0 4.2 4.2" /></svg>
  ),
  card: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></svg>
  ),
  bolt: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" /></svg>
  ),
  wifi: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 13a11 11 0 0 1 14 0" /><path d="M8.5 16.5a6 6 0 0 1 7 0" /><circle cx="12" cy="20" r="1" fill="currentColor" stroke="none" /></svg>
  ),
  check: () => (
    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6"><path d="M5 13l4 4L19 7" /></svg>
  ),
  logout: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="M16 17l5-5-5-5" /><path d="M21 12H9" /></svg>
  ),
  shield: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4Z" /></svg>
  ),
  globe: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a13 13 0 0 1 0 18 13 13 0 0 1 0-18Z" /></svg>
  ),
  chevronLeft: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M15 18l-6-6 6-6" /></svg>
  ),
};

/* ============ زخرفة شبكية متكررة ============ */
function LatticePattern({ opacity = 0.14, color = "#C9A876" }) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity,
        backgroundImage: `repeating-linear-gradient(45deg, ${color} 0 1.4px, transparent 1.4px 34px), repeating-linear-gradient(-45deg, ${color} 0 1.4px, transparent 1.4px 34px)`,
        pointerEvents: "none",
      }}
    />
  );
}

function HexDivider({ fill = "#FAF8F3" }) {
  return (
    <svg viewBox="0 0 400 26" preserveAspectRatio="none" style={{ width: "100%", height: 22, display: "block" }}>
      <path
        d="M0,26 L0,14 L20,2 L40,14 L60,2 L80,14 L100,2 L120,14 L140,2 L160,14 L180,2 L200,14 L220,2 L240,14 L260,2 L280,14 L300,2 L320,14 L340,2 L360,14 L380,2 L400,14 L400,26 Z"
        fill={fill}
      />
    </svg>
  );
}

/* ============ شاشة تسجيل الدخول ============ */
function LoginScreen({ onLogin }) {
  const [phone, setPhone] = useState("");
  const [pass, setPass] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!phone.trim() || !pass.trim()) {
      setError("الرجاء إدخال رقم الهاتف وكلمة المرور");
      return;
    }
    if (pass.length < 4) {
      setError("كلمة المرور قصيرة جداً");
      return;
    }
    setError("");
    onLogin();
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ background: "linear-gradient(160deg,#0A3D62 0%,#062842 100%)", position: "relative", padding: "46px 26px 50px", overflow: "hidden", flexShrink: 0 }}>
        <LatticePattern opacity={0.12} />
        <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ marginBottom: 14, filter: "drop-shadow(0 6px 14px rgba(0,0,0,0.35))" }}>
            <LogoMark size={60} />
          </div>
          <div style={{ fontFamily: "'Reem Kufi',sans-serif", fontSize: 28, color: "#FAF8F3" }}>روم كاش</div>
          <div style={{ fontSize: 10.5, letterSpacing: 4, textTransform: "uppercase", color: "#E4D4B0", marginTop: 6, fontWeight: 600 }}>ROME CASH</div>
          <div style={{ fontSize: 12.5, color: "rgba(250,248,243,0.6)", marginTop: 12 }}>حوالاتك المالية، بثقة وأمان</div>
        </div>
        <div style={{ position: "absolute", bottom: -1, left: 0, right: 0 }}>
          <HexDivider />
        </div>
      </div>

      <div style={{ flex: 1, background: "#FAF8F3", padding: "30px 24px 26px", marginTop: -14, position: "relative", zIndex: 2, display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: "#062842", marginBottom: 4 }}>أهلاً بعودتك</div>
        <div style={{ fontSize: 12.5, color: "#7A8A99", marginBottom: 22 }}>سجّل دخولك لمتابعة حوالاتك وأرصدتك</div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#0A3D62", marginBottom: 7 }}>رقم الهاتف</label>
            <div style={{ display: "flex", alignItems: "center", gap: 9, background: "#fff", border: "1.5px solid rgba(10,61,98,0.12)", borderRadius: 13, padding: "12px 14px" }}>
              <span style={{ opacity: 0.55, color: "#0A3D62" }}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
              </span>
              <input
                type="tel"
                placeholder="07xx xxx xxxx"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                style={{ border: "none", outline: "none", flex: 1, fontSize: 14, background: "transparent", fontFamily: "'Cairo',sans-serif", direction: "ltr", textAlign: "right" }}
              />
            </div>
          </div>

          <div style={{ marginBottom: 8 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#0A3D62", marginBottom: 7 }}>كلمة المرور</label>
            <div style={{ display: "flex", alignItems: "center", gap: 9, background: "#fff", border: "1.5px solid rgba(10,61,98,0.12)", borderRadius: 13, padding: "12px 14px" }}>
              <span style={{ opacity: 0.55, color: "#0A3D62" }}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
              </span>
              <input
                type={showPass ? "text" : "password"}
                placeholder="••••••••"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                style={{ border: "none", outline: "none", flex: 1, fontSize: 14, background: "transparent", fontFamily: "'Cairo',sans-serif" }}
              />
              <button type="button" onClick={() => setShowPass((s) => !s)} aria-label="إظهار كلمة المرور" style={{ background: "none", border: "none", cursor: "pointer", opacity: 0.55, color: "#0A3D62", padding: 0 }}>
                {showPass ? Icon.eyeOff() : Icon.eye()}
              </button>
            </div>
          </div>

          {error && <div style={{ color: "#C0392B", fontSize: 12.5, marginBottom: 10, marginTop: 6 }}>{error}</div>}

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", margin: "10px 0 20px", fontSize: 12 }}>
            <label style={{ display: "flex", alignItems: "center", gap: 7, color: "#5E7184", cursor: "pointer" }}>
              <input type="checkbox" checked={remember} onChange={() => setRemember((r) => !r)} style={{ accentColor: "#0A3D62", width: 14, height: 14 }} />
              تذكّرني
            </label>
            <span style={{ color: "#2E86C1", fontWeight: 600, cursor: "pointer" }}>نسيت كلمة المرور؟</span>
          </div>

          <button
            type="submit"
            style={{ width: "100%", border: "none", borderRadius: 13, padding: 14, background: "linear-gradient(135deg,#0A3D62 0%,#2E86C1 130%)", color: "#fff", fontFamily: "'Cairo',sans-serif", fontSize: 14.5, fontWeight: 700, cursor: "pointer", boxShadow: "0 10px 22px -8px rgba(10,61,98,0.55)" }}
          >
            تسجيل الدخول
          </button>
        </form>

        <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "18px 0", color: "#A9B6C2", fontSize: 11.5 }}>
          <div style={{ flex: 1, height: 1, background: "rgba(10,61,98,0.12)" }} />
          أو
          <div style={{ flex: 1, height: 1, background: "rgba(10,61,98,0.12)" }} />
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={onLogin} style={{ flex: 1, border: "1.5px solid rgba(10,61,98,0.12)", background: "#fff", borderRadius: 13, padding: 11, display: "flex", alignItems: "center", justifyContent: "center", gap: 7, fontSize: 12.5, fontWeight: 600, color: "#0A3D62", cursor: "pointer" }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0A3D62" strokeWidth="1.8"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 8h18M8 4v4" /></svg>
            رمز التحقق
          </button>
          <button onClick={onLogin} style={{ flex: 1, border: "1.5px solid rgba(10,61,98,0.12)", background: "#fff", borderRadius: 13, padding: 11, display: "flex", alignItems: "center", justifyContent: "center", gap: 7, fontSize: 12.5, fontWeight: 600, color: "#0A3D62", cursor: "pointer" }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0A3D62" strokeWidth="1.8"><path d="M2 12c2-4 6-7 10-7s8 3 10 7c-2 4-6 7-10 7s-8-3-10-7Z" /><circle cx="12" cy="12" r="3" /></svg>
            بصمة الوجه
          </button>
        </div>

        <div style={{ textAlign: "center", marginTop: 20, fontSize: 12.5, color: "#7A8A99" }}>
          ليس لديك حساب؟ <span style={{ color: "#C9A876", fontWeight: 700, borderBottom: "1.5px solid #E4D4B0", cursor: "pointer" }}>إنشاء حساب جديد</span>
        </div>
      </div>
    </div>
  );
}

/* ============ شاشة الرئيسية ============ */
function HomeScreen({ balance, hideBalance, setHideBalance, history, onNavigate, userName }) {
  return (
    <div style={{ height: "100%", overflowY: "auto", background: "#FAF8F3" }}>
      <div style={{ background: "linear-gradient(160deg,#0A3D62 0%,#062842 100%)", position: "relative", padding: "22px 22px 46px", overflow: "hidden" }}>
        <LatticePattern opacity={0.1} />
        <div style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#2E86C1", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 14 }}>
              {userName.split(" ")[0][0]}
            </div>
            <div>
              <div style={{ fontSize: 11.5, color: "rgba(250,248,243,0.6)" }}>مساء الخير</div>
              <div style={{ fontSize: 14.5, fontWeight: 700, color: "#FAF8F3" }}>{userName}</div>
            </div>
          </div>
          <button style={{ background: "rgba(255,255,255,0.08)", border: "none", borderRadius: "50%", width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center", color: "#FAF8F3", cursor: "pointer", position: "relative" }}>
            {Icon.bell()}
            <span style={{ position: "absolute", top: 9, right: 9, width: 7, height: 7, borderRadius: "50%", background: "#C9A876" }} />
          </button>
        </div>

        <div style={{ position: "relative", zIndex: 1, marginTop: 26 }}>
          <div style={{ fontSize: 12, color: "rgba(250,248,243,0.55)", marginBottom: 6 }}>الرصيد المتوفر</div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ fontFamily: "'Reem Kufi',sans-serif", fontSize: 30, color: "#FAF8F3", letterSpacing: 0.5 }}>
              {hideBalance ? "••••••" : formatIQD(balance)}
            </div>
            <button onClick={() => setHideBalance((h) => !h)} style={{ background: "none", border: "none", color: "rgba(250,248,243,0.6)", cursor: "pointer", padding: 4 }}>
              {hideBalance ? Icon.eye() : Icon.eyeOff()}
            </button>
          </div>
        </div>
      </div>

      <div style={{ padding: "0 20px", marginTop: -28, position: "relative", zIndex: 2 }}>
        <div style={{ background: "#fff", borderRadius: 18, boxShadow: "0 14px 30px -12px rgba(10,40,70,0.18)", padding: 16, display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 6 }}>
          {[
            { label: "إرسال", icon: Icon.send(), action: "send" },
            { label: "استلام", icon: Icon.history(), action: "history" },
            { label: "فواتير", icon: Icon.bolt(), action: "history" },
            { label: "شحن", icon: Icon.wifi(), action: "history" },
          ].map((b, i) => (
            <button
              key={i}
              onClick={() => onNavigate(b.action)}
              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 7, background: "none", border: "none", cursor: "pointer", padding: "6px 0" }}
            >
              <span style={{ width: 44, height: 44, borderRadius: 13, background: "#EFF6FB", color: "#0A3D62", display: "flex", alignItems: "center", justifyContent: "center" }}>{b.icon}</span>
              <span style={{ fontSize: 11, color: "#3D5266", fontWeight: 600 }}>{b.label}</span>
            </button>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", margin: "22px 2px 12px" }}>
          <div style={{ fontSize: 14.5, fontWeight: 700, color: "#062842" }}>آخر العمليات</div>
          <span onClick={() => onNavigate("history")} style={{ fontSize: 12, color: "#2E86C1", fontWeight: 600, cursor: "pointer" }}>عرض الكل</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 9, paddingBottom: 100 }}>
          {history.slice(0, 4).map((t) => (
            <div key={t.id} style={{ background: "#fff", borderRadius: 14, padding: "13px 14px", display: "flex", alignItems: "center", gap: 12, boxShadow: "0 6px 16px -10px rgba(10,40,70,0.12)" }}>
              <div style={{ width: 38, height: 38, borderRadius: "50%", background: t.type === "in" ? "rgba(30,132,73,0.1)" : "rgba(10,61,98,0.08)", display: "flex", alignItems: "center", justifyContent: "center", color: t.type === "in" ? "#1E8449" : "#0A3D62", flexShrink: 0 }}>
                {t.type === "in" ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M12 19V5M5 12l7 7 7-7" /></svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M12 5v14M5 12l7-7 7 7" /></svg>
                )}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#1A2B3A", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{t.name}</div>
                <div style={{ fontSize: 11, color: "#9AA8B5", marginTop: 2 }}>{t.date}</div>
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: t.type === "in" ? "#1E8449" : "#C0392B", whiteSpace: "nowrap" }}>
                {t.type === "in" ? "+" : "-"}{t.amount.toLocaleString("en-US")}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============ شاشة إرسال حوالة ============ */
function SendScreen({ balance, onBack, onConfirm, contacts }) {
  const [step, setStep] = useState(1); // 1: اختيار جهة, 2: ادخال مبلغ, 3: مراجعة
  const [selected, setSelected] = useState(null);
  const [manualPhone, setManualPhone] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  function chooseContact(c) {
    setSelected(c);
    setError("");
    setStep(2);
  }

  function useManual() {
    if (manualPhone.trim().length < 8) {
      setError("أدخل رقم هاتف صحيح");
      return;
    }
    setSelected({ name: manualPhone, phone: manualPhone, initials: "؟" });
    setError("");
    setStep(2);
  }

  function goReview() {
    const amt = Number(amount);
    if (!amt || amt <= 0) {
      setError("أدخل مبلغاً صحيحاً");
      return;
    }
    if (amt > balance) {
      setError("الرصيد غير كافٍ لإتمام هذه الحوالة");
      return;
    }
    setError("");
    setStep(3);
  }

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: "#FAF8F3" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "20px 18px 14px", background: "#fff", borderBottom: "1px solid rgba(10,61,98,0.08)" }}>
        <button onClick={step === 1 ? onBack : () => setStep((s) => s - 1)} style={{ background: "#F1F5F8", border: "none", borderRadius: "50%", width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", color: "#0A3D62", cursor: "pointer" }}>
          {Icon.back()}
        </button>
        <div style={{ fontSize: 15.5, fontWeight: 700, color: "#062842" }}>
          {step === 1 ? "إرسال حوالة" : step === 2 ? "تفاصيل المبلغ" : "مراجعة الحوالة"}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: 18 }}>
        {step === 1 && (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: 9, background: "#fff", border: "1.5px solid rgba(10,61,98,0.12)", borderRadius: 13, padding: "12px 14px", marginBottom: 18 }}>
              <span style={{ opacity: 0.5, color: "#0A3D62" }}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>
              </span>
              <input
                placeholder="ابحث برقم الهاتف أو الاسم"
                value={manualPhone}
                onChange={(e) => setManualPhone(e.target.value)}
                style={{ border: "none", outline: "none", flex: 1, fontSize: 13.5, background: "transparent", fontFamily: "'Cairo',sans-serif" }}
              />
              {manualPhone && (
                <button onClick={useManual} style={{ background: "#0A3D62", color: "#fff", border: "none", borderRadius: 9, padding: "6px 12px", fontSize: 12, cursor: "pointer", fontFamily: "'Cairo',sans-serif" }}>متابعة</button>
              )}
            </div>
            {error && <div style={{ color: "#C0392B", fontSize: 12.5, marginBottom: 12 }}>{error}</div>}

            <div style={{ fontSize: 13, fontWeight: 700, color: "#062842", marginBottom: 10 }}>جهات الاتصال المتكررة</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {contacts.map((c) => (
                <button key={c.id} onClick={() => chooseContact(c)} style={{ display: "flex", alignItems: "center", gap: 12, background: "#fff", border: "1px solid rgba(10,61,98,0.08)", borderRadius: 14, padding: "11px 14px", cursor: "pointer", textAlign: "right", fontFamily: "'Cairo',sans-serif" }}>
                  <div style={{ width: 38, height: 38, borderRadius: "50%", background: "#EFF6FB", color: "#0A3D62", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13, flexShrink: 0 }}>{c.initials}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 600, color: "#1A2B3A" }}>{c.name}</div>
                    <div style={{ fontSize: 11.5, color: "#9AA8B5", direction: "ltr", textAlign: "right" }}>{c.phone}</div>
                  </div>
                  <span style={{ color: "#C7D2DA" }}>{Icon.chevronLeft()}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 2 && selected && (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: 12, background: "#fff", borderRadius: 14, padding: 14, marginBottom: 20, border: "1px solid rgba(10,61,98,0.08)" }}>
              <div style={{ width: 42, height: 42, borderRadius: "50%", background: "#EFF6FB", color: "#0A3D62", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>{selected.initials}</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#062842" }}>{selected.name}</div>
                <div style={{ fontSize: 11.5, color: "#9AA8B5", direction: "ltr", textAlign: "right" }}>{selected.phone}</div>
              </div>
            </div>

            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#0A3D62", marginBottom: 8 }}>المبلغ (د.ع)</label>
            <div style={{ background: "#fff", border: "1.5px solid rgba(10,61,98,0.12)", borderRadius: 13, padding: "16px 16px", marginBottom: 16, textAlign: "center" }}>
              <input
                type="number"
                placeholder="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                style={{ border: "none", outline: "none", width: "100%", fontSize: 28, fontWeight: 700, textAlign: "center", color: "#062842", background: "transparent", fontFamily: "'Reem Kufi',sans-serif" }}
              />
            </div>

            <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
              {[25000, 50000, 100000, 250000].map((v) => (
                <button key={v} onClick={() => setAmount(String(v))} style={{ flex: 1, padding: "8px 0", borderRadius: 10, border: "1px solid rgba(10,61,98,0.15)", background: amount === String(v) ? "#0A3D62" : "#fff", color: amount === String(v) ? "#fff" : "#0A3D62", fontSize: 11.5, fontWeight: 600, cursor: "pointer", fontFamily: "'Cairo',sans-serif" }}>
                  {v.toLocaleString("en-US")}
                </button>
              ))}
            </div>

            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#0A3D62", marginBottom: 8 }}>ملاحظة (اختياري)</label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="مثال: دفعة الإيجار"
              rows={2}
              style={{ width: "100%", border: "1.5px solid rgba(10,61,98,0.12)", borderRadius: 13, padding: 12, fontSize: 13, fontFamily: "'Cairo',sans-serif", outline: "none", resize: "none", background: "#fff" }}
            />

            <div style={{ fontSize: 11.5, color: "#9AA8B5", marginTop: 10 }}>الرصيد المتاح: {formatIQD(balance)}</div>
            {error && <div style={{ color: "#C0392B", fontSize: 12.5, marginTop: 8 }}>{error}</div>}
          </>
        )}

        {step === 3 && selected && (
          <>
            <div style={{ background: "linear-gradient(160deg,#0A3D62,#062842)", borderRadius: 18, padding: 22, textAlign: "center", marginBottom: 20, position: "relative", overflow: "hidden" }}>
              <LatticePattern opacity={0.1} />
              <div style={{ position: "relative", fontSize: 11.5, color: "rgba(250,248,243,0.6)", marginBottom: 6 }}>المبلغ المرسل</div>
              <div style={{ position: "relative", fontFamily: "'Reem Kufi',sans-serif", fontSize: 30, color: "#fff" }}>{Number(amount).toLocaleString("en-US")} د.ع</div>
            </div>

            <div style={{ background: "#fff", borderRadius: 14, border: "1px solid rgba(10,61,98,0.08)", overflow: "hidden", marginBottom: 18 }}>
              {[
                ["المستلم", selected.name],
                ["رقم الهاتف", selected.phone],
                ["رسوم التحويل", "0 د.ع"],
                ["ملاحظة", note || "—"],
              ].map(([k, v], i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "12px 16px", borderBottom: i < 3 ? "1px solid rgba(10,61,98,0.06)" : "none" }}>
                  <span style={{ fontSize: 12.5, color: "#7A8A99" }}>{k}</span>
                  <span style={{ fontSize: 12.5, fontWeight: 600, color: "#1A2B3A" }}>{v}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <div style={{ padding: 18, paddingTop: 8, background: "#FAF8F3" }}>
        {step === 2 && (
          <button onClick={goReview} style={{ width: "100%", border: "none", borderRadius: 13, padding: 14, background: "linear-gradient(135deg,#0A3D62,#2E86C1)", color: "#fff", fontSize: 14.5, fontWeight: 700, cursor: "pointer", fontFamily: "'Cairo',sans-serif" }}>
            متابعة
          </button>
        )}
        {step === 3 && (
          <button onClick={() => onConfirm(selected, Number(amount))} style={{ width: "100%", border: "none", borderRadius: 13, padding: 14, background: "linear-gradient(135deg,#1E8449,#27AE60)", color: "#fff", fontSize: 14.5, fontWeight: 700, cursor: "pointer", fontFamily: "'Cairo',sans-serif" }}>
            تأكيد الإرسال
          </button>
        )}
      </div>
    </div>
  );
}

/* ============ شاشة نجاح الحوالة ============ */
function SuccessScreen({ amount, name, onDone }) {
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#FAF8F3", padding: 30, textAlign: "center" }}>
      <div style={{ width: 76, height: 76, borderRadius: "50%", background: "linear-gradient(135deg,#1E8449,#27AE60)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 22, boxShadow: "0 14px 30px -10px rgba(30,132,73,0.5)" }}>
        {Icon.check()}
      </div>
      <div style={{ fontSize: 19, fontWeight: 700, color: "#062842", marginBottom: 8 }}>تمّت الحوالة بنجاح</div>
      <div style={{ fontSize: 13.5, color: "#7A8A99", marginBottom: 26, lineHeight: 1.7 }}>
        تم إرسال {amount.toLocaleString("en-US")} د.ع إلى<br />{name}
      </div>
      <button onClick={onDone} style={{ width: "100%", border: "none", borderRadius: 13, padding: 14, background: "linear-gradient(135deg,#0A3D62,#2E86C1)", color: "#fff", fontSize: 14.5, fontWeight: 700, cursor: "pointer", fontFamily: "'Cairo',sans-serif" }}>
        العودة للرئيسية
      </button>
    </div>
  );
}

/* ============ شاشة السجل ============ */
function HistoryScreen({ history }) {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? history : history.filter((t) => t.type === filter);

  return (
    <div style={{ height: "100%", background: "#FAF8F3", display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "20px 18px 14px", background: "#fff", borderBottom: "1px solid rgba(10,61,98,0.08)" }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: "#062842", marginBottom: 14 }}>سجلّ العمليات</div>
        <div style={{ display: "flex", gap: 8 }}>
          {[["all", "الكل"], ["in", "واردة"], ["out", "صادرة"]].map(([k, label]) => (
            <button key={k} onClick={() => setFilter(k)} style={{ padding: "7px 16px", borderRadius: 20, border: "1px solid rgba(10,61,98,0.15)", background: filter === k ? "#0A3D62" : "#fff", color: filter === k ? "#fff" : "#0A3D62", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "'Cairo',sans-serif" }}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: 16, paddingBottom: 100 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
          {filtered.map((t) => (
            <div key={t.id} style={{ background: "#fff", borderRadius: 14, padding: "13px 14px", display: "flex", alignItems: "center", gap: 12, boxShadow: "0 6px 16px -10px rgba(10,40,70,0.12)" }}>
              <div style={{ width: 38, height: 38, borderRadius: "50%", background: t.type === "in" ? "rgba(30,132,73,0.1)" : "rgba(10,61,98,0.08)", display: "flex", alignItems: "center", justifyContent: "center", color: t.type === "in" ? "#1E8449" : "#0A3D62", flexShrink: 0 }}>
                {t.type === "in" ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M12 19V5M5 12l7 7 7-7" /></svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M12 5v14M5 12l7-7 7 7" /></svg>
                )}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#1A2B3A" }}>{t.name}</div>
                <div style={{ fontSize: 11, color: "#9AA8B5", marginTop: 2 }}>{t.date} · {t.status}</div>
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: t.type === "in" ? "#1E8449" : "#C0392B", whiteSpace: "nowrap" }}>
                {t.type === "in" ? "+" : "-"}{t.amount.toLocaleString("en-US")}
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div style={{ textAlign: "center", color: "#9AA8B5", fontSize: 13, marginTop: 40 }}>لا توجد عمليات لعرضها</div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============ شاشة الملف الشخصي ============ */
function ProfileScreen({ userName, onLogout }) {
  const rows = [
    { icon: Icon.user(), label: "البيانات الشخصية" },
    { icon: Icon.card(), label: "البطاقات المرتبطة" },
    { icon: Icon.shield(), label: "الأمان وكلمة المرور" },
    { icon: Icon.globe(), label: "اللغة" },
    { icon: Icon.bell(), label: "الإشعارات" },
  ];
  return (
    <div style={{ height: "100%", background: "#FAF8F3", overflowY: "auto" }}>
      <div style={{ background: "linear-gradient(160deg,#0A3D62,#062842)", padding: "30px 22px 36px", position: "relative", overflow: "hidden" }}>
        <LatticePattern opacity={0.1} />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: 64, height: 64, borderRadius: "50%", background: "#2E86C1", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 22, marginBottom: 12, border: "3px solid #C9A876" }}>
            {userName.split(" ")[0][0]}
          </div>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#fff" }}>{userName}</div>
          <div style={{ fontSize: 11.5, color: "rgba(250,248,243,0.55)", marginTop: 4, direction: "ltr" }}>0790 123 4567</div>
        </div>
      </div>

      <div style={{ padding: 18, paddingBottom: 100 }}>
        <div style={{ background: "#fff", borderRadius: 16, overflow: "hidden", border: "1px solid rgba(10,61,98,0.08)" }}>
          {rows.map((r, i) => (
            <button key={i} style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", background: "none", border: "none", borderBottom: i < rows.length - 1 ? "1px solid rgba(10,61,98,0.06)" : "none", cursor: "pointer", textAlign: "right", fontFamily: "'Cairo',sans-serif" }}>
              <span style={{ color: "#0A3D62" }}>{r.icon}</span>
              <span style={{ flex: 1, fontSize: 13.5, color: "#1A2B3A", fontWeight: 600 }}>{r.label}</span>
              <span style={{ color: "#C7D2DA" }}>{Icon.chevronLeft()}</span>
            </button>
          ))}
        </div>

        <button onClick={onLogout} style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 9, marginTop: 18, padding: 13, borderRadius: 13, border: "1.5px solid rgba(192,57,43,0.25)", background: "#fff", color: "#C0392B", fontWeight: 700, fontSize: 13.5, cursor: "pointer", fontFamily: "'Cairo',sans-serif" }}>
          {Icon.logout()} تسجيل الخروج
        </button>
      </div>
    </div>
  );
}

/* ============ التنقل السفلي ============ */
function BottomNav({ active, onChange }) {
  const items = [
    { key: "home", label: "الرئيسية", icon: Icon.home },
    { key: "send", label: "إرسال", icon: Icon.send },
    { key: "history", label: "السجل", icon: Icon.history },
    { key: "profile", label: "حسابي", icon: Icon.user },
  ];
  return (
    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "#fff", borderTop: "1px solid rgba(10,61,98,0.08)", display: "flex", padding: "10px 6px 14px", boxShadow: "0 -8px 20px -14px rgba(10,40,70,0.2)" }}>
      {items.map((it) => {
        const isActive = active === it.key;
        return (
          <button
            key={it.key}
            onClick={() => onChange(it.key)}
            style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, background: "none", border: "none", cursor: "pointer", color: isActive ? "#0A3D62" : "#A9B6C2", padding: "4px 0" }}
          >
            {it.icon(isActive)}
            <span style={{ fontSize: 10.5, fontWeight: isActive ? 700 : 500 }}>{it.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ============ التطبيق الرئيسي ============ */
export default function RomeCashApp() {
  const [authed, setAuthed] = useState(false);
  const [screen, setScreen] = useState("home"); // home | send | history | profile
  const [pendingSuccess, setPendingSuccess] = useState(null);
  const [balance, setBalance] = useState(INITIAL_BALANCE);
  const [hideBalance, setHideBalance] = useState(false);
  const [history, setHistory] = useState(INITIAL_HISTORY);
  const userName = "محمد العبيدي";

  function handleConfirmSend(contact, amount) {
    setBalance((b) => b - amount);
    setHistory((h) => [
      { id: "t" + Date.now(), type: "out", name: contact.name, amount, date: "الآن", status: "مكتملة" },
      ...h,
    ]);
    setPendingSuccess({ amount, name: contact.name });
  }

  function handleDoneSuccess() {
    setPendingSuccess(null);
    setScreen("home");
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#E9EEF2", padding: 24, fontFamily: "'Cairo',sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Reem+Kufi:wght@400..700&family=Cairo:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        input, textarea, button { font-family: 'Cairo', sans-serif; }
        @media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }
      `}</style>

      <div dir="rtl" style={{ width: "100%", maxWidth: 400, height: 800, maxHeight: "92vh", background: "#FAF8F3", borderRadius: 36, overflow: "hidden", position: "relative", boxShadow: "0 30px 70px -20px rgba(10,40,70,0.35), 0 0 0 1px rgba(10,61,98,0.06)" }}>
        {!authed ? (
          <LoginScreen onLogin={() => setAuthed(true)} />
        ) : pendingSuccess ? (
          <SuccessScreen amount={pendingSuccess.amount} name={pendingSuccess.name} onDone={handleDoneSuccess} />
        ) : (
          <>
            <div style={{ height: "100%", paddingBottom: 0 }}>
              {screen === "home" && (
                <HomeScreen
                  balance={balance}
                  hideBalance={hideBalance}
                  setHideBalance={setHideBalance}
                  history={history}
                  onNavigate={setScreen}
                  userName={userName}
                />
              )}
              {screen === "send" && (
                <SendScreen balance={balance} contacts={CONTACTS} onBack={() => setScreen("home")} onConfirm={handleConfirmSend} />
              )}
              {screen === "history" && <HistoryScreen history={history} />}
              {screen === "profile" && <ProfileScreen userName={userName} onLogout={() => { setAuthed(false); setScreen("home"); }} />}
            </div>
            {screen !== "send" && <BottomNav active={screen} onChange={setScreen} />}
          </>
        )}
      </div>
    </div>
  );
}
