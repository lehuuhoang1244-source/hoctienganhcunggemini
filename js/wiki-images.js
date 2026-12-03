/**
 * TeleLex - Tích hợp Ảnh Chụp Thực Tế & Sơ Đồ Chuẩn Wikipedia / Wikimedia (0 Token, Có Kiểm Duyệt Chuyên Ngành)
 * Đảm bảo mỗi linh kiện, thiết bị, anten, cáp quang, vi mạch hiển thị thêm ảnh thật ngoài đời không trùng lặp!
 */
(function () {
  var CACHE_KEY = "telelex_wiki_img_cache_v1";
  var memCache = null;

  // Ánh xạ chính xác các tiêu đề ghép hoặc dễ trùng tên sang đúng trang Wikipedia Kỹ thuật Điện tử - Viễn thông
  var WIKI_TITLE_MAP = {
    "fuse": "Fuse_(electrical)",
    "relay": "Relay",
    "channel": "Communication_channel",
    "symbol": "Symbol_rate",
    "payload": "Payload_(computing)",
    "prototype": "Printed_circuit_board",
    "grounding": "Ground_(electricity)",
    "period": "Frequency",
    "counter": "Counter_(digital)",
    "register": "Processor_register",
    "latch": "Flip-flop_(electronics)",
    "flip-flop": "Flip-flop_(electronics)",
    "interrupt": "Interrupt",
    "polling": "Polling_(computer_science)",
    "modem": "Modem",
    "router": "Router_(computing)",
    "network switch": "Network_switch",
    "firewall": "Firewall_(computing)",
    "attenuator": "Attenuator_(electronics)",
    "transponder": "Transponder_(satellite_communications)",
    "telemetry": "Telemetry",
    "calibration": "Calibration",
    "footprint": "Footprint_(electronics)",
    "breadboard": "Breadboard",
    "datasheet": "Datasheet",
    "pinout": "Pinout",
    "varistor": "Varistor",
    "thermistor": "Thermistor",
    "photoresistor": "Photoresistor",
    "potentiometer": "Potentiometer",
    "trimmer potentiometer": "Trimmer_(electronics)",
    "shunt resistor": "Shunt_(electrical)",
    "pull-up / pull-down resistor": "Pull-up_resistor",
    "decoupling / bypass capacitor": "Decoupling_capacitor",
    "equivalent series resistance": "Equivalent_series_resistance",
    "rc / rl time constant": "RC_time_constant",
    "toroidal core & choke coil": "Toroidal_inductors_and_transformers",
    "solenoid & reed switch": "Reed_switch",
    "light-emitting diode": "Light-emitting_diode",
    "optocoupler": "Opto-isolator",
    "thyristor": "Thyristor",
    "igbt": "Insulated-gate_bipolar_transistor",
    "bipolar junction transistor": "Bipolar_junction_transistor",
    "collector, base & emitter": "Bipolar_junction_transistor",
    "drain, gate & source": "MOSFET",
    "on-resistance": "MOSFET",
    "cmos technology": "CMOS",
    "open-drain vs. push-pull output": "Open_collector",
    "operational amplifier": "Operational_amplifier",
    "instrumentation amplifier": "Instrumentation_amplifier",
    "transimpedance amplifier": "Transimpedance_amplifier",
    "voltage follower / buffer": "Buffer_amplifier",
    "low-noise amplifier & power amplifier": "Low-noise_amplifier",
    "crystal oscillator": "Crystal_oscillator",
    "phase-locked loop": "Phase-locked_loop",
    "voltage-controlled oscillator": "Voltage-controlled_oscillator",
    "rf mixer & local oscillator": "Frequency_mixer",
    "superheterodyne vs. zero-if receiver": "Superheterodyne_receiver",
    "switched-mode power supply": "Switched-mode_power_supply",
    "low-dropout regulator": "Low-dropout_regulator",
    "linear voltage regulator": "78xx",
    "buck converter": "Buck_converter",
    "boost converter": "Boost_converter",
    "buck-boost converter": "Buck–boost_converter",
    "flyback converter": "Flyback_converter",
    "h-bridge circuit": "H-bridge",
    "uninterruptible power supply": "Uninterruptible_power_supply",
    "battery management system & mppt": "Battery_management_system",
    "three-phase ac power": "Three-phase_electric_power",
    "555 timer ic": "555_timer_IC",
    "and, or & not gates": "Logic_gate",
    "nand, nor & xor gates": "XOR_gate",
    "binary-coded decimal & 7-segment display": "Seven-segment_display",
    "truth table & karnaugh map": "Karnaugh_map",
    "look-up table": "Lookup_table",
    "tri-state buffer": "Three-state_logic",
    "field-programmable gate array": "Field-programmable_gate_array",
    "application-specific integrated circuit": "Application-specific_integrated_circuit",
    "system on a chip": "System_on_a_chip",
    "wafer, photolithography & tape-out": "Wafer_(electronics)",
    "microcontroller unit": "Microcontroller",
    "microprocessor unit": "Microprocessor",
    "jtag / swd": "JTAG",
    "spi": "Serial_Peripheral_Interface",
    "i2c": "I²C",
    "can bus": "CAN_bus",
    "rs-485 & modbus": "RS-485",
    "usb type-c & power delivery": "USB-C",
    "i2s digital audio bus": "I²S",
    "stepper, servo & bldc motors": "Stepper_motor",
    "subscriber & sim / esim": "SIM_card",
    "analog-to-digital converter": "Analog-to-digital_converter",
    "digital-to-analog converter": "Digital-to-analog_converter",
    "fast fourier transform": "Fast_Fourier_transform",
    "spectrogram & waterfall plot": "Spectrogram",
    "software-defined radio": "Software-defined_radio",
    "phase-shift keying": "Phase-shift_keying",
    "quadrature amplitude modulation": "Quadrature_amplitude_modulation",
    "ofdm": "Orthogonal_frequency-division_multiplexing",
    "eye diagram": "Eye_pattern",
    "dipole & monopole antenna": "Dipole_antenna",
    "yagi-uda & patch antenna": "Yagi–Uda_antenna",
    "parabolic reflector antenna": "Parabolic_antenna",
    "horn, helical & log-periodic antennas": "Horn_antenna",
    "omnidirectional antenna": "Omnidirectional_antenna",
    "mimo & massive mimo": "MIMO",
    "coaxial cable & waveguide": "Coaxial_cable",
    "smith chart & s-parameters": "Smith_chart",
    "line of sight & fresnel zone": "Fresnel_zone",
    "low-noise block downconverter": "Low-noise_block_downconverter",
    "optical fiber": "Optical_fiber",
    "single-mode & multi-mode fiber": "Single-mode_optical_fiber",
    "core, cladding & total internal reflection": "Total_internal_reflection",
    "optical transceiver module": "Small_Form-factor_Pluggable",
    "wavelength-division multiplexing": "Wavelength-division_multiplexing",
    "erbium-doped fiber amplifier": "Erbium-doped_fiber_amplifier",
    "passive optical network & ftth": "Passive_optical_network",
    "fusion splicing & otdr": "Fusion_splicing",
    "optical patch cord & connector": "Optical_fiber_connector",
    "cellular network & base station": "Base_transceiver_station",
    "4g lte & 5g new radio": "5G_NR",
    "osi 7-layer model & tcp/ip": "OSI_model",
    "19-inch server rack & patch panel": "19-inch_rack",
    "ethernet & power over ethernet": "Power_over_Ethernet",
    "twisted-pair & shielded cable": "Twisted_pair",
    "lpwan: lorawan & nb-iot": "LoRa",
    "short-range wireless: wi-fi, ble, zigbee, rfid & nfc": "RFID",
    "satellite communications: leo, meo, geo & transponder": "Communications_satellite",
    "radar, doppler radar & lidar": "Radar",
    "fmcw radar & radar cross section": "Continuous-wave_radar",
    "gnss / gps positioning": "Satellite_navigation",
    "digital multimeter": "Multimeter",
    "oscilloscope": "Oscilloscope",
    "10x oscilloscope probe": "Test_probe",
    "spectrum analyzer": "Spectrum_analyzer",
    "function generator": "Function_generator",
    "logic analyzer": "Logic_analyzer",
    "vector network analyzer & logic analyzer": "Network_analyzer_(electrical)",
    "lcr meter": "LCR_meter",
    "bench power supply & electronic load": "Power_supply_unit_(computer)",
    "printed circuit board & schematic": "Printed_circuit_board",
    "trace, pad, via & ground plane": "Via_(electronics)",
    "solder mask, silkscreen, gerber & bom": "Solder_mask",
    "smd / smt vs. through-hole technology": "Surface-mount_technology",
    "bga, qfn, aoi & anechoic chamber": "Ball_grid_array",
    "soldering & flux": "Soldering",
    "reflow soldering & solder paste": "Reflow_soldering",
    "hot-air rework station & desoldering": "Rework_(electronics)",
    "dip switch, jumper & header": "DIP_switch",
    "terminal block & connector": "Screw_terminal",
    "emc, emi, esd & shielding": "Electromagnetic_shielding"
  };

  var DOMAIN_GUARD = /circuit|electr|volt|current|resist|capacit|induct|semiconductor|diode|transistor|signal|frequenc|wave|radio|antenna|optical|fiber|fibre|laser|network|telecom|wireless|digital|logic|chip|micro|processor|memory|data|modulat|filter|amplif|oscillat|power|convert|rectif|invert|sensor|meter|measur|solder|board|cable|connect|satellite|radar|protocol|packet|switch|router|channel|code|bit|binary|phase|impedan|magnet|thermal|motor|computing|physics|engineering/i;

  function getCache() {
    if (memCache) return memCache;
    try {
      memCache = JSON.parse(localStorage.getItem(CACHE_KEY) || "{}");
    } catch (e) {
      memCache = {};
    }
    return memCache;
  }

  function saveCache() {
    try {
      var keys = Object.keys(memCache);
      if (keys.length > 600) {
        var trimmed = {};
        keys.slice(-450).forEach(function (k) { trimmed[k] = memCache[k]; });
        memCache = trimmed;
      }
      localStorage.setItem(CACHE_KEY, JSON.stringify(memCache));
    } catch (e) {}
  }

  function deriveWikiCandidates(term) {
    var low = String(term.en || "").trim().toLowerCase();
    var list = [];
    if (WIKI_TITLE_MAP[low]) list.push(WIKI_TITLE_MAP[low]);

    // Tách phần từ chính đầu tiên trước &, /, vs., :
    var cleaned = String(term.en || "").replace(/\([^)]*\)/g, "").trim();
    var firstPart = cleaned.split(/\s*(?:&|\/|,|\bvs\.?\b|:)\s*/i)[0].trim();
    if (firstPart && firstPart.length >= 3) {
      list.push(firstPart.replace(/\s+/g, "_"));
    }
    if (cleaned && cleaned !== firstPart) {
      list.push(cleaned.replace(/\s+/g, "_"));
    }
    return list;
  }

  async function fetchTermRealImage(term) {
    if (!term || term.pos === "v") return null;
    var cache = getCache();
    var key = term.en.toLowerCase();
    if (key in cache) return cache[key];

    var candidates = deriveWikiCandidates(term);
    for (var i = 0; i < candidates.length; i++) {
      var title = candidates[i];
      try {
        var res = await fetch(
          "https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(title),
          { headers: { Accept: "application/json" } }
        );
        if (!res.ok) continue;
        var data = await res.json();
        if (data.type !== "standard" || !data.thumbnail || !data.thumbnail.source) continue;
        var descText = (data.title || "") + " " + (data.description || "") + " " + (data.extract || "");
        if (!DOMAIN_GUARD.test(descText)) continue;

        var result = {
          imgUrl: data.thumbnail.source,
          fullUrl: (data.originalimage && data.originalimage.source) || data.thumbnail.source,
          wikiTitle: data.title || title.replace(/_/g, " "),
          wikiPage: (data.content_urls && data.content_urls.desktop && data.content_urls.desktop.page) || ""
        };
        cache[key] = result;
        saveCache();
        return result;
      } catch (e) {
        // Offline hoặc bị chặn mạng -> tự động lùi êm về sơ đồ SVG
        return null;
      }
    }

    cache[key] = null;
    saveCache();
    return null;
  }

  window.TeleLexWikiImages = {
    fetchTermRealImage: fetchTermRealImage
  };
})();
