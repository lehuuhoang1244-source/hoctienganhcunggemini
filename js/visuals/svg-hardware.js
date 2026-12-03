/**
 * TeleLex Visuals Part 1 — Linh kiện, Bán dẫn, Mạch Tương tự, Nguồn Công suất, Bộ lọc & Dao động
 * Mỗi khái niệm vẽ đúng ký hiệu nguyên lý / đặc tuyến kỹ thuật riêng biệt, không dùng chung sai lệch.
 */
window.TELELEX_DRAWINGS = window.TELELEX_DRAWINGS || {};

(function (D) {
  // ==================== ĐIỆN TRỞ & BIẾN TRỞ ====================
  D.resistor_fixed = function (c) {
    return (
      '<line x1="36" y1="68" x2="96" y2="68" stroke="#94a3b8" stroke-width="4"/>' +
      '<line x1="264" y1="68" x2="324" y2="68" stroke="#94a3b8" stroke-width="4"/>' +
      '<rect x="96" y="46" width="168" height="44" rx="14" fill="#d6b88d" stroke="#f8fafc" stroke-width="1.5"/>' +
      '<rect x="122" y="46" width="13" height="44" fill="#ef4444"/>' +
      '<rect x="150" y="46" width="13" height="44" fill="#a855f7"/>' +
      '<rect x="178" y="46" width="13" height="44" fill="#f97316"/>' +
      '<rect x="226" y="46" width="10" height="44" fill="#eab308"/>' +
      '<path d="M56 142 H110 L122 124 L140 160 L158 124 L176 160 L194 124 L212 160 L230 124 L242 142 H304" fill="none" stroke="' + c + '" stroke-width="3"/>' +
      '<text x="180" y="116" text-anchor="middle" fill="#cbd5e1" font-size="10">Điện trở 4 vòng màu &amp; Ký hiệu R (Ω)</text>'
    );
  };

  D.potentiometer = function (c) {
    return (
      '<circle cx="102" cy="96" r="36" fill="#1e293b" stroke="#cbd5e1" stroke-width="2.5"/>' +
      '<circle cx="102" cy="96" r="22" fill="#0f172a" stroke="' + c + '" stroke-width="2"/>' +
      '<line x1="102" y1="96" x2="118" y2="78" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round"/>' +
      '<line x1="82" y1="130" x2="82" y2="156" stroke="#94a3b8" stroke-width="3"/>' +
      '<line x1="102" y1="132" x2="102" y2="156" stroke="#fbbf24" stroke-width="3"/>' +
      '<line x1="122" y1="130" x2="122" y2="156" stroke="#94a3b8" stroke-width="3"/>' +
      '<path d="M168 110 H192 L202 92 L218 128 L234 92 L250 128 L266 92 L276 110 H312" fill="none" stroke="' + c + '" stroke-width="2.8"/>' +
      '<line x1="234" y1="54" x2="234" y2="88" stroke="#fbbf24" stroke-width="2.5"/>' +
      '<polygon points="234,92 228,80 240,80" fill="#fbbf24"/>' +
      '<text x="234" y="48" text-anchor="middle" fill="#fbbf24" font-size="10">Chân chạy Wiper</text>' +
      '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Biến trở xoay 3 chân thay đổi giá trị R</text>'
    );
  };

  D.thermistor = function (c) {
    return (
      '<circle cx="96" cy="94" r="28" fill="#0f172a" stroke="#f97316" stroke-width="3"/>' +
      '<text x="96" y="99" text-anchor="middle" fill="#fb923c" font-size="12" font-weight="700">NTC</text>' +
      '<line x1="84" y1="120" x2="84" y2="156" stroke="#94a3b8" stroke-width="3"/>' +
      '<line x1="108" y1="120" x2="108" y2="156" stroke="#94a3b8" stroke-width="3"/>' +
      '<rect x="176" y="80" width="96" height="32" fill="#0f172a" stroke="' + c + '" stroke-width="2.5"/>' +
      '<line x1="148" y1="96" x2="176" y2="96" stroke="#cbd5e1" stroke-width="2.5"/>' +
      '<line x1="272" y1="96" x2="304" y2="96" stroke="#cbd5e1" stroke-width="2.5"/>' +
      '<polyline points="186,128 252,64 274,64" fill="none" stroke="#ef4444" stroke-width="2.5"/>' +
      '<text x="268" y="138" fill="#ef4444" font-size="12" font-weight="700">t° ↑ ⇒ R ↓</text>' +
      '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Nhiệt trở cảm biến nhiệt độ NTC / PTC</text>'
    );
  };

  D.photoresistor = function (c) {
    return (
      '<circle cx="110" cy="100" r="34" fill="#1e293b" stroke="#f59e0b" stroke-width="2.5"/>' +
      '<path d="M88 86 H128 C134 86 134 95 128 95 H92 C86 95 86 104 92 104 H128 C134 104 134 114 128 114 H88" fill="none" stroke="#ef4444" stroke-width="2.5"/>' +
      '<path d="M198 52 L222 76 M214 76 H222 V68" fill="none" stroke="#fbbf24" stroke-width="2.2"/>' +
      '<path d="M216 44 L240 68 M232 68 H240 V60" fill="none" stroke="#fbbf24" stroke-width="2.2"/>' +
      '<rect x="200" y="86" width="92" height="28" rx="4" fill="#0f172a" stroke="' + c + '" stroke-width="2.5"/>' +
      '<line x1="172" y1="100" x2="200" y2="100" stroke="#cbd5e1" stroke-width="2.5"/>' +
      '<line x1="292" y1="100" x2="320" y2="100" stroke="#cbd5e1" stroke-width="2.5"/>' +
      '<text x="246" y="140" text-anchor="middle" fill="#fbbf24" font-size="11">Ánh sáng ↑ ⇒ R giảm mạnh</text>'
    );
  };

  D.varistor = function (c) {
    return (
      '<circle cx="102" cy="94" r="32" fill="#1d4ed8" stroke="#60a5fa" stroke-width="2.5"/>' +
      '<text x="102" y="98" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">MOV</text>' +
      '<line x1="88" y1="124" x2="88" y2="158" stroke="#94a3b8" stroke-width="3"/>' +
      '<line x1="116" y1="124" x2="116" y2="158" stroke="#94a3b8" stroke-width="3"/>' +
      '<rect x="204" y="82" width="84" height="28" fill="#0f172a" stroke="' + c + '" stroke-width="2.5"/>' +
      '<polyline points="216,124 268,68 286,68" fill="none" stroke="#fbbf24" stroke-width="2.5"/>' +
      '<text x="246" y="56" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">⚡ Chống xung sét U &gt; Vclamp</text>'
    );
  };

  D.pullup_resistor = function (c) {
    return (
      '<text x="180" y="42" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">VCC (+3.3V)</text>' +
      '<line x1="160" y1="48" x2="200" y2="48" stroke="#fbbf24" stroke-width="3"/>' +
      '<line x1="180" y1="48" x2="180" y2="62" stroke="#cbd5e1" stroke-width="2.5"/>' +
      '<rect x="168" y="62" width="24" height="44" rx="3" fill="#0f172a" stroke="' + c + '" stroke-width="2.5"/>' +
      '<text x="218" y="88" fill="' + c + '" font-size="11" font-weight="700">10 kΩ</text>' +
      '<line x1="180" y1="106" x2="180" y2="128" stroke="#cbd5e1" stroke-width="2.5"/>' +
      '<circle cx="180" cy="116" r="4" fill="#4ade80"/>' +
      '<line x1="180" y1="116" x2="268" y2="116" stroke="#4ade80" stroke-width="2.5"/>' +
      '<rect x="268" y="100" width="64" height="32" rx="5" fill="#0f172a" stroke="#4ade80" stroke-width="2"/>' +
      '<text x="300" y="120" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">GPIO</text>' +
      '<line x1="180" y1="128" x2="164" y2="148" stroke="#f87171" stroke-width="2.5"/>' +
      '<line x1="180" y1="152" x2="180" y2="168" stroke="#94a3b8" stroke-width="2.5"/>' +
      '<line x1="166" y1="168" x2="194" y2="168" stroke="#94a3b8" stroke-width="2.5"/>' +
      '<text x="124" y="146" fill="#cbd5e1" font-size="10">Nút nhấn</text>'
    );
  };

  D.shunt_resistor = function (c) {
    return (
      '<line x1="36" y1="86" x2="118" y2="86" stroke="#fbbf24" stroke-width="5"/>' +
      '<rect x="118" y="68" width="124" height="36" rx="6" fill="#1e293b" stroke="' + c + '" stroke-width="2.8"/>' +
      '<text x="180" y="91" text-anchor="middle" fill="#f8fafc" font-family="monospace" font-size="13" font-weight="700">R010 (10 mΩ)</text>' +
      '<line x1="242" y1="86" x2="324" y2="86" stroke="#fbbf24" stroke-width="5"/>' +
      '<line x1="130" y1="104" x2="154" y2="146" stroke="#38bdf8" stroke-width="2"/>' +
      '<line x1="230" y1="104" x2="206" y2="146" stroke="#38bdf8" stroke-width="2"/>' +
      '<rect x="144" y="142" width="72" height="26" rx="5" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>' +
      '<text x="180" y="159" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="700">Đo áp Kelvin</text>'
    );
  };

  // ==================== TỤ ĐIỆN & NẠP XẢ ====================
  D.capacitor_elec = function (c) {
    return (
      '<rect x="64" y="44" width="64" height="84" rx="10" fill="#1e3a8a" stroke="' + c + '" stroke-width="2"/>' +
      '<rect x="112" y="44" width="16" height="84" rx="4" fill="#cbd5e1"/>' +
      '<text x="120" y="90" text-anchor="middle" fill="#0f172a" font-weight="700" font-size="14">−</text>' +
      '<line x1="82" y1="128" x2="82" y2="164" stroke="#94a3b8" stroke-width="3.5"/>' +
      '<line x1="110" y1="128" x2="110" y2="152" stroke="#94a3b8" stroke-width="3.5"/>' +
      '<line x1="188" y1="98" x2="236" y2="98" stroke="#e2e8f0" stroke-width="2.5"/>' +
      '<line x1="236" y1="62" x2="236" y2="134" stroke="' + c + '" stroke-width="4"/>' +
      '<line x1="254" y1="62" x2="254" y2="134" stroke="' + c + '" stroke-width="4"/>' +
      '<line x1="254" y1="98" x2="304" y2="98" stroke="#e2e8f0" stroke-width="2.5"/>' +
      '<text x="222" y="74" fill="#38bdf8" font-size="14" font-weight="700">+</text>' +
      '<text x="264" y="74" fill="#f87171" font-size="14" font-weight="700">−</text>' +
      '<text x="245" y="158" text-anchor="middle" fill="#94a3b8" font-size="11">Tích điện trường C (Farad)</text>'
    );
  };

  D.rc_time_constant = function (c) {
    return (
      '<line x1="54" y1="148" x2="318" y2="148" stroke="#64748b" stroke-width="2"/>' +
      '<line x1="54" y1="42" x2="54" y2="148" stroke="#64748b" stroke-width="2"/>' +
      '<line x1="54" y1="54" x2="314" y2="54" stroke="#475569" stroke-width="1.4" stroke-dasharray="4 4"/>' +
      '<path d="M54 148 Q98 66 184 58 T312 55" fill="none" stroke="' + c + '" stroke-width="3.2"/>' +
      '<line x1="112" y1="88" x2="112" y2="148" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="3 3"/>' +
      '<line x1="54" y1="88" x2="112" y2="88" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="3 3"/>' +
      '<circle cx="112" cy="88" r="4.5" fill="#fbbf24"/>' +
      '<text x="112" y="166" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">1τ = R·C (63.2%)</text>' +
      '<text x="278" y="48" text-anchor="middle" fill="#4ade80" font-size="10">5τ ≈ 99.3% VCC</text>'
    );
  };

  D.decoupling_cap = function (c) {
    return (
      '<line x1="42" y1="54" x2="318" y2="54" stroke="#fbbf24" stroke-width="3"/>' +
      '<text x="72" y="46" fill="#fbbf24" font-size="11" font-weight="700">VCC 3.3V</text>' +
      '<rect x="208" y="78" width="88" height="64" rx="6" fill="#0f172a" stroke="#f8fafc" stroke-width="2.2"/>' +
      '<text x="252" y="114" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">IC / MCU</text>' +
      '<line x1="232" y1="54" x2="232" y2="78" stroke="#fbbf24" stroke-width="2.5"/>' +
      '<line x1="146" y1="54" x2="146" y2="92" stroke="' + c + '" stroke-width="2.5"/>' +
      '<line x1="130" y1="92" x2="162" y2="92" stroke="' + c + '" stroke-width="3.5"/>' +
      '<line x1="130" y1="104" x2="162" y2="104" stroke="' + c + '" stroke-width="3.5"/>' +
      '<line x1="146" y1="104" x2="146" y2="152" stroke="#94a3b8" stroke-width="2.5"/>' +
      '<line x1="232" y1="142" x2="232" y2="152" stroke="#94a3b8" stroke-width="2.5"/>' +
      '<line x1="42" y1="152" x2="318" y2="152" stroke="#64748b" stroke-width="3"/>' +
      '<text x="92" y="102" fill="#4ade80" font-size="10" font-weight="700">100 nF thoát nhiễu</text>'
    );
  };

  D.esr_cap = function (c) {
    return (
      '<rect x="66" y="64" width="228" height="66" rx="12" fill="#0f172a" stroke="#64748b" stroke-width="2" stroke-dasharray="6 4"/>' +
      '<line x1="36" y1="97" x2="122" y2="97" stroke="#cbd5e1" stroke-width="2.8"/>' +
      '<line x1="122" y1="74" x2="122" y2="120" stroke="' + c + '" stroke-width="4"/>' +
      '<line x1="136" y1="74" x2="136" y2="120" stroke="' + c + '" stroke-width="4"/>' +
      '<path d="M136 97 H182 L190 84 L202 110 L214 84 L226 110 L238 84 L246 97 H324" fill="none" stroke="#fbbf24" stroke-width="2.8"/>' +
      '<text x="129" y="60" text-anchor="middle" fill="' + c + '" font-size="11" font-weight="700">C lý tưởng</text>' +
      '<text x="214" y="60" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">+ R_ESR nội trở</text>' +
      '<text x="180" y="158" text-anchor="middle" fill="#94a3b8" font-size="11">Mô hình tụ thực tế có điện trở nối tiếp ESR</text>'
    );
  };

  D.charge_pump = function (c) {
    return (
      '<rect x="46" y="76" width="66" height="46" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="2.2"/>' +
      '<text x="79" y="104" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">+3.3V</text>' +
      '<line x1="112" y1="99" x2="148" y2="99" stroke="#cbd5e1" stroke-width="2.5"/>' +
      '<rect x="148" y="60" width="72" height="78" rx="10" fill="#1e293b" stroke="' + c + '" stroke-width="2.5"/>' +
      '<line x1="170" y1="88" x2="198" y2="88" stroke="#fbbf24" stroke-width="3.5"/>' +
      '<line x1="170" y1="98" x2="198" y2="98" stroke="#fbbf24" stroke-width="3.5"/>' +
      '<text x="184" y="124" text-anchor="middle" fill="#cbd5e1" font-size="10">C_fly đóng cắt</text>' +
      '<line x1="220" y1="99" x2="252" y2="99" stroke="#cbd5e1" stroke-width="2.5"/>' +
      '<rect x="252" y="76" width="72" height="46" rx="8" fill="#0f172a" stroke="#4ade80" stroke-width="2.2"/>' +
      '<text x="288" y="104" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="700">+6.6V / -5V</text>' +
      '<text x="180" y="166" text-anchor="middle" fill="#94a3b8" font-size="11">Bơm điện tích nhân áp bằng tụ (Không cuộn cảm)</text>'
    );
  };

  D.electric_charge = function (c) {
    return (
      '<circle cx="112" cy="98" r="24" fill="#ef4444" fill-opacity="0.25" stroke="#ef4444" stroke-width="2.8"/>' +
      '<text x="112" y="105" text-anchor="middle" fill="#f87171" font-size="18" font-weight="700">+Q</text>' +
      '<circle cx="248" cy="98" r="24" fill="#38bdf8" fill-opacity="0.25" stroke="#38bdf8" stroke-width="2.8"/>' +
      '<text x="248" y="105" text-anchor="middle" fill="#38bdf8" font-size="18" font-weight="700">−Q</text>' +
      '<path d="M136 98 H224" stroke="#fbbf24" stroke-width="2.2"/>' +
      '<path d="M132 82 Q180 46 228 82" fill="none" stroke="' + c + '" stroke-width="2"/>' +
      '<path d="M132 114 Q180 150 228 114" fill="none" stroke="' + c + '" stroke-width="2"/>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Đường sức điện trường giữa hai điện tích trái dấu</text>'
    );
  };

  // ==================== CUỘN CẢM, BIẾN ÁP & RƠ-LE ====================
  D.inductor_coil = function (c) {
    return (
      '<path d="M44 102 H88 C88 64, 124 64, 124 102 C124 64, 160 64, 160 102 C160 64, 196 64, 196 102 C196 64, 232 64, 232 102 C232 64, 268 64, 268 102 H316" fill="none" stroke="' + c + '" stroke-width="4"/>' +
      '<ellipse cx="178" cy="82" rx="92" ry="34" fill="none" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="5 4"/>' +
      '<text x="180" y="162" text-anchor="middle" fill="#94a3b8" font-size="11">Cuộn dây tích trữ từ trường L (Henry)</text>'
    );
  };

  D.toroid_choke = function (c) {
    return (
      '<circle cx="180" cy="96" r="48" fill="none" stroke="#10b981" stroke-width="18" stroke-opacity="0.45"/>' +
      '<circle cx="180" cy="96" r="48" fill="none" stroke="' + c + '" stroke-width="2.5"/>' +
      '<circle cx="180" cy="96" r="30" fill="#080e1a" stroke="' + c + '" stroke-width="2"/>' +
      '<path d="M132 76 L152 84 M128 96 L150 96 M132 116 L152 108 M228 76 L208 84 M232 96 L210 96 M228 116 L208 108" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round"/>' +
      '<line x1="78" y1="76" x2="132" y2="76" stroke="#fbbf24" stroke-width="3"/>' +
      '<line x1="228" y1="76" x2="282" y2="76" stroke="#fbbf24" stroke-width="3"/>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Cuộn cảm lõi xuyến tròn (Toroidal Choke) khép kín từ thông</text>'
    );
  };

  D.ferrite_bead = function (c) {
    return (
      '<line x1="40" y1="96" x2="320" y2="96" stroke="#cbd5e1" stroke-width="4"/>' +
      '<rect x="132" y="68" width="96" height="56" rx="14" fill="#334155" stroke="' + c + '" stroke-width="2.5"/>' +
      '<path d="M54 62 L62 46 L70 68 L78 48 L86 64 L94 52" fill="none" stroke="#f87171" stroke-width="2"/>' +
      '<line x1="252" y1="58" x2="306" y2="58" stroke="#4ade80" stroke-width="2.5"/>' +
      '<text x="74" y="40" text-anchor="middle" fill="#f87171" font-size="10">Nhiễu RF</text>' +
      '<text x="279" y="48" text-anchor="middle" fill="#4ade80" font-size="10">DC sạch</text>' +
      '<text x="180" y="164" text-anchor="middle" fill="#94a3b8" font-size="11">Hạt Ferrite hấp thụ nhiễu cao tần thành nhiệt</text>'
    );
  };

  D.transformer = function (c) {
    return (
      '<line x1="56" y1="56" x2="146" y2="56" stroke="#fb923c" stroke-width="2.8"/>' +
      '<path d="M146 56 C166 56, 166 78, 146 78 C166 78, 166 100, 146 100 C166 100, 166 122, 146 122 C166 122, 166 144, 146 144" fill="none" stroke="#fb923c" stroke-width="3.5"/>' +
      '<line x1="56" y1="144" x2="146" y2="144" stroke="#fb923c" stroke-width="2.8"/>' +
      '<line x1="176" y1="52" x2="176" y2="148" stroke="#cbd5e1" stroke-width="3"/>' +
      '<line x1="184" y1="52" x2="184" y2="148" stroke="#cbd5e1" stroke-width="3"/>' +
      '<path d="M214 66 C196 66, 196 90, 214 90 C196 90, 196 114, 214 114 C196 114, 196 138, 214 138" fill="none" stroke="' + c + '" stroke-width="3.5"/>' +
      '<line x1="214" y1="66" x2="304" y2="66" stroke="' + c + '" stroke-width="2.8"/>' +
      '<line x1="214" y1="138" x2="304" y2="138" stroke="' + c + '" stroke-width="2.8"/>' +
      '<text x="86" y="104" text-anchor="middle" fill="#fb923c" font-size="11" font-weight="700">Sơ cấp N1</text>' +
      '<text x="274" y="106" text-anchor="middle" fill="' + c + '" font-size="11" font-weight="700">Thứ cấp N2</text>' +
      '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Máy biến áp cảm ứng từ V2/V1 = N2/N1</text>'
    );
  };

  D.relay = function (c) {
    return (
      '<rect x="74" y="46" width="212" height="104" rx="10" fill="#1e3a8a" fill-opacity="0.32" stroke="' + c + '" stroke-width="2.2"/>' +
      '<rect x="96" y="68" width="44" height="60" rx="5" fill="#0f172a" stroke="#fbbf24" stroke-width="2.2"/>' +
      '<text x="118" y="102" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">Cuộn 5V</text>' +
      '<line x1="146" y1="98" x2="202" y2="98" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<circle cx="216" cy="126" r="5" fill="#f8fafc"/>' +
      '<circle cx="242" cy="74" r="5" fill="#4ade80"/>' +
      '<circle cx="192" cy="74" r="5" fill="#94a3b8"/>' +
      '<line x1="216" y1="126" x2="238" y2="78" stroke="#4ade80" stroke-width="3.5"/>' +
      '<text x="256" y="106" fill="#4ade80" font-size="10" font-weight="700">Tiếp điểm 220V</text>' +
      '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Rơ-le điện từ dùng dòng nhỏ hút đóng tiếp điểm tải lớn</text>'
    );
  };

  // ==================== HỌ ĐI-ỐT & BÁN DẪN ====================
  D.diode_pn = function (c) {
    return (
      '<line x1="48" y1="68" x2="132" y2="68" stroke="#94a3b8" stroke-width="3.5"/>' +
      '<rect x="132" y="52" width="96" height="32" rx="6" fill="#1e293b" stroke="#cbd5e1" stroke-width="1.8"/>' +
      '<rect x="204" y="52" width="16" height="32" fill="#e2e8f0"/>' +
      '<line x1="228" y1="68" x2="312" y2="68" stroke="#94a3b8" stroke-width="3.5"/>' +
      '<line x1="68" y1="132" x2="152" y2="132" stroke="#cbd5e1" stroke-width="2.8"/>' +
      '<polygon points="152,108 152,156 204,132" fill="' + c + '" fill-opacity="0.3" stroke="' + c + '" stroke-width="2.8"/>' +
      '<line x1="206" y1="106" x2="206" y2="158" stroke="#f8fafc" stroke-width="4"/>' +
      '<line x1="206" y1="132" x2="292" y2="132" stroke="#cbd5e1" stroke-width="2.8"/>' +
      '<text x="104" y="122" fill="#38bdf8" font-size="11" font-weight="700">Anode (+)</text>' +
      '<text x="252" y="122" fill="#f87171" font-size="11" font-weight="700">Cathode (−)</text>'
    );
  };

  D.zener_diode = function (c) {
    return (
      '<line x1="56" y1="98" x2="148" y2="98" stroke="#cbd5e1" stroke-width="3"/>' +
      '<polygon points="148,64 148,132 212,98" fill="#fb923c" fill-opacity="0.28" stroke="#fb923c" stroke-width="3"/>' +
      '<polyline points="200,58 214,66 214,130 228,138" fill="none" stroke="#fbbf24" stroke-width="4"/>' +
      '<line x1="214" y1="98" x2="306" y2="98" stroke="#cbd5e1" stroke-width="3"/>' +
      '<text x="180" y="164" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">Đi-ốt Zener vạch chữ Z • Ghim ổn áp ngược Vz</text>'
    );
  };

  D.schottky_diode = function (c) {
    return (
      '<line x1="56" y1="98" x2="148" y2="98" stroke="#cbd5e1" stroke-width="3"/>' +
      '<polygon points="148,64 148,132 212,98" fill="' + c + '" fill-opacity="0.28" stroke="' + c + '" stroke-width="3"/>' +
      '<polyline points="224,72 224,62 214,62 214,134 204,134 204,124" fill="none" stroke="#4ade80" stroke-width="3.6"/>' +
      '<line x1="214" y1="98" x2="306" y2="98" stroke="#cbd5e1" stroke-width="3"/>' +
      '<text x="180" y="164" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">Đi-ốt xung Schottky móc chữ S • Vf ≈ 0.25V siêu nhanh</text>'
    );
  };

  D.led_diode = function (c) {
    return (
      '<path d="M84 114 V74 A24 24 0 0 1 132 74 V114 Z" fill="#ef4444" fill-opacity="0.45" stroke="#f87171" stroke-width="2.5"/>' +
      '<line x1="98" y1="114" x2="98" y2="162" stroke="#cbd5e1" stroke-width="3"/>' +
      '<line x1="118" y1="114" x2="118" y2="146" stroke="#cbd5e1" stroke-width="3"/>' +
      '<polygon points="196,76 196,124 242,100" fill="' + c + '" fill-opacity="0.3" stroke="' + c + '" stroke-width="2.8"/>' +
      '<line x1="244" y1="76" x2="244" y2="124" stroke="#f8fafc" stroke-width="3.5"/>' +
      '<line x1="166" y1="100" x2="196" y2="100" stroke="#cbd5e1" stroke-width="2.5"/>' +
      '<line x1="244" y1="100" x2="294" y2="100" stroke="#cbd5e1" stroke-width="2.5"/>' +
      '<path d="M224 68 L248 44 M240 44 H248 V52" fill="none" stroke="#fbbf24" stroke-width="2.4"/>' +
      '<path d="M242 74 L266 50 M258 50 H266 V58" fill="none" stroke="#fbbf24" stroke-width="2.4"/>' +
      '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Đèn LED phát tia sáng ra ngoài (Chân dài +, chân ngắn −)</text>'
    );
  };

  D.photodiode = function (c) {
    return (
      '<line x1="62" y1="106" x2="150" y2="106" stroke="#cbd5e1" stroke-width="3"/>' +
      '<polygon points="150,74 150,138 210,106" fill="' + c + '" fill-opacity="0.28" stroke="' + c + '" stroke-width="3"/>' +
      '<line x1="212" y1="74" x2="212" y2="138" stroke="#f8fafc" stroke-width="4"/>' +
      '<line x1="212" y1="106" x2="300" y2="106" stroke="#cbd5e1" stroke-width="3"/>' +
      '<path d="M156 40 L182 68 M173 68 H182 V59" fill="none" stroke="#fbbf24" stroke-width="2.6"/>' +
      '<path d="M180 34 L206 62 M197 62 H206 V53" fill="none" stroke="#fbbf24" stroke-width="2.6"/>' +
      '<text x="180" y="166" text-anchor="middle" fill="#fbbf24" font-size="11">Photodiode nhận tia sáng chiếu VÀO sinh dòng quang điện</text>'
    );
  };

  D.varactor_diode = function (c) {
    return (
      '<line x1="56" y1="98" x2="146" y2="98" stroke="#cbd5e1" stroke-width="3"/>' +
      '<polygon points="146,66 146,130 204,98" fill="' + c + '" fill-opacity="0.28" stroke="' + c + '" stroke-width="3"/>' +
      '<line x1="208" y1="66" x2="208" y2="130" stroke="#fbbf24" stroke-width="3.5"/>' +
      '<line x1="220" y1="66" x2="220" y2="130" stroke="#fbbf24" stroke-width="3.5"/>' +
      '<line x1="220" y1="98" x2="304" y2="98" stroke="#cbd5e1" stroke-width="3"/>' +
      '<text x="180" y="164" text-anchor="middle" fill="#94a3b8" font-size="11">Đi-ốt biến dung (Đi-ốt + Tụ điện) chỉnh tần số VCO</text>'
    );
  };

  D.scr_thyristor = function (c) {
    return (
      '<line x1="52" y1="94" x2="144" y2="94" stroke="#cbd5e1" stroke-width="3"/>' +
      '<polygon points="144,62 144,126 206,94" fill="' + c + '" fill-opacity="0.28" stroke="' + c + '" stroke-width="3"/>' +
      '<line x1="208" y1="62" x2="208" y2="126" stroke="#f8fafc" stroke-width="4"/>' +
      '<line x1="208" y1="94" x2="304" y2="94" stroke="#cbd5e1" stroke-width="3"/>' +
      '<polyline points="208,110 238,146 276,146" fill="none" stroke="#fbbf24" stroke-width="3"/>' +
      '<text x="278" y="138" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">Cực kích Gate</text>' +
      '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Thyristor (SCR) tự giữ dẫn sau xung kích Gate</text>'
    );
  };

  D.triac = function (c) {
    return (
      '<line x1="54" y1="96" x2="142" y2="96" stroke="#cbd5e1" stroke-width="3"/>' +
      '<polygon points="142,60 142,94 196,77" fill="' + c + '" fill-opacity="0.3" stroke="' + c + '" stroke-width="2.5"/>' +
      '<polygon points="198,98 198,132 144,115" fill="#fbbf24" fill-opacity="0.3" stroke="#fbbf24" stroke-width="2.5"/>' +
      '<line x1="142" y1="58" x2="142" y2="134" stroke="#f8fafc" stroke-width="3.5"/>' +
      '<line x1="198" y1="58" x2="198" y2="134" stroke="#f8fafc" stroke-width="3.5"/>' +
      '<line x1="198" y1="96" x2="296" y2="96" stroke="#cbd5e1" stroke-width="3"/>' +
      '<polyline points="198,122 228,150 268,150" fill="none" stroke="#4ade80" stroke-width="2.8"/>' +
      '<text x="274" y="144" fill="#4ade80" font-size="11" font-weight="700">Gate</text>' +
      '<text x="174" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">TRIAC dẫn cả 2 chiều điện xoay chiều AC</text>'
    );
  };

  D.optocoupler = function (c) {
    return (
      '<rect x="78" y="44" width="204" height="106" rx="12" fill="#0f172a" stroke="' + c + '" stroke-width="2.5"/>' +
      '<line x1="176" y1="48" x2="176" y2="146" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<polygon points="106,78 134,78 120,104" fill="#fbbf24" fill-opacity="0.35" stroke="#fbbf24" stroke-width="2"/>' +
      '<line x1="106" y1="106" x2="134" y2="106" stroke="#f8fafc" stroke-width="2.5"/>' +
      '<path d="M144 84 L168 84 M144 98 L168 98" stroke="#fbbf24" stroke-width="2.2"/>' +
      '<line x1="212" y1="74" x2="212" y2="118" stroke="#cbd5e1" stroke-width="3"/>' +
      '<line x1="212" y1="84" x2="244" y2="64" stroke="#4ade80" stroke-width="2.5"/>' +
      '<line x1="212" y1="108" x2="244" y2="128" stroke="#4ade80" stroke-width="2.5"/>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Optocoupler truyền tín hiệu bằng tia sáng cách ly điện</text>'
    );
  };

  D.pn_junction = function (c) {
    return (
      '<rect x="54" y="60" width="96" height="76" rx="6" fill="#ef4444" fill-opacity="0.22" stroke="#f87171" stroke-width="2.2"/>' +
      '<rect x="150" y="60" width="60" height="76" fill="#1e293b" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<rect x="210" y="60" width="96" height="76" rx="6" fill="#38bdf8" fill-opacity="0.22" stroke="#38bdf8" stroke-width="2.2"/>' +
      '<text x="102" y="96" text-anchor="middle" fill="#f87171" font-size="14" font-weight="700">Bán dẫn P</text>' +
      '<text x="102" y="116" text-anchor="middle" fill="#cbd5e1" font-size="10">Lỗ trống (+)</text>' +
      '<text x="180" y="102" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">Vùng nghèo</text>' +
      '<text x="258" y="96" text-anchor="middle" fill="#38bdf8" font-size="14" font-weight="700">Bán dẫn N</text>' +
      '<text x="258" y="116" text-anchor="middle" fill="#cbd5e1" font-size="10">Điện tử (−)</text>' +
      '<text x="180" y="164" text-anchor="middle" fill="#94a3b8" font-size="11">Tiếp giáp bán dẫn P-N &amp; Hàng rào thế năng</text>'
    );
  };

  D.bridge_rectifier = function (c) {
    return (
      '<polygon points="150,48 214,98 150,148 86,98" fill="none" stroke="' + c + '" stroke-width="2.8"/>' +
      '<circle cx="86" cy="98" r="4" fill="#fb923c"/><circle cx="214" cy="98" r="4" fill="#4ade80"/>' +
      '<circle cx="150" cy="48" r="4" fill="#fb923c"/><circle cx="150" cy="148" r="4" fill="#94a3b8"/>' +
      '<path d="M36 98 Q48 76 60 98 T84 98" fill="none" stroke="#fb923c" stroke-width="2.5"/>' +
      '<path d="M232 108 Q246 70 260 108 Q274 70 288 108 Q302 70 316 108" fill="none" stroke="#4ade80" stroke-width="2.8"/>' +
      '<text x="150" y="102" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">4 Đi-ốt</text>' +
      '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Cầu chỉnh lưu lật toàn bộ sóng xoay chiều AC sang dương</text>'
    );
  };

  D.clipper_clamper = function (c) {
    return (
      '<path d="M46 104 C66 44, 94 44, 114 104 C134 164, 162 164, 182 104" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<path d="M46 104 L62 68 H98 L114 104 L130 140 H166 L182 104" fill="none" stroke="#f87171" stroke-width="3"/>' +
      '<path d="M212 132 C230 72, 256 72, 274 132 C292 72, 310 72, 324 132" fill="none" stroke="#4ade80" stroke-width="2.8"/>' +
      '<line x1="40" y1="132" x2="328" y2="132" stroke="#475569" stroke-width="1.4"/>' +
      '<text x="114" y="166" text-anchor="middle" fill="#f87171" font-size="10">Xén đỉnh (Clipper)</text>' +
      '<text x="270" y="166" text-anchor="middle" fill="#4ade80" font-size="10">Ghim mức DC (Clamper)</text>'
    );
  };

  // ==================== HỌ TRANSISTOR ====================
  D.bjt_npn = function (c) {
    return (
      '<circle cx="182" cy="96" r="46" fill="#0f172a" stroke="' + c + '" stroke-width="2.6"/>' +
      '<line x1="78" y1="96" x2="158" y2="96" stroke="#fbbf24" stroke-width="3"/>' +
      '<line x1="158" y1="68" x2="158" y2="124" stroke="#f8fafc" stroke-width="4"/>' +
      '<line x1="158" y1="82" x2="206" y2="54" stroke="' + c + '" stroke-width="3"/>' +
      '<line x1="206" y1="54" x2="206" y2="30" stroke="' + c + '" stroke-width="3"/>' +
      '<line x1="158" y1="110" x2="206" y2="138" stroke="' + c + '" stroke-width="3"/>' +
      '<line x1="206" y1="138" x2="206" y2="164" stroke="' + c + '" stroke-width="3"/>' +
      '<polygon points="204,137 190,135 197,124" fill="' + c + '"/>' +
      '<text x="98" y="86" fill="#fbbf24" font-size="12" font-weight="700">Base (Ib)</text>' +
      '<text x="220" y="44" fill="#38bdf8" font-size="12" font-weight="700">Collector (Ic = β·Ib)</text>' +
      '<text x="220" y="160" fill="#cbd5e1" font-size="12">Emitter (Ie)</text>'
    );
  };

  D.mosfet_n = function (c) {
    return (
      '<circle cx="186" cy="96" r="48" fill="#0f172a" stroke="' + c + '" stroke-width="2.6"/>' +
      '<line x1="74" y1="114" x2="154" y2="114" stroke="#fbbf24" stroke-width="3"/>' +
      '<line x1="154" y1="68" x2="154" y2="124" stroke="#fbbf24" stroke-width="3.5"/>' +
      '<line x1="168" y1="66" x2="168" y2="82" stroke="#f8fafc" stroke-width="4"/>' +
      '<line x1="168" y1="88" x2="168" y2="104" stroke="#f8fafc" stroke-width="4"/>' +
      '<line x1="168" y1="110" x2="168" y2="126" stroke="#f8fafc" stroke-width="4"/>' +
      '<polyline points="168,74 210,74 210,30" fill="none" stroke="' + c + '" stroke-width="3"/>' +
      '<polyline points="168,96 210,96 210,162" fill="none" stroke="#4ade80" stroke-width="3"/>' +
      '<line x1="168" y1="118" x2="210" y2="118" stroke="#4ade80" stroke-width="3"/>' +
      '<polygon points="170,96 184,90 184,102" fill="#4ade80"/>' +
      '<text x="86" y="104" fill="#fbbf24" font-size="12" font-weight="700">Gate (Cách ly)</text>' +
      '<text x="222" y="44" fill="' + c + '" font-size="12" font-weight="700">Drain (D)</text>' +
      '<text x="222" y="158" fill="#4ade80" font-size="12" font-weight="700">Source (S)</text>'
    );
  };

  D.igbt = function (c) {
    return (
      '<circle cx="186" cy="96" r="48" fill="#0f172a" stroke="#fb923c" stroke-width="2.6"/>' +
      '<line x1="76" y1="112" x2="154" y2="112" stroke="#fbbf24" stroke-width="3"/>' +
      '<line x1="154" y1="70" x2="154" y2="122" stroke="#fbbf24" stroke-width="3.5"/>' +
      '<line x1="166" y1="68" x2="166" y2="124" stroke="#f8fafc" stroke-width="4"/>' +
      '<line x1="166" y1="82" x2="210" y2="54" stroke="' + c + '" stroke-width="3"/>' +
      '<line x1="210" y1="54" x2="210" y2="30" stroke="' + c + '" stroke-width="3"/>' +
      '<line x1="166" y1="110" x2="210" y2="138" stroke="' + c + '" stroke-width="3"/>' +
      '<line x1="210" y1="138" x2="210" y2="162" stroke="' + c + '" stroke-width="3"/>' +
      '<polygon points="208,137 194,135 201,124" fill="' + c + '"/>' +
      '<text x="74" y="98" fill="#fbbf24" font-size="11" font-weight="700">Cổng MOS (G)</text>' +
      '<text x="222" y="46" fill="#fb923c" font-size="11" font-weight="700">Collector (Áp cao)</text>' +
      '<text x="222" y="158" fill="#cbd5e1" font-size="11">Emitter</text>'
    );
  };

  D.cmos_inv = function (c) {
    return (
      '<text x="186" y="34" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">VDD</text>' +
      '<rect x="156" y="44" width="60" height="40" rx="6" fill="#0f172a" stroke="#f472b6" stroke-width="2.2"/>' +
      '<text x="186" y="68" text-anchor="middle" fill="#f472b6" font-size="11" font-weight="700">PMOS</text>' +
      '<rect x="156" y="106" width="60" height="40" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="2.2"/>' +
      '<text x="186" y="130" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">NMOS</text>' +
      '<polyline points="84,95 126,95 126,64 156,64" fill="none" stroke="#cbd5e1" stroke-width="2.4"/>' +
      '<polyline points="126,95 126,126 156,126" fill="none" stroke="#cbd5e1" stroke-width="2.4"/>' +
      '<line x1="186" y1="84" x2="186" y2="106" stroke="#4ade80" stroke-width="3"/>' +
      '<line x1="186" y1="95" x2="278" y2="95" stroke="#4ade80" stroke-width="3"/>' +
      '<text x="68" y="99" fill="#cbd5e1" font-size="12" font-weight="700">IN</text>' +
      '<text x="292" y="99" fill="#4ade80" font-size="12" font-weight="700">OUT</text>' +
      '<text x="186" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Cặp bù CMOS (PMOS + NMOS) tĩnh không tốn điện</text>'
    );
  };

  D.qpoint_loadline = function (c) {
    return (
      '<line x1="60" y1="150" x2="306" y2="150" stroke="#64748b" stroke-width="2"/>' +
      '<line x1="60" y1="36" x2="60" y2="150" stroke="#64748b" stroke-width="2"/>' +
      '<line x1="60" y1="48" x2="282" y2="150" stroke="#f87171" stroke-width="2.5"/>' +
      '<path d="M60 150 Q70 72 290 70 M60 150 Q70 100 290 98 M60 150 Q70 126 290 124" fill="none" stroke="#475569" stroke-width="1.6"/>' +
      '<circle cx="171" cy="99" r="6" fill="#fbbf24"/>' +
      '<text x="188" y="92" fill="#fbbf24" font-size="12" font-weight="700">Điểm Q (Tuyến tính)</text>' +
      '<text x="98" y="56" fill="#4ade80" font-size="10">Bão hòa (ON)</text>' +
      '<text x="256" y="142" fill="#94a3b8" font-size="10">Ngưng dẫn (OFF)</text>' +
      '<text x="180" y="170" text-anchor="middle" fill="#cbd5e1" font-size="10">Đường tải tĩnh &amp; Điểm phân cực Q trên đặc tuyến Ic–Vce</text>'
    );
  };

  D.current_mirror = function (c) {
    return (
      '<rect x="86" y="78" width="64" height="52" rx="8" fill="#0f172a" stroke="' + c + '" stroke-width="2.4"/>' +
      '<rect x="210" y="78" width="64" height="52" rx="8" fill="#0f172a" stroke="#4ade80" stroke-width="2.4"/>' +
      '<text x="118" y="108" text-anchor="middle" fill="' + c + '" font-size="12" font-weight="700">Q1</text>' +
      '<text x="242" y="108" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="700">Q2</text>' +
      '<line x1="150" y1="104" x2="210" y2="104" stroke="#fbbf24" stroke-width="2.5"/>' +
      '<polyline points="118,78 118,62 180,62 180,104" fill="none" stroke="#fbbf24" stroke-width="2"/>' +
      '<line x1="118" y1="36" x2="118" y2="78" stroke="#38bdf8" stroke-width="3"/>' +
      '<line x1="242" y1="36" x2="242" y2="78" stroke="#4ade80" stroke-width="3"/>' +
      '<text x="92" y="52" fill="#38bdf8" font-size="11" font-weight="700">I_ref ↓</text>' +
      '<text x="254" y="52" fill="#4ade80" font-size="11" font-weight="700">I_out = I_ref ↓</text>' +
      '<text x="180" y="164" text-anchor="middle" fill="#94a3b8" font-size="11">Mạch gương dòng sao chép chính xác dòng điện</text>'
    );
  };

  // ==================== OP-AMP & KHUẾCH ĐẠI ====================
  D.opamp_inv = function (c) {
    return (
      '<polygon points="118,46 118,150 240,98" fill="#0f172a" stroke="' + c + '" stroke-width="3"/>' +
      '<line x1="54" y1="76" x2="118" y2="76" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<line x1="54" y1="120" x2="118" y2="120" stroke="#f87171" stroke-width="2.5"/>' +
      '<line x1="240" y1="98" x2="314" y2="98" stroke="#4ade80" stroke-width="3"/>' +
      '<path d="M88 120 V164 H162 L170 154 L182 172 L194 154 L202 164 H272 V98" fill="none" stroke="#fbbf24" stroke-width="2.2"/>' +
      '<text x="132" y="81" fill="#38bdf8" font-size="15" font-weight="700">+</text>' +
      '<text x="132" y="125" fill="#f87171" font-size="15" font-weight="700">−</text>' +
      '<text x="288" y="84" fill="#4ade80" font-size="12" font-weight="700">Vout</text>'
    );
  };

  D.voltage_follower = function (c) {
    return (
      '<polygon points="122,48 122,146 238,97" fill="#0f172a" stroke="' + c + '" stroke-width="3"/>' +
      '<line x1="54" y1="76" x2="122" y2="76" stroke="#38bdf8" stroke-width="2.8"/>' +
      '<polyline points="238,97 268,97 268,156 96,156 96,118 122,118" fill="none" stroke="#fbbf24" stroke-width="2.6"/>' +
      '<line x1="268" y1="97" x2="314" y2="97" stroke="#4ade80" stroke-width="3"/>' +
      '<text x="134" y="81" fill="#38bdf8" font-size="15" font-weight="700">+</text>' +
      '<text x="134" y="123" fill="#fbbf24" font-size="15" font-weight="700">−</text>' +
      '<text x="200" y="172" text-anchor="middle" fill="#94a3b8" font-size="11">Mạch đệm lặp áp (Av = 1, Zin cực cao, Zout cực thấp)</text>'
    );
  };

  D.comparator = function (c) {
    return (
      '<polygon points="122,48 122,148 228,98" fill="#0f172a" stroke="' + c + '" stroke-width="3"/>' +
      '<path d="M42 76 Q58 52 74 76 T106 76" fill="none" stroke="#38bdf8" stroke-width="2.4"/>' +
      '<line x1="106" y1="76" x2="122" y2="76" stroke="#38bdf8" stroke-width="2.4"/>' +
      '<line x1="48" y1="120" x2="122" y2="120" stroke="#fbbf24" stroke-width="2.4"/>' +
      '<text x="72" y="114" fill="#fbbf24" font-size="10">Vref</text>' +
      '<path d="M228 98 H246 V68 H274 V128 H302 V68 H322" fill="none" stroke="#4ade80" stroke-width="3"/>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">So sánh Vin với ngưỡng Vref xuất ra mức 1 / 0</text>'
    );
  };

  D.slew_rate = function (c) {
    return (
      '<path d="M54 138 H96 V58 H196 V138 H286" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<path d="M54 138 H96 L138 58 H196 L238 138 H286" fill="none" stroke="' + c + '" stroke-width="3.2"/>' +
      '<text x="144" y="106" fill="#fbbf24" font-size="11" font-weight="700">dV/dt (V/µs)</text>' +
      '<text x="180" y="166" text-anchor="middle" fill="#94a3b8" font-size="11">Giới hạn tốc độ dốc lên/xuống của Op-Amp (Slew Rate)</text>'
    );
  };

  D.lna_pa_rf = function (c) {
    return (
      '<polygon points="62,62 78,62 70,82" fill="none" stroke="#cbd5e1" stroke-width="2.2"/>' +
      '<line x1="70" y1="82" x2="70" y2="102" stroke="#cbd5e1" stroke-width="2.5"/>' +
      '<line x1="70" y1="102" x2="128" y2="102" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<polygon points="128,74 128,130 184,102" fill="#0f172a" stroke="#4ade80" stroke-width="2.8"/>' +
      '<text x="150" y="106" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">LNA</text>' +
      '<polygon points="228,74 228,130 284,102" fill="#0f172a" stroke="#fb923c" stroke-width="2.8"/>' +
      '<text x="248" y="106" text-anchor="middle" fill="#fb923c" font-size="11" font-weight="700">PA</text>' +
      '<line x1="284" y1="102" x2="310" y2="102" stroke="#fb923c" stroke-width="3"/>' +
      '<polygon points="302,62 318,62 310,82" fill="none" stroke="#fbbf24" stroke-width="2.5"/>' +
      '<line x1="310" y1="82" x2="310" y2="102" stroke="#fbbf24" stroke-width="2.5"/>' +
      '<text x="180" y="164" text-anchor="middle" fill="#94a3b8" font-size="11">LNA thu sóng cực yếu sát anten • PA đẩy công suất phát</text>'
    );
  };

  // ==================== ĐỊNH LUẬT MẠCH & ĐO MẠCH ====================
  D.ohms_law = function (c) {
    return (
      '<polygon points="114,44 174,146 54,146" fill="#0f172a" stroke="' + c + '" stroke-width="2.8"/>' +
      '<line x1="84" y1="96" x2="144" y2="96" stroke="#64748b" stroke-width="2"/>' +
      '<line x1="114" y1="96" x2="114" y2="146" stroke="#64748b" stroke-width="2"/>' +
      '<text x="114" y="84" text-anchor="middle" fill="#fbbf24" font-size="18" font-weight="800">V</text>' +
      '<text x="94" y="132" text-anchor="middle" fill="#4ade80" font-size="16" font-weight="800">I</text>' +
      '<text x="134" y="132" text-anchor="middle" fill="#38bdf8" font-size="16" font-weight="800">R</text>' +
      '<text x="252" y="82" text-anchor="middle" fill="#fbbf24" font-size="14" font-weight="700">V = I × R</text>' +
      '<text x="252" y="108" text-anchor="middle" fill="#4ade80" font-size="13">I = V / R</text>' +
      '<text x="252" y="134" text-anchor="middle" fill="#38bdf8" font-size="13">R = V / I</text>'
    );
  };

  D.kirchhoff_law = function (c) {
    return (
      '<circle cx="110" cy="98" r="7" fill="#fbbf24"/>' +
      '<line x1="48" y1="68" x2="110" y2="98" stroke="#4ade80" stroke-width="3"/>' +
      '<line x1="48" y1="128" x2="110" y2="98" stroke="#4ade80" stroke-width="3"/>' +
      '<line x1="110" y1="98" x2="174" y2="98" stroke="#38bdf8" stroke-width="3.5"/>' +
      '<text x="110" y="156" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">KCL: ΣI_vào = ΣI_ra</text>' +
      '<rect x="212" y="58" width="96" height="78" rx="6" fill="none" stroke="' + c + '" stroke-width="2.5"/>' +
      '<text x="260" y="102" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">↻ ΣV = 0</text>' +
      '<text x="260" y="156" text-anchor="middle" fill="' + c + '" font-size="11" font-weight="700">KVL: Vòng kín</text>'
    );
  };

  D.voltage_divider = function (c) {
    return (
      '<text x="140" y="38" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">Vin</text>' +
      '<line x1="140" y1="44" x2="140" y2="58" stroke="#cbd5e1" stroke-width="2.5"/>' +
      '<rect x="128" y="58" width="24" height="36" rx="3" fill="#0f172a" stroke="' + c + '" stroke-width="2.5"/>' +
      '<text x="106" y="80" fill="' + c + '" font-size="12" font-weight="700">R1</text>' +
      '<line x1="140" y1="94" x2="140" y2="114" stroke="#cbd5e1" stroke-width="2.5"/>' +
      '<circle cx="140" cy="104" r="4.5" fill="#4ade80"/>' +
      '<line x1="140" y1="104" x2="214" y2="104" stroke="#4ade80" stroke-width="2.8"/>' +
      '<text x="272" y="100" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="700">Vout</text>' +
      '<text x="272" y="118" text-anchor="middle" fill="#cbd5e1" font-size="10">Vin · R2/(R1+R2)</text>' +
      '<rect x="128" y="114" width="24" height="36" rx="3" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<text x="106" y="136" fill="#38bdf8" font-size="12" font-weight="700">R2</text>' +
      '<line x1="140" y1="150" x2="140" y2="166" stroke="#94a3b8" stroke-width="2.5"/>' +
      '<line x1="124" y1="166" x2="156" y2="166" stroke="#94a3b8" stroke-width="2.5"/>'
    );
  };

  D.wheatstone_bridge = function (c) {
    return (
      '<polygon points="180,40 250,98 180,156 110,98" fill="none" stroke="#cbd5e1" stroke-width="2.5"/>' +
      '<circle cx="180" cy="98" r="16" fill="#0f172a" stroke="#fbbf24" stroke-width="2.2"/>' +
      '<text x="180" y="103" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">Vg</text>' +
      '<line x1="110" y1="98" x2="164" y2="98" stroke="#fbbf24" stroke-width="2"/>' +
      '<line x1="196" y1="98" x2="250" y2="98" stroke="#fbbf24" stroke-width="2"/>' +
      '<text x="132" y="64" fill="' + c + '" font-size="11" font-weight="700">R1</text>' +
      '<text x="222" y="64" fill="' + c + '" font-size="11" font-weight="700">R2</text>' +
      '<text x="132" y="140" fill="' + c + '" font-size="11" font-weight="700">R3</text>' +
      '<text x="220" y="140" fill="#4ade80" font-size="11" font-weight="700">Rx (Sensor)</text>'
    );
  };

  D.series_parallel = function (c) {
    return (
      '<rect x="64" y="66" width="38" height="18" rx="3" fill="#0f172a" stroke="' + c + '" stroke-width="2.2"/>' +
      '<rect x="118" y="66" width="38" height="18" rx="3" fill="#0f172a" stroke="' + c + '" stroke-width="2.2"/>' +
      '<line x1="44" y1="75" x2="64" y2="75" stroke="#cbd5e1" stroke-width="2.2"/>' +
      '<line x1="102" y1="75" x2="118" y2="75" stroke="#cbd5e1" stroke-width="2.2"/>' +
      '<line x1="156" y1="75" x2="174" y2="75" stroke="#cbd5e1" stroke-width="2.2"/>' +
      '<text x="110" y="114" text-anchor="middle" fill="' + c + '" font-size="11" font-weight="700">Nối tiếp: R = R1 + R2</text>' +
      '<rect x="236" y="54" width="46" height="18" rx="3" fill="#0f172a" stroke="#4ade80" stroke-width="2.2"/>' +
      '<rect x="236" y="92" width="46" height="18" rx="3" fill="#0f172a" stroke="#4ade80" stroke-width="2.2"/>' +
      '<polyline points="216,82 216,63 236,63 M216,82 216,101 236,101 M282,63 302,63 302,101 282,101" fill="none" stroke="#cbd5e1" stroke-width="2.2"/>' +
      '<text x="260" y="138" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">Song song: Chung áp</text>'
    );
  };

  D.fuse = function (c) {
    return (
      '<line x1="48" y1="96" x2="104" y2="96" stroke="#94a3b8" stroke-width="4"/>' +
      '<rect x="104" y="74" width="24" height="44" rx="3" fill="#cbd5e1"/>' +
      '<rect x="128" y="76" width="104" height="40" fill="#0f172a" fill-opacity="0.45" stroke="#94a3b8" stroke-width="2"/>' +
      '<rect x="232" y="74" width="24" height="44" rx="3" fill="#cbd5e1"/>' +
      '<path d="M128 96 Q154 82 180 96 T232 96" fill="none" stroke="#fbbf24" stroke-width="2.6"/>' +
      '<line x1="256" y1="96" x2="312" y2="96" stroke="#94a3b8" stroke-width="4"/>' +
      '<text x="180" y="156" text-anchor="middle" fill="#fbbf24" font-size="11">Ống cầu chì thủy tinh tự đứt dây khi quá dòng</text>'
    );
  };

  D.short_open_circuit = function (c) {
    return (
      '<rect x="46" y="58" width="112" height="78" rx="8" fill="none" stroke="#cbd5e1" stroke-width="2.2"/>' +
      '<line x1="102" y1="58" x2="102" y2="136" stroke="#ef4444" stroke-width="4"/>' +
      '<text x="102" y="102" text-anchor="middle" fill="#fbbf24" font-size="16">⚡</text>' +
      '<text x="102" y="158" text-anchor="middle" fill="#f87171" font-size="11" font-weight="700">Ngắn mạch (Chạm chập)</text>' +
      '<polyline points="204,136 204,58 246,58 M274,58 312,58 312,136 204,136" fill="none" stroke="#cbd5e1" stroke-width="2.2"/>' +
      '<circle cx="246" cy="58" r="4" fill="#38bdf8"/><circle cx="274" cy="46" r="4" fill="#38bdf8"/>' +
      '<line x1="246" y1="58" x2="270" y2="44" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<text x="258" y="158" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">Hở mạch (I = 0)</text>'
    );
  };

  D.ammeter_voltmeter = function (c) {
    return (
      '<rect x="68" y="54" width="184" height="92" fill="none" stroke="#cbd5e1" stroke-width="2.4"/>' +
      '<circle cx="152" cy="54" r="16" fill="#0f172a" stroke="#4ade80" stroke-width="2.5"/>' +
      '<text x="152" y="59" text-anchor="middle" fill="#4ade80" font-size="13" font-weight="800">A</text>' +
      '<rect x="242" y="80" width="20" height="40" rx="3" fill="#0f172a" stroke="' + c + '" stroke-width="2.2"/>' +
      '<polyline points="252,66 304,66 304,134 252,134" fill="none" stroke="#fbbf24" stroke-width="2"/>' +
      '<circle cx="304" cy="100" r="16" fill="#0f172a" stroke="#fbbf24" stroke-width="2.5"/>' +
      '<text x="304" y="105" text-anchor="middle" fill="#fbbf24" font-size="13" font-weight="800">V</text>' +
      '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Ampe kế (A) mắc nối tiếp • Vôn kế (V) mắc song song</text>'
    );
  };

  D.grounding_earth = function (c) {
    return (
      '<line x1="110" y1="54" x2="110" y2="108" stroke="' + c + '" stroke-width="3.5"/>' +
      '<line x1="78" y1="108" x2="142" y2="108" stroke="' + c + '" stroke-width="3.5"/>' +
      '<line x1="90" y1="122" x2="130" y2="122" stroke="' + c + '" stroke-width="3.5"/>' +
      '<line x1="102" y1="136" x2="118" y2="136" stroke="' + c + '" stroke-width="3.5"/>' +
      '<line x1="250" y1="54" x2="250" y2="108" stroke="#4ade80" stroke-width="3.5"/>' +
      '<polygon points="224,108 276,108 250,136" fill="none" stroke="#4ade80" stroke-width="3"/>' +
      '<text x="110" y="164" text-anchor="middle" fill="' + c + '" font-size="11" font-weight="700">Tiếp địa Earth</text>' +
      '<text x="250" y="164" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">Mass mạch 0V (GND)</text>'
    );
  };

  D.thevenin_norton = function (c) {
    return (
      '<rect x="44" y="60" width="96" height="76" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="2.2"/>' +
      '<text x="92" y="96" text-anchor="middle" fill="#cbd5e1" font-size="11" font-weight="700">Mạng mạch</text>' +
      '<text x="92" y="114" text-anchor="middle" fill="#94a3b8" font-size="10">phức tạp</text>' +
      '<text x="166" y="104" text-anchor="middle" fill="#fbbf24" font-size="22" font-weight="800">≡</text>' +
      '<rect x="196" y="56" width="122" height="84" rx="8" fill="#0f172a" stroke="' + c + '" stroke-width="2.5"/>' +
      '<circle cx="224" cy="108" r="14" fill="none" stroke="#fbbf24" stroke-width="2.2"/>' +
      '<text x="224" y="112" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">Vth</text>' +
      '<rect x="248" y="66" width="42" height="16" rx="3" fill="none" stroke="#4ade80" stroke-width="2.2"/>' +
      '<text x="269" y="78" text-anchor="middle" fill="#4ade80" font-size="10" font-weight="700">Rth</text>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Rút gọn mạng tuyến tính về 1 nguồn Vth nối tiếp Rth</text>'
    );
  };

  // ==================== ĐIỆN TỬ CÔNG SUẤT ====================
  D.buck_conv = function (c) {
    return (
      '<text x="44" y="64" fill="#fbbf24" font-size="11" font-weight="700">Vin 12V</text>' +
      '<line x1="48" y1="74" x2="96" y2="74" stroke="#fbbf24" stroke-width="2.8"/>' +
      '<line x1="96" y1="74" x2="128" y2="58" stroke="#38bdf8" stroke-width="3"/>' +
      '<text x="112" y="50" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="700">SW</text>' +
      '<path d="M132 74 H168 C168 52, 188 52, 188 74 C188 52, 208 52, 208 74 C208 52, 228 52, 228 74 H310" fill="none" stroke="' + c + '" stroke-width="3"/>' +
      '<polygon points="136,126 160,126 148,102" fill="none" stroke="#cbd5e1" stroke-width="2.2"/>' +
      '<line x1="148" y1="74" x2="148" y2="146" stroke="#94a3b8" stroke-width="2"/>' +
      '<line x1="264" y1="74" x2="264" y2="104" stroke="#4ade80" stroke-width="2.5"/>' +
      '<line x1="250" y1="104" x2="278" y2="104" stroke="#4ade80" stroke-width="3.2"/>' +
      '<line x1="250" y1="114" x2="278" y2="114" stroke="#4ade80" stroke-width="3.2"/>' +
      '<line x1="264" y1="114" x2="264" y2="146" stroke="#94a3b8" stroke-width="2.5"/>' +
      '<line x1="48" y1="146" x2="310" y2="146" stroke="#64748b" stroke-width="2.5"/>' +
      '<text x="304" y="64" text-anchor="end" fill="#4ade80" font-size="11" font-weight="700">Vout 3.3V</text>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Nguồn xung hạ áp Buck: Vout = D · Vin</text>'
    );
  };

  D.boost_conv = function (c) {
    return (
      '<text x="44" y="64" fill="#38bdf8" font-size="11" font-weight="700">Vin 3.7V</text>' +
      '<path d="M48 76 H84 C84 54, 104 54, 104 76 C104 54, 124 54, 124 76 C124 54, 144 54, 144 76 H184" fill="none" stroke="' + c + '" stroke-width="3"/>' +
      '<line x1="166" y1="76" x2="166" y2="146" stroke="#fbbf24" stroke-width="2.8" stroke-dasharray="5 3"/>' +
      '<text x="144" y="124" fill="#fbbf24" font-size="10" font-weight="700">MOSFET</text>' +
      '<polygon points="184,62 184,90 212,76" fill="#4ade80" fill-opacity="0.3" stroke="#4ade80" stroke-width="2.4"/>' +
      '<line x1="214" y1="62" x2="214" y2="90" stroke="#f8fafc" stroke-width="3"/>' +
      '<line x1="214" y1="76" x2="312" y2="76" stroke="#4ade80" stroke-width="2.8"/>' +
      '<line x1="48" y1="146" x2="312" y2="146" stroke="#64748b" stroke-width="2.5"/>' +
      '<text x="308" y="64" text-anchor="end" fill="#4ade80" font-size="11" font-weight="700">Vout 5V / 12V ↑</text>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Nguồn xung tăng áp Boost: Vout = Vin / (1 − D)</text>'
    );
  };

  D.inverter_dc_ac = function (c) {
    return (
      '<rect x="44" y="68" width="76" height="60" rx="8" fill="#0f172a" stroke="#fbbf24" stroke-width="2.4"/>' +
      '<line x1="58" y1="92" x2="106" y2="92" stroke="#fbbf24" stroke-width="3"/>' +
      '<text x="82" y="114" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">DC Pin</text>' +
      '<line x1="120" y1="98" x2="148" y2="98" stroke="#cbd5e1" stroke-width="2.5"/>' +
      '<rect x="148" y="58" width="74" height="80" rx="10" fill="#1e293b" stroke="' + c + '" stroke-width="2.6"/>' +
      '<text x="185" y="96" text-anchor="middle" fill="' + c + '" font-size="11" font-weight="700">IGBT</text>' +
      '<text x="185" y="114" text-anchor="middle" fill="#cbd5e1" font-size="10">DC → AC</text>' +
      '<line x1="222" y1="98" x2="246" y2="98" stroke="#cbd5e1" stroke-width="2.5"/>' +
      '<path d="M248 98 C260 58, 276 58, 288 98 C300 138, 314 138, 324 98" fill="none" stroke="#4ade80" stroke-width="3.2"/>' +
      '<text x="286" y="152" text-anchor="middle" fill="#4ade80" font-size="10" font-weight="700">AC 220V / 50Hz</text>'
    );
  };

  D.h_bridge = function (c) {
    return (
      '<line x1="112" y1="42" x2="248" y2="42" stroke="#fbbf24" stroke-width="3"/>' +
      '<line x1="112" y1="152" x2="248" y2="152" stroke="#64748b" stroke-width="3"/>' +
      '<line x1="112" y1="42" x2="112" y2="152" stroke="#cbd5e1" stroke-width="2.5"/>' +
      '<line x1="248" y1="42" x2="248" y2="152" stroke="#cbd5e1" stroke-width="2.5"/>' +
      '<line x1="112" y1="97" x2="248" y2="97" stroke="' + c + '" stroke-width="3"/>' +
      '<circle cx="180" cy="97" r="20" fill="#0f172a" stroke="#4ade80" stroke-width="2.8"/>' +
      '<text x="180" y="102" text-anchor="middle" fill="#4ade80" font-size="13" font-weight="800">M</text>' +
      '<rect x="98" y="56" width="28" height="20" rx="4" fill="#065f46" stroke="#4ade80"/>' +
      '<rect x="234" y="118" width="28" height="20" rx="4" fill="#065f46" stroke="#4ade80"/>' +
      '<rect x="234" y="56" width="28" height="20" rx="4" fill="#1e293b" stroke="#64748b"/>' +
      '<rect x="98" y="118" width="28" height="20" rx="4" fill="#1e293b" stroke="#64748b"/>' +
      '<text x="180" y="172" text-anchor="middle" fill="#94a3b8" font-size="11">Cầu H bật chéo cặp khóa để đảo chiều động cơ DC</text>'
    );
  };

  D.heatsink = function (c) {
    var fins = "";
    for (var i = 0; i < 8; i++) {
      var x = 104 + i * 20;
      fins += '<rect x="' + x + '" y="46" width="10" height="52" rx="2" fill="#64748b" stroke="#cbd5e1" stroke-width="1"/>';
    }
    return (
      fins +
      '<rect x="96" y="98" width="168" height="16" rx="3" fill="#94a3b8"/>' +
      '<rect x="136" y="114" width="88" height="26" rx="4" fill="#0f172a" stroke="' + c + '" stroke-width="2.2"/>' +
      '<text x="180" y="131" text-anchor="middle" fill="' + c + '" font-size="11" font-weight="700">Chip / MOSFET</text>' +
      '<text x="180" y="164" text-anchor="middle" fill="#fb923c" font-size="11">Cánh nhôm tản nhiệt phóng thích nhiệt năng ra không khí</text>'
    );
  };

  D.pfc_power_triangle = function (c) {
    return (
      '<polygon points="84,142 256,142 256,54" fill="' + c + '" fill-opacity="0.16" stroke="' + c + '" stroke-width="2.8"/>' +
      '<text x="170" y="160" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="700">Công suất thực P (Watt)</text>' +
      '<text x="292" y="104" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">Q (VAR)</text>' +
      '<text x="156" y="88" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">Biểu kiến S (VA)</text>' +
      '<text x="122" y="136" fill="#f8fafc" font-size="11">φ (cosφ = P/S)</text>'
    );
  };

  // ==================== BỘ LỌC TẦN SỐ & DAO ĐỘNG ====================
  D.filter_lpf = function (c) {
    return (
      '<line x1="52" y1="150" x2="316" y2="150" stroke="#64748b" stroke-width="2"/>' +
      '<line x1="52" y1="40" x2="52" y2="150" stroke="#64748b" stroke-width="2"/>' +
      '<path d="M52 62 H168 Q200 62 222 102 L274 148 H312" fill="none" stroke="' + c + '" stroke-width="3.5"/>' +
      '<circle cx="198" cy="84" r="4.5" fill="#fbbf24"/>' +
      '<text x="112" y="54" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">Cho tần thấp qua</text>' +
      '<text x="272" y="128" text-anchor="middle" fill="#f87171" font-size="11">Chặn tần cao</text>' +
      '<text x="198" y="168" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">Lọc thông thấp (LPF) • fc</text>'
    );
  };

  D.filter_hpf = function (c) {
    return (
      '<line x1="52" y1="150" x2="316" y2="150" stroke="#64748b" stroke-width="2"/>' +
      '<line x1="52" y1="40" x2="52" y2="150" stroke="#64748b" stroke-width="2"/>' +
      '<path d="M56 148 H96 L148 100 Q170 62 204 62 H312" fill="none" stroke="' + c + '" stroke-width="3.5"/>' +
      '<circle cx="170" cy="84" r="4.5" fill="#fbbf24"/>' +
      '<text x="96" y="128" text-anchor="middle" fill="#f87171" font-size="11">Chặn DC/tần thấp</text>' +
      '<text x="258" y="54" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">Cho tần cao qua</text>' +
      '<text x="180" y="168" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">Lọc thông cao (HPF) • fc</text>'
    );
  };

  D.filter_bpf = function (c) {
    return (
      '<line x1="52" y1="150" x2="316" y2="150" stroke="#64748b" stroke-width="2"/>' +
      '<line x1="52" y1="40" x2="52" y2="150" stroke="#64748b" stroke-width="2"/>' +
      '<path d="M56 148 H102 L138 64 H222 L258 148 H310" fill="none" stroke="' + c + '" stroke-width="3.5"/>' +
      '<line x1="138" y1="64" x2="138" y2="150" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="3 3"/>' +
      '<line x1="222" y1="64" x2="222" y2="150" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="3 3"/>' +
      '<text x="180" y="54" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">Dải thông [fL .. fH]</text>' +
      '<text x="180" y="168" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">Lọc thông dải (Band-Pass Filter)</text>'
    );
  };

  D.filter_notch = function (c) {
    return (
      '<line x1="52" y1="150" x2="316" y2="150" stroke="#64748b" stroke-width="2"/>' +
      '<line x1="52" y1="40" x2="52" y2="150" stroke="#64748b" stroke-width="2"/>' +
      '<path d="M54 64 H152 L180 146 L208 64 H312" fill="none" stroke="' + c + '" stroke-width="3.5"/>' +
      '<circle cx="180" cy="146" r="5" fill="#ef4444"/>' +
      '<text x="180" y="168" text-anchor="middle" fill="#f87171" font-size="11" font-weight="700">Lọc chắn dải (Notch) khoét bỏ đúng tần số nhiễu f0</text>'
    );
  };

  D.resonance_q = function (c) {
    return (
      '<line x1="52" y1="150" x2="316" y2="150" stroke="#64748b" stroke-width="2"/>' +
      '<path d="M58 146 Q140 140 166 96 Q180 34 194 96 Q220 140 306 146" fill="none" stroke="#fbbf24" stroke-width="3.4"/>' +
      '<path d="M58 146 Q130 112 180 96 Q230 112 306 146" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<text x="180" y="42" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">Đỉnh cộng hưởng f0 (Q cao)</text>' +
      '<text x="268" y="114" fill="#94a3b8" font-size="10">Q thấp</text>' +
      '<text x="180" y="168" text-anchor="middle" fill="#cbd5e1" font-size="11">f0 = 1 / (2π√LC) khi XL = Xc</text>'
    );
  };

  D.reactance_xl_xc = function (c) {
    return (
      '<line x1="54" y1="148" x2="312" y2="148" stroke="#64748b" stroke-width="2"/>' +
      '<line x1="54" y1="40" x2="54" y2="148" stroke="#64748b" stroke-width="2"/>' +
      '<line x1="62" y1="142" x2="296" y2="48" stroke="#38bdf8" stroke-width="3"/>' +
      '<path d="M70 46 Q96 124 298 142" fill="none" stroke="#fb923c" stroke-width="3"/>' +
      '<circle cx="152" cy="106" r="5" fill="#fbbf24"/>' +
      '<text x="274" y="46" fill="#38bdf8" font-size="11" font-weight="700">XL = 2πfL ↑</text>' +
      '<text x="274" y="134" fill="#fb923c" font-size="11" font-weight="700">Xc = 1/(2πfC) ↓</text>' +
      '<text x="152" y="166" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">Giao điểm cộng hưởng f0</text>'
    );
  };

  D.bode_plot = function (c) {
    return (
      '<line x1="54" y1="92" x2="310" y2="92" stroke="#475569" stroke-width="1.5"/>' +
      '<line x1="54" y1="154" x2="310" y2="154" stroke="#475569" stroke-width="1.5"/>' +
      '<polyline points="56,52 174,52 288,88" fill="none" stroke="#4ade80" stroke-width="2.8"/>' +
      '<path d="M56 112 H134 Q174 114 214 146 H296" fill="none" stroke="#fbbf24" stroke-width="2.6"/>' +
      '<text x="274" y="66" fill="#4ade80" font-size="10" font-weight="700">-20 dB/dec</text>' +
      '<text x="274" y="140" fill="#fbbf24" font-size="10" font-weight="700">Pha -90°</text>' +
      '<text x="180" y="172" text-anchor="middle" fill="#94a3b8" font-size="11">Giản đồ Bode: Biên độ (dB) &amp; Pha (°) theo log(f)</text>'
    );
  };

  D.pll_loop = function (c) {
    return (
      '<rect x="58" y="54" width="56" height="34" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>' +
      '<text x="86" y="75" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="700">Dò pha</text>' +
      '<rect x="148" y="54" width="56" height="34" rx="6" fill="#0f172a" stroke="#4ade80" stroke-width="2"/>' +
      '<text x="176" y="75" text-anchor="middle" fill="#4ade80" font-size="10" font-weight="700">LPF</text>' +
      '<rect x="238" y="54" width="62" height="34" rx="6" fill="#0f172a" stroke="#fbbf24" stroke-width="2.2"/>' +
      '<text x="269" y="75" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">VCO</text>' +
      '<rect x="148" y="116" width="62" height="30" rx="6" fill="#1e293b" stroke="' + c + '" stroke-width="2"/>' +
      '<text x="179" y="135" text-anchor="middle" fill="' + c + '" font-size="11" font-weight="700">Chia /N</text>' +
      '<line x1="114" y1="71" x2="148" y2="71" stroke="#cbd5e1" stroke-width="2"/>' +
      '<line x1="204" y1="71" x2="238" y2="71" stroke="#cbd5e1" stroke-width="2"/>' +
      '<polyline points="282,88 282,131 210,131 M148,131 86,131 86,88" fill="none" stroke="#cbd5e1" stroke-width="2"/>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Vòng khóa pha PLL nhân tần: fout = N · fref</text>'
    );
  };

  D.rf_mixer = function (c) {
    return (
      '<circle cx="180" cy="92" r="28" fill="#0f172a" stroke="' + c + '" stroke-width="2.8"/>' +
      '<line x1="162" y1="74" x2="198" y2="110" stroke="#fbbf24" stroke-width="2.5"/>' +
      '<line x1="198" y1="74" x2="162" y2="110" stroke="#fbbf24" stroke-width="2.5"/>' +
      '<line x1="66" y1="92" x2="152" y2="92" stroke="#38bdf8" stroke-width="2.8"/>' +
      '<line x1="180" y1="152" x2="180" y2="120" stroke="#a78bfa" stroke-width="2.8"/>' +
      '<line x1="208" y1="92" x2="300" y2="92" stroke="#4ade80" stroke-width="2.8"/>' +
      '<text x="98" y="82" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">f_RF</text>' +
      '<text x="218" y="148" fill="#a78bfa" font-size="11" font-weight="700">Dao động LO</text>' +
      '<text x="262" y="82" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">f_IF = |fRF ± fLO|</text>'
    );
  };
})(window.TELELEX_DRAWINGS);
