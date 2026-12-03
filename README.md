# ⚡ TeleLex ĐTVT — Từ Điển Hình Ảnh & Dịch Thuật Tiếng Anh Điện Tử - Viễn Thông

Ứng dụng web tra cứu, học tập và dịch thuật chuyên sâu toàn bộ hệ thống thuật ngữ Tiếng Anh chuyên ngành **Điện tử - Viễn thông (Electronics & Telecommunications Engineering)**.

Khi người học chọn **bất kỳ một thuật ngữ nào**, ứng dụng lập tức hiển thị:
1. 🖼️ **Hệ thống Minh họa Kép (Dual Visual Stage)**:
   - **Sơ đồ kỹ thuật SVG chuyên biệt theo đúng từng thuật ngữ** (hơn **115+ bản vẽ kỹ thuật riêng biệt**: biến trở, nhiệt trở, đi-ốt Zener/Schottky/LED/Photodiode/SCR/Triac/Opto, BJT/MOSFET/IGBT/CMOS, lọc LPF/HPF/BPF/Notch/Bode, từng cổng logic/MUX/ALU/LUT/FSM/FIFO, từng chuẩn UART/SPI/I2C/CAN/USB-C, AM/FM/QPSK/QAM/Eye Diagram, từng loại Anten/Cáp quang SMF-MMF/GPON/SFP/OTDR, Đồng hồ vạn năng/Nguồn lab/Radar/Tủ Rack 42U/BGA/Lò hàn Reflow...).
   - **📷 Ảnh chụp linh kiện / thiết bị thực tế từ Wikipedia Commons** (tự động tải song song và lọc kiểm duyệt đúng chuyên ngành kỹ thuật, có chế độ click phóng to Lightbox, không tốn 1 token AI nào).
2. 💡 **Giải thích ý nghĩa ngắn gọn, dễ hiểu** (cô đọng ~18–35 từ, không dài dòng học thuật, tối ưu khả năng ghi nhớ & tiết kiệm tối đa token AI).
3. 🔊 **Phiên âm quốc tế IPA & Phát âm chuẩn Anh - Mỹ** (nghe tốc độ thường & chậm `0.72x`) kèm ví dụ câu kỹ thuật song ngữ.

---

## 🌟 Tính Năng Nổi Bật

- **Kho từ vựng 525+ thẻ thuật ngữ chuyên sâu (~1.800+ từ khóa & từ viết tắt)** chia làm **10 phân ngành cốt lõi**, hoạt động **100% Offline (0 tốn token)**:
  1. **Linh kiện & Bán dẫn**: Resistor, Capacitor, Inductor, Diode, Zener, BJT, MOSFET, IGBT, Op-Amp, Crystal...
  2. **Mạch Tương tự & Điện tử Công suất**: Ohm/Kirchhoff, Impedance, Filter, Rectifier, Inverter, Buck/Boost, SMPS, PLL, VCO...
  3. **Điện tử Số, Vi mạch & FPGA**: Logic Gates, Flip-Flop, MUX, ALU, FSM, FPGA, ASIC, Verilog/VHDL, Synthesis, LUT, Timing Closure...
  4. **Vi điều khiển & Hệ thống Nhúng**: MCU, Firmware, Bootloader, RTOS, Interrupt, DMA, PWM, UART, SPI, I2C, CAN Bus, JTAG...
  5. **Tín hiệu, Hệ thống & Xử lý Tín hiệu Số (DSP)**: Bandwidth, Sampling, Nyquist, Aliasing, Quantization, ADC/DAC, FFT, FIR/IIR, SNR, Kalman...
  6. **Điều chế, Mã hóa & Lý thuyết Thông tin**: AM/FM, BPSK, QPSK, QAM, OFDM/OFDMA, PCM, Shannon, BER, FEC, CRC, LDPC, Viterbi...
  7. **Vô tuyến, Siêu cao tần & Anten (RF & Microwave)**: RF, mmWave, Dipole, Yagi, Patch, Massive MIMO, Beamforming, Smith Chart, VSWR, LNA/PA...
  8. **Thông tin Quang & Cáp quang**: SMF/MMF, Total Internal Reflection, Laser/APD, SFP, EDFA, WDM/DWDM, ROADM, OTDR, GPON/FTTH...
  9. **Mạng Viễn thông, Di động 5G/6G, IoT & Vệ tinh**: BTS/gNodeB, 5G SA/NSA, Open RAN, Network Slicing, OSI/TCP-IP, MPLS/BGP, LoRaWAN, NB-IoT, LEO/GEO, Radar FMCW...
  10. **Đo lường, Thiết kế Mạch in PCB & Sản xuất**: Oscilloscope, Multimeter, Spectrum Analyzer, VNA, Trace/Pad/Via, Differential Pair, Gerber/BOM, SMT Reflow, EMC/EMI/ESD...
