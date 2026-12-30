(function () {
  const e = React.createElement;
  const { useState, useEffect, useMemo, useRef } = React;

  const FALLBACK_DATA = {
    about: {
      title: "About HAZE Institute of Computer Education",
      description:
        "Started in 2015 and registered under the MSME (Govt. of India) and Trust Act, HAZE Institute of Computer Education (HICE) promotes computer literacy by delivering affordable, practical, and job-oriented IT training in Chipiyana Buzurg, GB Nagar (near Lal Kuan, Ghaziabad).",
      since_year: "2015",
      reg_no: "GBN/03289/2019-2020",
      udyam_no: "UDYAM-UP-28-0021422",
    },
    stats: { courses_offered: 19, students_trained: 274, practical_training_pct: 100, years_experience: 10 },
    courses: [
      { id: 1, course_name: "Advance Diploma in Computer Application & Web Design (ADCA-WEB)", category: "diploma", course_duration: "12 Months", max_fees: 15000, offer_fees: 12000, description: "Office automation, web design & junior IT executive skills" },
      { id: 2, course_name: "Diploma in Computer Software Technology", category: "diploma", course_duration: "12 Months", max_fees: 15000, offer_fees: 12000, description: "Software support, database & application development" },
      { id: 3, course_name: "Computer Teacher Training Course (CTTC)", category: "diploma", course_duration: "15 Months", max_fees: 15000, offer_fees: 12000, description: "Computer instructor & school lab trainer certification" },
      { id: 4, course_name: "Diploma in Secretarial Practice & Publishing (DSPP)", category: "diploma", course_duration: "12 Months", max_fees: 15000, offer_fees: 12000, description: "Executive assistant, DTP & office publishing roles" },
      { id: 5, course_name: "Diploma in Information Technology (DIT)", category: "diploma", course_duration: "6 Months", max_fees: 8000, offer_fees: 6500, description: "IT operations & core office computing support" },
      { id: 6, course_name: "Diploma in Professional Computer Accounting (DPCA)", category: "accounting", course_duration: "6 Months", max_fees: 8000, offer_fees: 6500, description: "Accounts executive, GST & Tally/Marg billing" },
      { id: 7, course_name: "Diploma in Computer Hardware (DCH) - Card Level", category: "diploma", course_duration: "6 Months", max_fees: 8000, offer_fees: 6000, description: "PC assembly, troubleshooting & hardware technician" },
      { id: 8, course_name: "Certificate Course in Web Technology (CCWT)", category: "programming", course_duration: "6 Months", max_fees: 8000, offer_fees: 6000, description: "Frontend & dynamic web development (synced in registration)" },
      { id: 9, course_name: "Certified Course In Tally Accounting", category: "accounting", course_duration: "3 Months", max_fees: 6500, offer_fees: 5000, description: "Tally Prime, GST billing & inventory accounting" },
      { id: 10, course_name: "Certificate Course in Computer Awareness (CCCA)", category: "certificate", course_duration: "3 Months", max_fees: 4500, offer_fees: 3000, description: "Essential MS Office, internet & digital literacy" },
      { id: 11, course_name: "Certificate Course in Web Designing (CCWD)", category: "programming", course_duration: "3 Months", max_fees: 5000, offer_fees: 3000, description: "HTML, CSS & responsive website designing" },
      { id: 12, course_name: "Certificate in Python Language", category: "programming", course_duration: "3 Months", max_fees: 5000, offer_fees: 3000, description: "Python scripting, logic building & automation" },
      { id: 13, course_name: "Certificate in Java (Basic)", category: "programming", course_duration: "3 Months", max_fees: 3500, offer_fees: 3000, description: "Core Java & object-oriented programming fundamentals" },
      { id: 14, course_name: "Certificate in C++ Language", category: "programming", course_duration: "3 Months", max_fees: 5000, offer_fees: 3000, description: "Object-oriented programming & DSA preparation" },
      { id: 15, course_name: "Certificate in C Language", category: "programming", course_duration: "3 Months", max_fees: 5000, offer_fees: 3000, description: "Programming fundamentals & college CS prep" },
      { id: 16, course_name: "Certificate in Photoshop", category: "certificate", course_duration: "3 Months", max_fees: 4500, offer_fees: 3000, description: "Graphic editing, banners & studio design" },
      { id: 17, course_name: "Typing (Hindi & English)", category: "typing", course_duration: "2 Months", max_fees: 2400, offer_fees: 2000, description: "Bilingual typing speed training for clerical exams" },
      { id: 18, course_name: "English Typing", category: "typing", course_duration: "1-2 Months", max_fees: 1500, offer_fees: 1000, description: "High-speed data entry & office typing" },
      { id: 19, course_name: "Typing (Hindi – Mangal / Kruti Dev)", category: "typing", course_duration: "1-2 Months", max_fees: 1500, offer_fees: 1000, description: "UP govt & court Hindi typing test preparation" },
    ],
    news: [
      { id: 1, title: "Admissions Open — New Batches", summary: "Morning & Evening batches starting next Monday for ADCA-WEB, Tally Prime + GST, Python, and CCCA.", published_label: "Admissions Open" },
      { id: 2, title: "Tally & Marg Assessment", summary: "Authorized Tally certification exam registration open for current DPCA and Tally Accounting students.", published_label: "Exam Notice" },
      { id: 3, title: "Free Trial Lab Session", summary: "Book a complimentary 2-day practical demo class at our Chipiyana Buzurg center (+91 98735 47665).", published_label: "Lab Demo" },
    ],
    events: [
      { id: 1, event_title: "Practical GST & Tally Prime Workshop", event_schedule: "Saturday • 11:00 AM – 1:00 PM", description: "Hands-on invoicing, e-way bill, and return filing session for accounting students." },
      { id: 2, event_title: "Web Design & Python Career Seminar", event_schedule: "Next Wednesday • 3:00 PM", description: "Guidance on building real portfolio projects during CCWD, CCWT, and Python training." },
      { id: 3, event_title: "Hindi & English Typing Speed Test", event_schedule: "Monthly • First Friday", description: "Mock typing assessment (Mangal / Kruti Dev & English) modeled on SSC & UP govt patterns." },
    ],
    testimonials: [
      { id: 1, student_name: "Rohan Verma", course_name: "Certified Course in Tally Accounting", description: "The practical Tally Prime and GST billing sessions helped me clear my job interview in Noida within two weeks." },
      { id: 2, student_name: "Priya Sharma", course_name: "ADCA-WEB (12 Months)", description: "From MS Office to HTML/CSS web design, every concept was taught step by step on individual lab systems." },
      { id: 3, student_name: "Ankit Kumar", course_name: "Certificate in Python & Typing", description: "Affordable fees, supportive teachers, and regular practice tests gave me the confidence to apply for technical roles." },
    ],
  };

  const FALLBACK_CERTS = {
    "HICE-2026-0142": { cert_id: "HICE-2026-0142", student_name: "Rohan Verma", course_name: "Certified Course In Tally Accounting", grade: "A+", issued_date: "14 Nov 2026", status: "Verified Authentic" },
    "HICE-2025-0891": { cert_id: "HICE-2025-0891", student_name: "Priya Sharma", course_name: "ADCA-WEB (12 Months)", grade: "A", issued_date: "22 Aug 2025", status: "Verified Authentic" },
  };

  const FALLBACK_STUDENT = {
    roll_no: "HICE-STU-274",
    full_name: "Aarav Kumar",
    batch_name: "ADCA-WEB (Batch 2026)",
    attendance_pct: 88,
    fee_paid: 6000,
    fee_due: 6000,
    next_module: "Responsive Web Design & JS",
    quiz_score: "8/10",
  };

  // Refined Institutional SVG HAZE Logo (Large)
  function HazeLogo() {
    return e("div", { className: "brand" },
      e("svg", { width: 56, height: 56, viewBox: "0 0 44 44", fill: "none", xmlns: "http://www.w3.org/2000/svg" },
        e("defs", null,
          e("linearGradient", { id: "hazeShield", x1: 4, y1: 4, x2: 40, y2: 40, gradientUnits: "userSpaceOnUse" },
            e("stop", { stopColor: "#1e3a8a" }),
            e("stop", { offset: 1, stopColor: "#2563eb" })
          )
        ),
        e("rect", { x: 2, y: 2, width: 40, height: 40, rx: 11, fill: "url(#hazeShield)" }),
        e("rect", { x: 3.5, y: 3.5, width: 37, height: 37, rx: 9.5, stroke: "rgba(255,255,255,0.2)", strokeWidth: 1 }),
        e("path", { d: "M13 13V31", stroke: "#ffffff", strokeWidth: 3.2, strokeLinecap: "round" }),
        e("path", { d: "M31 13V31", stroke: "#ffffff", strokeWidth: 3.2, strokeLinecap: "round" }),
        e("path", { d: "M13 22H23.5L27 18.5", stroke: "#93c5fd", strokeWidth: 2.6, strokeLinecap: "round", strokeLinejoin: "round" }),
        e("circle", { cx: 31, cy: 13, r: 2.4, fill: "#34d399" })
      ),
      e("div", null,
        e("div", { className: "brand-title" }, "HAZE ", e("span", { style: { color: "var(--primary)" } }, "INSTITUTE")),
        e("div", { className: "brand-sub" }, "of Computer Education • Est. 2015")
      )
    );
  }

  // 6. Magnetic Button Component
  function MagneticBtn({ className, onClick, children, type, style }) {
    const ref = useRef(null);
    function onMove(ev) {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = (ev.clientX - (r.left + r.width / 2)) * 0.18;
      const dy = (ev.clientY - (r.top + r.height / 2)) * 0.18;
      el.style.transform = `translate(${dx}px, ${dy}px)`;
    }
    function onLeave() {
      if (ref.current) ref.current.style.transform = "translate(0px, 0px)";
    }
    return e("button", {
      ref, type: type || "button", className, onClick, style,
      onMouseMove: onMove, onMouseLeave: onLeave,
    }, children);
  }

  // 8. Velocity Tilt Course Card + 10. Liquid Heart
  function CourseCard({ c, installmentView, liked, onToggleLike, onEnroll }) {
    const cardRef = useRef(null);
    const lastPos = useRef({ x: 0, t: Date.now() });

    function onMove(ev) {
      const el = cardRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const nx = (ev.clientX - r.left) / r.width - 0.5;
      const ny = (ev.clientY - r.top) / r.height - 0.5;
      const now = Date.now();
      const dt = Math.max(16, now - lastPos.current.t);
      const vx = Math.max(-6, Math.min(6, ((ev.clientX - lastPos.current.x) / dt) * 2.5));
      lastPos.current = { x: ev.clientX, t: now };
      el.style.transform = `perspective(800px) rotateX(${(-ny * 5).toFixed(2)}deg) rotateY(${(nx * 6 + vx * 0.5).toFixed(2)}deg) translateY(-3px)`;
    }
    function onLeave() {
      if (cardRef.current) cardRef.current.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    }

    const price = installmentView ? Math.ceil(c.offer_fees / 2) : c.offer_fees;

    return e("div", {
      ref: cardRef,
      className: "course-card handoff-enter",
      onMouseMove: onMove,
      onMouseLeave: onLeave,
    },
      e("div", null,
        e("div", { className: "course-top", style: { marginBottom: 10 } },
          e("span", { className: "cat-tag" }, c.category),
          e("span", { className: "dur-tag" }, e("i", { className: "far fa-clock", style: { marginRight: 4 } }), c.course_duration)
        ),
        e("h3", { style: { fontSize: "15.5px", marginBottom: 6 } }, c.course_name),
        e("p", { style: { fontSize: "13.5px", color: "var(--text-muted)" } }, c.description)
      ),
      e("div", null,
        e("div", { className: "course-price-row" },
          e("div", null,
            e("span", { className: "price-now" }, "Rs. " + Number(price).toLocaleString("en-IN") + (installmentView ? "/mo × 2" : "/-")),
            !installmentView && e("span", { className: "price-old" }, "Rs. " + Number(c.max_fees).toLocaleString("en-IN") + "/-"),
            !installmentView && c.max_fees > c.offer_fees && e("span", { className: "save-tag" }, "Save " + Math.round(((c.max_fees - c.offer_fees) / c.max_fees) * 100) + "%")
          ),
          e("button", {
            type: "button",
            className: "heart-btn" + (liked ? " liked" : ""),
            onClick: () => onToggleLike(c.id),
            title: liked ? "Saved" : "Save course",
          }, e("i", { className: (liked ? "fas" : "far") + " fa-heart" }))
        ),
        e(MagneticBtn, {
          className: "btn btn-primary btn-sm",
          style: { width: "100%" },
          onClick: () => onEnroll(c.id),
        }, e("i", { className: "fas fa-user-plus" }), "Enroll Now")
      )
    );
  }

  function botReply(raw) {
    const q = raw.toLowerCase();
    if (q.includes("tally") || q.includes("account") || q.includes("dpca")) {
      return "Accounting courses at HAZE:\n• Certified Course in Tally Accounting (3 Months — Rs. 5,000/-)\n• DPCA Diploma (6 Months — Rs. 6,500/-)";
    }
    if (q.includes("python") || q.includes("web") || q.includes("java") || q.includes("c++")) {
      return "Programming & Web courses:\n• Python / C / C++ / Basic Java: 3 Months — Rs. 3,000/-\n• CCWD Web Designing: 3 Months — Rs. 3,000/-\n• CCWT Web Technology: 6 Months — Rs. 6,000/-";
    }
    if (q.includes("3 month") || q.includes("job")) {
      return "Popular 3-month job courses: Tally Accounting (Rs. 5,000/-), CCWD Web Designing (Rs. 3,000/-), Python (Rs. 3,000/-), CCCA (Rs. 3,000/-), and Typing (Rs. 1,000–2,000/-).";
    }
    if (q.includes("time") || q.includes("timing") || q.includes("address") || q.includes("contact")) {
      return "HAZE Institute of Computer Education\nAddress: Chipiyana Buzurg, Tehsil Dadri, GB Nagar, UP 201009\nTimings: Mon–Sat, 9:00 AM – 7:00 PM\nPhone: +91 9873547665 | info@hazeinstitute.in";
    }
    return "We offer 19 MSME-recognized courses (Rs. 1,000/- to Rs. 12,000/-). Ask about Tally, ADCA, Python, 3-month courses, or timings!";
  }

  function App() {
    const [data, setData] = useState(FALLBACK_DATA);
    const [backendMode, setBackendMode] = useState("Live Portal");
    const [menuOpen, setMenuOpen] = useState(false);

    // Course Controls
    const [cat, setCat] = useState("all");
    const [search, setSearch] = useState("");
    const [searchFocused, setSearchFocused] = useState(false);
    const [installmentView, setInstallmentView] = useState(false);
    const [skeleton, setSkeleton] = useState(false);
    const [likedIds, setLikedIds] = useState([1, 9]);

    // 3. Tab Pill Glide geometry
    const tabRefs = useRef({});
    const [pillStyle, setPillStyle] = useState({ left: 5, width: 110 });

    // 7. Button to Progress (Verify & Login)
    const [certId, setCertId] = useState("HICE-2026-0142");
    const [certProg, setCertProg] = useState(0);
    const [certRes, setCertRes] = useState({ ok: true, cert: FALLBACK_CERTS["HICE-2026-0142"] });

    const [rollNo, setRollNo] = useState("HICE-STU-274");
    const [pass, setPass] = useState("demo1234");
    const [loginProg, setLoginProg] = useState(0);
    const [stuRes, setStuRes] = useState({ ok: true, student: FALLBACK_STUDENT });

    // 9. Hold to Confirm (Registration Modal)
    const [regOpen, setRegOpen] = useState(false);
    const [regCourseId, setRegCourseId] = useState(1);
    const [regPlan, setRegPlan] = useState("full");
    const [regName, setRegName] = useState("");
    const [regPhone, setRegPhone] = useState("");
    const [regEmail, setRegEmail] = useState("");
    const [regMsg, setRegMsg] = useState("");
    const [holdPct, setHoldPct] = useState(0);
    const holdTimer = useRef(null);

    // AI Chat
    const [chatOpen, setChatOpen] = useState(false);
    const [chatInput, setChatInput] = useState("");
    const [messages, setMessages] = useState([
      { who: "bot", text: "Hello! I'm HAZE AI Assistant. Ask me about our 19 courses, fee structure, timings, or admissions." },
    ]);

    useEffect(() => {
      if (location.protocol === "file:") return;
      fetch("api/home.php")
        .then((r) => (r.ok ? r.json() : Promise.reject()))
        .then((json) => {
          if (json && json.ok && Array.isArray(json.courses) && json.courses.length > 0) {
            setData(json);
            setBackendMode("PHP + DB Live");
          }
        })
        .catch(() => {});
    }, []);

    useEffect(() => {
      const btn = tabRefs.current[cat];
      if (btn) {
        setPillStyle({ left: btn.offsetLeft, width: btn.offsetWidth });
      }
    }, [cat, data.courses.length]);

    function switchCategory(nextCat) {
      setCat(nextCat);
      setSkeleton(true);
      setTimeout(() => setSkeleton(false), 180);
    }

    const filteredCourses = useMemo(() => {
      const q = search.trim().toLowerCase();
      return data.courses.filter((c) => {
        const catOk = cat === "all" || c.category === cat;
        const qOk = !q || c.course_name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q);
        return catOk && qOk;
      });
    }, [data.courses, cat, search]);

    const selectedCourse = useMemo(
      () => data.courses.find((c) => Number(c.id) === Number(regCourseId)) || data.courses[0],
      [data.courses, regCourseId]
    );

    function toggleLike(id) {
      setLikedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    }

    async function handleVerifyCert() {
      const id = certId.trim().toUpperCase();
      if (!id) return;
      setCertProg(45);
      setTimeout(() => setCertProg(100), 160);
      setTimeout(() => setCertProg(0), 750);
      try {
        if (location.protocol !== "file:") {
          const r = await fetch("api/verify.php?id=" + encodeURIComponent(id));
          const json = await r.json();
          if (json && typeof json.ok === "boolean") {
            setCertRes(json.ok ? { ok: true, cert: json.certificate } : { ok: false, error: json.error });
            return;
          }
        }
      } catch (_) {}
      const found = FALLBACK_CERTS[id];
      setCertRes(found ? { ok: true, cert: found } : { ok: false, error: "Record not found. Try HICE-2026-0142 or HICE-2025-0891." });
    }

    async function handleLogin() {
      const roll = rollNo.trim().toUpperCase();
      setLoginProg(45);
      setTimeout(() => setLoginProg(100), 160);
      setTimeout(() => setLoginProg(0), 750);
      try {
        if (location.protocol !== "file:") {
          const r = await fetch("api/student-login.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ roll_no: roll, password: pass }),
          });
          const json = await r.json();
          if (json && typeof json.ok === "boolean") {
            setStuRes(json.ok ? { ok: true, student: json.student } : { ok: false, error: json.error });
            return;
          }
        }
      } catch (_) {}
      if (roll === "HICE-STU-274" && pass === "demo1234") {
        setStuRes({ ok: true, student: FALLBACK_STUDENT });
      } else {
        setStuRes({ ok: false, error: "Invalid credentials. Try HICE-STU-274 / demo1234." });
      }
    }

    async function submitRegistration() {
      if (!regName.trim() || !regPhone.trim()) {
        setRegMsg("Please enter your full name and phone number first.");
        return;
      }
      try {
        if (location.protocol !== "file:") {
          const r = await fetch("api/register.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              course_id: selectedCourse.id,
              full_name: regName.trim(),
              email: regEmail.trim(),
              phone: regPhone.trim(),
              payment_plan: regPlan,
            }),
          });
          const json = await r.json();
          if (json && json.ok) {
            setRegMsg(json.message);
            return;
          }
        }
      } catch (_) {}
      setRegMsg("Confirmed! Registration saved for " + regName.trim() + " (" + selectedCourse.course_name + ").");
    }

    function startHold() {
      if (holdTimer.current) clearInterval(holdTimer.current);
      let pct = 0;
      setHoldPct(8);
      holdTimer.current = setInterval(() => {
        pct += 14;
        if (pct >= 100) {
          clearInterval(holdTimer.current);
          holdTimer.current = null;
          setHoldPct(100);
          submitRegistration();
          setTimeout(() => setHoldPct(0), 600);
        } else {
          setHoldPct(pct);
        }
      }, 45);
    }
    function stopHold() {
      if (holdTimer.current) {
        clearInterval(holdTimer.current);
        holdTimer.current = null;
        setHoldPct(0);
      }
    }

    function sendChat(text) {
      const q = (text || chatInput).trim();
      if (!q) return;
      if (!text) setChatInput("");
      setMessages((prev) => [...prev, { who: "user", text: q }, { who: "bot", text: botReply(q) }]);
    }

    function openEnroll(courseId) {
      if (courseId) setRegCourseId(courseId);
      setRegMsg("");
      setHoldPct(0);
      setRegOpen(true);
    }

    return e(React.Fragment, null,
      // Topbar
      e("div", { className: "topbar" },
        e("div", { className: "container topbar-inner" },
          e("div", { className: "topbar-meta" },
            e("span", null, e("i", { className: "fas fa-calendar-alt" }), "Since: " + data.about.since_year),
            e("span", null, e("i", { className: "fas fa-id-card" }), "Reg: " + data.about.reg_no),
            e("span", null, e("i", { className: "fas fa-building" }), "UDYAM: " + data.about.udyam_no)
          ),
          e("div", { className: "topbar-social" },
            e("a", { href: "https://www.facebook.com/hazeclasses", target: "_blank", title: "Facebook" }, e("i", { className: "fab fa-facebook-f" })),
            e("a", { href: "https://www.youtube.com/@HazeInstitute_official", target: "_blank", title: "YouTube" }, e("i", { className: "fab fa-youtube" })),
            e("a", { href: "https://wa.me/919873547665", target: "_blank", title: "WhatsApp" }, e("i", { className: "fab fa-whatsapp" })),
            e("a", { href: "tel:+919873547665", title: "Call" }, e("i", { className: "fas fa-phone-alt" }))
          )
        )
      ),

      // Two-Tier Structured Header & Navigation Panel
      e("header", { className: "navbar" },
        e("div", { className: "header-brand-row" },
          e("div", { className: "container nav-inner" },
            e("a", { href: "#home" }, e(HazeLogo)),
            e("div", { className: "header-quick-info" },
              e("div", { className: "header-info-pill" },
                e("i", { className: "fas fa-phone-alt" }),
                e("div", null, e("strong", null, "+91 9873547665"), "Mon–Sat: 9 AM – 7 PM")
              ),
              e("div", { className: "header-info-pill" },
                e("i", { className: "fas fa-envelope" }),
                e("div", null, e("strong", null, "info@hazeinstitute.in"), "Chipiyana Buzurg, GB Nagar")
              ),
              e(MagneticBtn, { className: "btn btn-primary btn-sm", onClick: () => openEnroll() },
                e("i", { className: "fas fa-user-plus" }), "Enroll Now"
              )
            )
          )
        ),
        e("div", { className: "nav-bar-row" },
          e("div", { className: "container nav-links" },
            e("nav", { className: "nav-links-group" },
              e("a", { className: "nav-link", href: "#home" }, "Home"),
              e("a", { className: "nav-link", href: "#about" }, "About"),
              e("a", { className: "nav-link", href: "#courses" }, "Courses (19)"),
              e("div", {
                className: "dropdown" + (menuOpen ? " open" : ""),
                onMouseEnter: () => setMenuOpen(true),
                onMouseLeave: () => setMenuOpen(false),
              },
                e("span", { className: "nav-link", onClick: () => setMenuOpen(!menuOpen) },
                  "Student Zone ", e("i", { className: "fas fa-chevron-down", style: { fontSize: "11px" } })
                ),
                e("div", { className: "dropdown-menu" },
                  e("a", { className: "dropdown-item", href: "#student-zone", onClick: () => setMenuOpen(false) }, e("i", { className: "fas fa-certificate" }), "Certificate Verify"),
                  e("div", { className: "dropdown-item", onClick: () => { setMenuOpen(false); openEnroll(); } }, e("i", { className: "fas fa-user-plus" }), "Online Registration"),
                  e("a", { className: "dropdown-item", href: "#student-zone", onClick: () => setMenuOpen(false) }, e("i", { className: "fas fa-sign-in-alt" }), "Student Login")
                )
              ),
              e("a", { className: "nav-link", href: "#updates" }, "Updates"),
              e("a", { className: "nav-link", href: "#testimonials" }, "Testimonials"),
              e("a", { className: "nav-link", href: "#contact" }, "Contact")
            ),
            e("button", { className: "btn btn-outline btn-sm", onClick: () => setChatOpen(true) },
              e("i", { className: "fas fa-robot", style: { color: "var(--primary)" } }), "AI Course Helper"
            )
          )
        )
      ),

      // Hero
      e("section", { id: "home", className: "hero" },
        e("div", { className: "container hero-grid" },
          e("div", null,
            e("span", { className: "live-pill" }, e("span", { className: "pulse-dot" }), "Admissions Open • MSME, Tally & Marg Partner"),
            e("h1", null, "Transform Your Career with ", e("span", null, "Practical IT Education")),
            e("p", null, "HAZE Institute delivers industry-relevant diplomas, accounting, programming, and typing certifications in Chipiyana Buzurg, GB Nagar — built for real job readiness."),
            e("div", { className: "hero-actions" },
              e(MagneticBtn, { className: "btn btn-primary", onClick: () => document.getElementById("courses").scrollIntoView({ behavior: "smooth" }) },
                e("i", { className: "fas fa-book-open" }), "Explore 19 Courses"
              ),
              e(MagneticBtn, { className: "btn btn-outline", onClick: () => setChatOpen(true) },
                e("i", { className: "fas fa-robot" }), "Ask HAZE AI"
              )
            ),
            e("div", { className: "hero-stats" },
              e("div", { className: "hero-stat-cell" }, e("div", { className: "stat-num" }, data.stats.courses_offered), e("div", { className: "stat-lbl" }, "Courses Synced")),
              e("div", { className: "hero-stat-cell" }, e("div", { className: "stat-num" }, data.stats.students_trained + "+"), e("div", { className: "stat-lbl" }, "Students Trained")),
              e("div", { className: "hero-stat-cell" }, e("div", { className: "stat-num" }, data.stats.practical_training_pct + "%"), e("div", { className: "stat-lbl" }, "Practical Labs")),
              e("div", { className: "hero-stat-cell" }, e("div", { className: "stat-num" }, data.stats.years_experience + "+ Yrs"), e("div", { className: "stat-lbl" }, "Since 2015"))
            )
          ),
          e("div", { className: "hero-bento" },
            e("div", { className: "bento-head" },
              e("div", null,
                e("strong", null, "Popular Career Tracks"),
                e("span", null, "Click any program to calculate fees & enroll")
              ),
              e("span", { className: "status-chip" }, backendMode)
            ),
            e("div", { className: "bento-tracks" },
              [
                { id: 1, icon: "fa-laptop-code", title: "ADCA-WEB Diploma", sub: "12 Months • Office + Web Design", fee: "Rs. 12,000/-", tag: "Most Popular" },
                { id: 9, icon: "fa-calculator", title: "Tally Prime & GST Accounting", sub: "3 Months • Authorized Tally Partner", fee: "Rs. 5,000/-", tag: "Job Ready" },
                { id: 12, icon: "fa-code", title: "Python & Web Designing", sub: "3 Months • Practical Coding Labs", fee: "Rs. 3,000/-", tag: "Beginner Friendly" },
                { id: 17, icon: "fa-keyboard", title: "Hindi & English Typing", sub: "2 Months • SSC / UP Govt Prep", fee: "Rs. 2,000/-", tag: "Exam Focus" },
              ].map((tr) =>
                e("div", { key: tr.id, className: "bento-track", onClick: () => openEnroll(tr.id) },
                  e("div", { className: "bento-track-left" },
                    e("div", { className: "bento-track-icon" }, e("i", { className: "fas " + tr.icon })),
                    e("div", null,
                      e("div", { className: "bento-track-title" }, tr.title),
                      e("div", { className: "bento-track-sub" }, tr.sub)
                    )
                  ),
                  e("div", { className: "bento-track-price" },
                    e("strong", null, tr.fee),
                    e("span", null, tr.tag)
                  )
                )
              )
            ),
            e("div", { className: "bento-partners" },
              e("span", { className: "partner-badge" }, e("i", { className: "fas fa-check-circle" }), "Tally Authorized"),
              e("span", { className: "partner-badge" }, e("i", { className: "fas fa-check-circle" }), "Marg Partner"),
              e("span", { className: "partner-badge" }, e("i", { className: "fas fa-check-circle" }), "MSME & CSC Registered")
            )
          )
        )
      ),

      // About
      e("section", { id: "about", className: "section" },
        e("div", { className: "container" },
          e("div", { className: "section-head" },
            e("div", { className: "section-kicker" }, "Since 2015 • Govt. & MSME Registered"),
            e("h2", null, data.about.title),
            e("p", null, data.about.description)
          ),
          e("div", { className: "grid-4" },
            e("div", { className: "card" },
              e("div", { className: "icon-box" }, e("i", { className: "fas fa-laptop-code" })),
              e("h3", null, "Job-Oriented Courses"),
              e("p", null, "Practical curriculum across Tally, ADCA, Python, Web Design, and Govt Typing.")
            ),
            e("div", { className: "card" },
              e("div", { className: "icon-box" }, e("i", { className: "fas fa-chalkboard-teacher" })),
              e("h3", null, "Experienced Faculty"),
              e("p", null, "Certified trainers guiding students with individual system practice.")
            ),
            e("div", { className: "card" },
              e("div", { className: "icon-box" }, e("i", { className: "fas fa-clock" })),
              e("h3", null, "Flexible Batches"),
              e("p", null, "Morning to evening batches (Mon–Sat, 9:00 AM – 7:00 PM) with online & offline support.")
            ),
            e("div", { className: "card" },
              e("div", { className: "icon-box" }, e("i", { className: "fas fa-briefcase" })),
              e("h3", null, "Placement Guidance"),
              e("p", null, "Career preparation and interview guidance for accounting and IT roles.")
            )
          )
        )
      ),

      // Courses (3. Tab Pill Glide, 1. Search Expand, 4. Toggle Squash, 2. Skeleton Handoff, 8. Velocity Tilt, 10. Liquid Heart)
      e("section", { id: "courses", className: "section soft" },
        e("div", { className: "container" },
          e("div", { className: "section-head" },
            e("h2", null, "All " + data.courses.length + " Professional Courses"),
            e("p", null, "Explore 19 MSME-recognized diploma, accounting, programming, and typing programs with transparent fees.")
          ),
          e("div", { className: "glide-tabs-wrap" },
            e("div", { className: "glide-tabs" },
              e("div", { className: "glide-pill-bg", style: { left: pillStyle.left + "px", width: pillStyle.width + "px" } }),
              [
                ["all", "All Courses (" + data.courses.length + ")"],
                ["diploma", "Diploma"],
                ["programming", "Programming & Web"],
                ["accounting", "Accounting & Tally"],
                ["certificate", "Certificate"],
                ["typing", "Typing"],
              ].map(([key, label]) =>
                e("button", {
                  key,
                  ref: (el) => { if (el) tabRefs.current[key] = el; },
                  className: "glide-tab" + (cat === key ? " active" : ""),
                  onClick: () => switchCategory(key),
                }, label)
              )
            )
          ),
          e("div", { className: "courses-toolbar" },
            e("div", { className: "search-expand" + (searchFocused ? " expanded" : "") },
              e("i", { className: "fas fa-search" }),
              e("input", {
                className: "input",
                placeholder: "Search Tally, ADCA, Python, Typing...",
                value: search,
                onFocus: () => setSearchFocused(true),
                onBlur: () => setSearchFocused(false),
                onChange: (ev) => setSearch(ev.target.value),
              })
            ),
            e("div", { className: "squash-toggle-wrap" },
              e("span", null, "2-Installment View"),
              e("button", {
                type: "button",
                className: "squash-toggle" + (installmentView ? " on" : ""),
                onClick: () => setInstallmentView(!installmentView),
                "aria-label": "Toggle 2-Installment Fee View",
              }, e("div", { className: "squash-knob" }))
            )
          ),
          skeleton
            ? e("div", { className: "grid-3" },
                [1, 2, 3, 4, 5, 6].map((n) =>
                  e("div", { key: n, className: "card" },
                    e("div", { className: "skeleton-box", style: { height: 18, width: "42%", marginBottom: 14 } }),
                    e("div", { className: "skeleton-box", style: { height: 22, width: "90%", marginBottom: 10 } }),
                    e("div", { className: "skeleton-box", style: { height: 14, width: "75%", marginBottom: 22 } }),
                    e("div", { className: "skeleton-box", style: { height: 36, width: "100%" } })
                  )
                )
              )
            : e("div", { className: "grid-3" },
                filteredCourses.map((c) =>
                  e(CourseCard, {
                    key: c.id,
                    c,
                    installmentView,
                    liked: likedIds.includes(c.id),
                    onToggleLike: toggleLike,
                    onEnroll: openEnroll,
                  })
                )
              )
        )
      ),

      // Student Zone (7. Button to Progress)
      e("section", { id: "student-zone", className: "section" },
        e("div", { className: "container" },
          e("div", { className: "section-head" },
            e("h2", null, "Student Zone & Online Verification"),
            e("p", null, "Verify student certificates online or sign in to view attendance, fee status, and course progress.")
          ),
          e("div", { className: "grid-2" },
            e("div", { className: "card" },
              e("h3", null, e("i", { className: "fas fa-certificate", style: { color: "var(--primary)", marginRight: 8 } }), "Certificate Verification"),
              e("p", { style: { marginBottom: 12 } }, "Enter your Certificate ID (e.g. HICE-2026-0142) to verify credentials instantly."),
              e("div", { style: { display: "flex", gap: 8 } },
                e("input", { className: "input", value: certId, onChange: (ev) => setCertId(ev.target.value), placeholder: "Certificate ID" }),
                e("button", { className: "btn btn-primary btn-sm btn-progress", onClick: handleVerifyCert },
                  certProg > 0 && e("span", { className: "btn-progress-bar", style: { width: certProg + "%" } }),
                  e("span", { style: { position: "relative", zIndex: 2 } }, certProg === 100 ? "✓ Verified" : "Verify")
                )
              ),
              certRes && (certRes.ok
                ? e("div", { className: "result-box ok" },
                    e("strong", { style: { color: "var(--accent)" } }, certRes.cert.status),
                    e("div", { style: { fontWeight: 700, marginTop: 4 } }, certRes.cert.student_name),
                    e("div", null, "Course: " + certRes.cert.course_name),
                    e("div", { style: { fontSize: 12.5, color: "var(--text-muted)" } }, "ID: " + certRes.cert.cert_id + " • Grade: " + certRes.cert.grade + " • Issued: " + certRes.cert.issued_date)
                  )
                : e("div", { className: "result-box err" }, certRes.error))
            ),
            e("div", { className: "card" },
              e("h3", null, e("i", { className: "fas fa-user-graduate", style: { color: "var(--primary)", marginRight: 8 } }), "Student Portal Login"),
              e("p", { style: { marginBottom: 12 } }, "Sign in with your Roll Number and Password to view attendance, fees, and progress."),
              e("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: 8 } },
                e("input", { className: "input", value: rollNo, onChange: (ev) => setRollNo(ev.target.value), placeholder: "Roll No." }),
                e("input", { className: "input", type: "password", value: pass, onChange: (ev) => setPass(ev.target.value), placeholder: "Password" }),
                e("button", { className: "btn btn-primary btn-sm btn-progress", onClick: handleLogin },
                  loginProg > 0 && e("span", { className: "btn-progress-bar", style: { width: loginProg + "%" } }),
                  e("span", { style: { position: "relative", zIndex: 2 } }, loginProg === 100 ? "✓ Signed In" : "Login")
                )
              ),
              stuRes && (stuRes.ok
                ? e("div", { className: "result-box ok" },
                    e("strong", { style: { color: "var(--accent)" } }, "Logged In: " + stuRes.student.roll_no),
                    e("div", { style: { fontWeight: 700, marginTop: 4 } }, stuRes.student.full_name + " — " + stuRes.student.batch_name),
                    e("div", null, "Attendance: " + stuRes.student.attendance_pct + "% • Fee Paid: Rs. " + Number(stuRes.student.fee_paid).toLocaleString("en-IN") + " (Due: Rs. " + Number(stuRes.student.fee_due).toLocaleString("en-IN") + ")"),
                    e("div", { style: { fontSize: 12.5, color: "var(--text-muted)" } }, "Next Module: " + stuRes.student.next_module + " • Quiz Score: " + stuRes.student.quiz_score)
                  )
                : e("div", { className: "result-box err" }, stuRes.error))
            )
          )
        )
      ),

      // Updates & Testimonials
      e("section", { id: "updates", className: "section soft" },
        e("div", { className: "container" },
          e("div", { className: "grid-2" },
            e("div", { className: "card" },
              e("h3", { style: { marginBottom: 14 } }, e("i", { className: "fas fa-bullhorn", style: { color: "var(--primary)", marginRight: 8 } }), "Latest News & Announcements"),
              data.news.map((n) =>
                e("div", { key: n.id, className: "list-item" },
                  e("div", { className: "list-date" }, n.published_label + " — " + n.title),
                  e("p", null, n.summary)
                )
              )
            ),
            e("div", { className: "card" },
              e("h3", { style: { marginBottom: 14 } }, e("i", { className: "fas fa-calendar-check", style: { color: "var(--accent)", marginRight: 8 } }), "Upcoming Events"),
              data.events.map((ev) =>
                e("div", { key: ev.id, className: "list-item" },
                  e("div", { className: "list-date", style: { color: "var(--accent)" } }, ev.event_schedule),
                  e("strong", { style: { fontSize: 14, display: "block", marginBottom: 2 } }, ev.event_title),
                  e("p", null, ev.description)
                )
              )
            )
          ),
          e("div", { id: "testimonials", style: { marginTop: 48 } },
            e("div", { className: "section-head", style: { marginBottom: 28 } },
              e("h2", null, "Our Successful Students"),
              e("p", null, "Feedback from students trained at HAZE Institute")
            ),
            e("div", { className: "grid-3" },
              data.testimonials.map((t) =>
                e("div", { key: t.id, className: "card" },
                  e("p", { style: { fontStyle: "italic", marginBottom: 14 } }, '"' + t.description + '"'),
                  e("strong", { style: { display: "block" } }, t.student_name),
                  e("span", { style: { fontSize: 12.5, color: "var(--primary)", fontWeight: 600 } }, t.course_name)
                )
              )
            )
          )
        )
      ),

      // Footer
      e("footer", { id: "contact" },
        e("div", { className: "container" },
          e("div", { className: "grid-4" },
            e("div", null,
              e("h4", null, "Quick Links"),
              e("ul", { className: "foot-links" },
                e("li", null, e("a", { href: "#about" }, "About Us")),
                e("li", null, e("a", { href: "#courses" }, "All 19 Courses")),
                e("li", null, e("a", { href: "#student-zone" }, "Certificate Verify")),
                e("li", null, e("a", { href: "#student-zone" }, "Student Login")),
                e("li", null, e("a", { href: "#updates" }, "News & Events"))
              )
            ),
            e("div", null,
              e("h4", null, "Course Categories"),
              e("ul", { className: "foot-links" },
                e("li", null, e("a", { href: "#courses", onClick: () => switchCategory("diploma") }, "Diploma Courses")),
                e("li", null, e("a", { href: "#courses", onClick: () => switchCategory("programming") }, "Programming & Web")),
                e("li", null, e("a", { href: "#courses", onClick: () => switchCategory("accounting") }, "Accounting & Tally")),
                e("li", null, e("a", { href: "#courses", onClick: () => switchCategory("certificate") }, "Certificate Courses")),
                e("li", null, e("a", { href: "#courses", onClick: () => switchCategory("typing") }, "Typing Courses"))
              )
            ),
            e("div", null,
              e("h4", null, "Contact Info"),
              e("p", { style: { marginBottom: 8 } }, "Village & Post Chipiyana Buzurg, Tehsil Dadri, GB Nagar, UP 201009"),
              e("p", { style: { marginBottom: 8 } }, "Phone: +91 9873547665"),
              e("p", { style: { marginBottom: 8 } }, "Email: info@hazeinstitute.in"),
              e("p", null, "Hours: Mon–Sat, 9:00 AM – 7:00 PM")
            ),
            e("div", null,
              e("h4", null, "Location"),
              e("iframe", {
                src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3573.143145528732!2d77.4530541!3d28.6276893!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cefd7184ca489%3A0x365ac20d7edfbe84!2sHaze%20Institute%20of%20Computer%20Education!5e0!3m2!1sen!2sin!4v1603794290143",
                width: "100%", height: "160", style: { border: 0, borderRadius: "10px" }, loading: "lazy"
              })
            )
          ),
          e("div", { className: "foot-bottom" },
            e("span", null, "© 2026 HAZE Institute of Computer Education. All Rights Reserved."),
            e("span", null, "Developed by ", e("a", { href: "https://supavsolutions.com", target: "_blank", style: { color: "var(--primary)", fontWeight: 600 } }, "SuPav Solutions"))
          )
        )
      ),

      // Registration Modal with 9. Hold to Confirm
      regOpen && e("div", { className: "modal-backdrop", onClick: (ev) => { if (ev.target === ev.currentTarget) setRegOpen(false); } },
        e("div", { className: "modal-card" },
          e("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 } },
            e("h3", null, "Student Registration (19 Courses)"),
            e("button", { type: "button", className: "btn btn-outline btn-sm", onClick: () => setRegOpen(false) }, "✕")
          ),
          e("label", { style: { fontSize: 13, fontWeight: 600, display: "block", marginBottom: 4 } }, "Select Course"),
          e("select", { value: regCourseId, onChange: (ev) => setRegCourseId(Number(ev.target.value)), style: { marginBottom: 12 } },
            data.courses.map((c) => e("option", { key: c.id, value: c.id }, c.course_name + " (Rs. " + c.offer_fees + "/-)"))
          ),
          e("label", { style: { fontSize: 13, fontWeight: 600, display: "block", marginBottom: 4 } }, "Payment Plan"),
          e("select", { value: regPlan, onChange: (ev) => setRegPlan(ev.target.value), style: { marginBottom: 12 } },
            e("option", { value: "full" }, "One-time Fee Payment"),
            e("option", { value: "installment" }, "2-Installment Plan (50% + 50%)")
          ),
          selectedCourse && e("div", { className: "result-box", style: { marginTop: 0, marginBottom: 12 } },
            e("strong", null, selectedCourse.course_name),
            e("div", null, "Duration: " + selectedCourse.course_duration + " • ",
              regPlan === "full"
                ? "Fee: Rs. " + Number(selectedCourse.offer_fees).toLocaleString("en-IN") + "/-"
                : "2 Installments of Rs. " + Math.ceil(selectedCourse.offer_fees / 2).toLocaleString("en-IN") + "/- each"
            )
          ),
          e("input", { className: "input", style: { marginBottom: 8 }, placeholder: "Full Name", value: regName, onChange: (ev) => setRegName(ev.target.value) }),
          e("input", { className: "input", style: { marginBottom: 8 }, placeholder: "Email Address (optional)", value: regEmail, onChange: (ev) => setRegEmail(ev.target.value) }),
          e("input", { className: "input", style: { marginBottom: 12 }, placeholder: "Phone / WhatsApp Number", value: regPhone, onChange: (ev) => setRegPhone(ev.target.value) }),
          regMsg && e("div", { className: "result-box ok", style: { marginTop: 0, marginBottom: 12 } }, regMsg),
          e("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8 } },
            e("button", { type: "button", className: "btn btn-outline btn-sm", onClick: () => setRegOpen(false) }, "Close"),
            e("button", {
              type: "button",
              className: "btn btn-sm hold-btn",
              onMouseDown: startHold,
              onMouseUp: stopHold,
              onMouseLeave: stopHold,
              onTouchStart: startHold,
              onTouchEnd: stopHold,
              onClick: submitRegistration,
            },
              e("span", { className: "hold-fill", style: { width: holdPct + "%" } }),
              e("span", { className: "hold-label" },
                e("i", { className: "fas fa-fingerprint" }),
                holdPct >= 100 ? "Confirmed!" : "Hold to Confirm"
              )
            )
          )
        )
      ),

      // Floating AI Assistant
      e(MagneticBtn, { className: "chat-fab", onClick: () => setChatOpen(!chatOpen) },
        e("i", { className: "fas fa-robot" }), "HAZE AI"
      ),
      chatOpen && e("div", { className: "chat-drawer" },
        e("div", { className: "chat-head" },
          e("strong", null, "HAZE AI Assistant"),
          e("button", { className: "btn btn-outline btn-sm", style: { padding: "3px 8px" }, onClick: () => setChatOpen(false) }, "✕")
        ),
        e("div", { className: "chat-body" },
          messages.map((m, idx) => e("div", { key: idx, className: "chat-msg " + m.who }, m.text))
        ),
        e("div", { className: "chat-chips" },
          ["3 month job courses?", "Tally fees?", "Python & Web?", "Timings & address?"].map((q) =>
            e("span", { key: q, className: "chip", onClick: () => sendChat(q) }, q)
          )
        ),
        e("div", { className: "chat-foot" },
          e("input", {
            className: "input",
            placeholder: "Ask about courses or fees...",
            value: chatInput,
            onChange: (ev) => setChatInput(ev.target.value),
            onKeyDown: (ev) => { if (ev.key === "Enter") sendChat(); },
          }),
          e("button", { className: "btn btn-primary btn-sm", onClick: () => sendChat() }, e("i", { className: "fas fa-paper-plane" }))
        )
      )
    );
  }

  ReactDOM.createRoot(document.getElementById("root")).render(e(App));
})();