- **🌐 Dịch Thuật Song Ngữ (EN ↔ VI) & Quét Đoạn Văn Kỹ Thuật (0 Token)**:
  - Dán đoạn văn tiếng Anh từ Datasheet, bài báo IEEE, tài liệu MATLAB/Quartus hoặc câu tiếng Việt chuyên ngành -> Tự động tô sáng mọi thuật ngữ ĐTVT ngay trong câu kèm nghĩa chú giải. Click vào bất kỳ từ tô sáng nào để xem ngay hình vẽ & giải thích!
- **✨ Tích Hợp Gemini AI Siêu Tiết Kiệm Token (Tuỳ chọn BYOK — An Toàn GitHub)**:
  - Không lưu cứng bất kỳ khóa API nào trong mã nguồn. Người dùng có thể nhập khóa Gemini API cá nhân (lưu riêng trong `localStorage` trình duyệt) để dịch câu tự do hoặc tra từ hiếm ngoài kho có sẵn với JSON Schema gọn nhẹ (~90 token/từ mới) và tự động lưu Cache cục bộ (`0 token` cho các lần xem sau).
- **🧠 Chế Độ Học Flashcard Hình Ảnh & Trắc Nghiệm Nhìn Mô Tả Đoán Từ (Quiz)**.
- **🌙 Giao Diện Kỹ Thuật Sáng / Tối (Dark & Light Mode)**, tìm kiếm tiếng Việt có dấu hoặc không dấu, hỗ trợ phím tắt `/`.

---

## 🚀 Cách Chạy Ứng Dụng

Ứng dụng được xây dựng hoàn toàn bằng **HTML5 + CSS3 + Vanilla JavaScript thuần**, không phụ thuộc thư viện ngoài hay bước biên dịch:

1. **Chạy trực tiếp trên máy tính**:
   - Mở trực tiếp tệp `index.html` bằng trình duyệt bất kỳ (Chrome, Edge, Firefox, Safari).
2. **Triển khai miễn phí lên GitHub Pages**:
   - Đẩy mã nguồn lên GitHub -> Vào **Settings** -> **Pages** -> Chọn nhánh `main` (`/root`) -> **Save**. Trang web sẽ hoạt động trực tuyến ngay lập tức!

---

## 📂 Cấu Trúc Thư Mục

```text
hoctienganhcunggemini/
├── index.html                  # Giao diện chính 3 chế độ (Từ điển, Dịch thuật, Flashcard/Quiz)
├── css/
│   └── styles.css              # Thiết kế giao diện kỹ thuật Responsive (Dark / Light Mode)
├── js/
│   ├── data/
│   │   ├── categories.js       # Metadata 10 chuyên ngành Điện tử - Viễn thông
│   │   └── terms-part1..13.js  # Kho 525+ thẻ thuật ngữ chuẩn hóa (IPA, nghĩa gọn, mô tả hình ảnh, ví dụ)
│   ├── visuals/
│   │   ├── svg-hardware.js     # Bản vẽ chuyên biệt Linh kiện, Bán dẫn, Mạch, Nguồn & Bộ lọc
│   │   ├── svg-digital-dsp.js  # Bản vẽ chuyên biệt Cổng logic, FPGA, MCU, Bus nối tiếp, DSP & Điều chế
│   │   ├── svg-telecom-pcb.js  # Bản vẽ chuyên biệt Anten, RF, Quang, 5G/OSI, Máy đo & PCB
│   │   └── svg-extra.js        # Bản vẽ đặc thù (Động cơ, SIM/eSIM, Rack 42U, LCR/OPM, Slicing 5G, EMC...)
│   ├── svg-visuals.js          # Bộ điều phối định tuyến đúng từng thuật ngữ sang sơ đồ tương ứng
│   ├── wiki-images.js          # Tích hợp ảnh chụp thực tế Wikipedia có kiểm duyệt chuyên ngành + Cache
│   ├── translator.js           # Bộ chỉ mục không dấu & quét dịch thuật ngữ song ngữ EN ↔ VI
│   ├── gemini-service.js       # Kết nối Gemini Flash-Lite tiết kiệm token + LocalStorage Cache
│   └── app.js                  # Điều phối trạng thái giao diện, Zoom ảnh, TTS, Flashcard & Quiz
├── .gitignore
├── LICENSE
└── README.md
```
