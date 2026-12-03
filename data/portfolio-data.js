// ============================================================================
// PORTFOLIO DATA CONFIGURATION — DEEPAK PRABAKARAN
// ============================================================================

window.PORTFOLIO_DATA = {
  profile: {
    name: "Deepak Prabakaran",
    initials: "DP",
    tagline: "CIT ECE (ACT) • EDGE AI, EMBEDDED & VLSI",
    headline: "ENGINEERING SIGNALS INTO INTELLIGENCE.",
    subheadline:
      "Electronics & Communication Engineering undergraduate specializing in Advanced Communication Technology — architecting Edge AI vision pipelines, RISC-V wearables, and Verilog RTL hardware.",
    college: "Chennai Institute of Technology, Tamil Nadu",
    degree: "B.E. Electronics and Communication Engineering (Advanced Communication Technology)",
    batch: "2024 – 2028",
    cgpa: "8.69",
    school: "Velammal Bodhi Campus, Kolapakkam",
    schoolYear: "2023 – 2024",
    schoolScore: "91.2%",
    location: "Chennai, India",
    email: "deepakprabakaran.act2024@citchennai.net",
    phone: "+91-9150550215",
    phoneHref: "tel:+919150550215",
    github: "https://github.com/Deepak-prog15",
    linkedin: "https://www.linkedin.com/in/deepak-prabakaran",
    resumePath: "./resume.pdf"
  },

  focusPillars: [
    { num: "01", label: "EDGE AI & VISION" },
    { num: "02", label: "EMBEDDED SYSTEMS" },
    { num: "03", label: "VLSI & RTL" },
    { num: "04", label: "ADV. COMM TECH" },
    { num: "05", label: "IOT & WEARABLES" }
  ],

  stats: [
    { value: "8.69", label: "B.E. ECE (ACT) CGPA" },
    { value: "1st Place", label: "CarbonX Vegathon (120+ Teams)" },
    { value: "6+", label: "Open Source Hardware & AI Repos" },
    { value: "665+", label: "DSA Problems Solved" }
  ],

  // Interactive 4-Pole Signal Core (Section 01)
  signalPoles: [
    {
      id: "01",
      short: "EDGE AI",
      title: "Edge AI & Computer Vision",
      subtitle: "Quantized neural inference on NPUs & ARM SoCs",
      desc: "Deploying YOLOv8, MobileNetV2, OCR, and offline speech (Vosk + TTS) pipelines via ONNX Runtime, TensorRT, and Hailo-8 acceleration for real-time physical-world perception.",
      tools: ["YOLOv8 / ONNX", "Hailo-8 NPU", "Raspberry Pi 5", "OpenCV & TensorRT"]
    },
    {
      id: "02",
      short: "EMBEDDED",
      title: "Embedded Systems & RISC-V",
      subtitle: "Deterministic firmware & wearable sensor fusion",
      desc: "Building real-time microcontroller applications on VEGA ARIES V2.0 (RISC-V), ESP32, Renesas RA6E2, and Raspberry Pi 4 with IMU kinematics and low-latency feedback.",
      tools: ["VEGA ARIES V2.0", "ESP32 / RA6E2", "Embedded C / C++", "IMU Sensor Fusion"]
    },
    {
      id: "03",
      short: "VLSI RTL",
      title: "VLSI & Digital RTL Design",
      subtitle: "Synthesizable Verilog, timing & dynamic power analysis",
      desc: "Designing fault-tolerant multichannel PWM motor controllers in Verilog and analyzing VCD simulation switching activity for low-power ASIC exploration.",
      tools: ["Verilog RTL", "Xilinx Vivado", "Cadence & Synopsys", "VCD Power Analysis"]
    },
    {
      id: "04",
      short: "COMM TECH",
      title: "Advanced Comm & IoT Protocols",
      subtitle: "5G edge architectures & multi-bus hardware interfacing",
      desc: "Connecting sensors, edge nodes, and cloud telemetry across UART, SPI, I2C, I2S, CAN, BLE, Wi-Fi, and 5G/Edge-AI architectures.",
      tools: ["UART / SPI / I2C", "CAN & I2S", "BLE & Wi-Fi", "5G Edge-AI"]
    }
  ],

  // 3D Interactive Microcontroller & Hardware Silicon Deck
  microcontrollers: [
    {
      id: "rpi5-hailo",
      chipCode: "BCM2712 + HAILO-8",
      name: "Raspberry Pi 5 + Hailo-8 AI HAT",
      arch: "Quad-Core Cortex-A76 + 26 TOPS NPU",
      role: "Multi-Modal Edge Vision & Audio AI",
      usedIn: "EdgeSight Assistive System",
      interfaces: ["MIPI CSI-2", "PCIe Gen3", "I2S Audio", "USB 3.0"],
      accent: "coral"
    },
    {
      id: "vega-aries",
      chipCode: "THEJAS32 • RISC-V",
      name: "C-DAC VEGA ARIES V2.0",
      arch: "32-bit RISC-V (RV32IMAC) Indigenous SoC",
      role: "Wearable IMU Kinematics & Rehab Gaming",
      usedIn: "CarbonX Vegathon (1st Place)",
      interfaces: ["I2C", "SPI", "UART", "PWM / GPIO"],
      accent: "mint"
    },
    {
      id: "esp32",
      chipCode: "XTENSA LX6 • DUAL-CORE",
      name: "ESP32 Wi-Fi + BLE MCU",
      arch: "240 MHz Dual-Core + Integrated RF",
      role: "IoT Telemetry & Smart Sensor Nodes",
      usedIn: "Nimirndhu Nil Smart Poultry (Top 20)",
      interfaces: ["Wi-Fi", "BLE", "UART", "I2C / SPI"],
      accent: "violet"
    },
    {
      id: "rpi4",
      chipCode: "BCM2711 • CORTEX-A72",
      name: "Raspberry Pi 4 Model B",
      arch: "Quad-Core ARM Cortex-A72",
      role: "CPU-Only ONNX Real-Time Inference",
      usedIn: "Road Anomaly Dashcam Detection",
      interfaces: ["USB Camera", "OpenCV", "ONNX Runtime", "GPIO"],
      accent: "coral"
    },
    {
      id: "ra6e2",
      chipCode: "R7FA6E2 • CORTEX-M33",
      name: "Renesas RA6E2 MCU",
      arch: "200 MHz Arm Cortex-M33 + TrustZone",
      role: "Deterministic Embedded & Motor Control",
      usedIn: "Low-Latency Peripheral Interfacing",
      interfaces: ["CAN", "SPI", "I2C", "Timer / PWM"],
      accent: "violet"
    },
    {
      id: "verilog-rtl",
      chipCode: "VIVADO • VERILOG HDL",
      name: "Verilog RTL & FPGA / ASIC Flow",
      arch: "Synthesizable Digital Hardware Logic",
      role: "4-Ch PWM Motor Controller & VCD Power",
      usedIn: "CIT VLSI COE & OpenSwitch Analyzer",
      interfaces: ["Verilog", "Cadence", "Synopsys", "Vivado"],
      accent: "mint"
    }
  ],

  // 3D Exhibition Carousel & Flat Grid Projects (Every exhibit links to GitHub!)
  projects: [
    {
      id: "edgesight",
      exhibit: "EXHIBIT 01",
      invention: "Multi-Modal Edge Perception",
      title: "EdgeSight: Assistive Vision System",
      category: "edge-ai",
      categoryLabel: "Edge AI • Hailo-8 • Audio",
      badge: "Flagship",
      summary:
        "Multi-modal assistive vision system for visually impaired users integrating YOLOv8 object detection, custom currency recognition, OCR, and offline voice interaction.",
      metrics: [
        { val: "Hailo-8", lbl: "NPU Accelerator" },
        { val: "YOLOv8 + OCR", lbl: "Vision Stack" },
        { val: "Vosk + TTS", lbl: "Offline Voice" }
      ],
      hop: {
        board: "Raspberry Pi 5 + Hailo-8",
        boardSub: "Camera & Audio I/O",
        edge: "YOLOv8 + OCR + Vosk",
        edgeSub: "NPU Accelerated Inference",
        cloud: "Multi-Modal Audio AI",
        cloudSub: "Real-Time Assistive Guidance"
      },
      hardware: "Raspberry Pi 5 • Hailo-8 AI HAT • Camera & Audio",
      tech: ["Raspberry Pi 5", "Hailo-8", "YOLOv8", "OpenCV", "OCR", "Vosk", "TTS"],
      githubUrl: "https://github.com/Deepak-prog15?tab=repositories",
      repoName: "Deepak-prog15 / EdgeSight"
    },
    {
      id: "rehab-system",
      exhibit: "EXHIBIT 02",
      invention: "1st Place • CarbonX Vegathon 2025",
      title: "Gamified Neuro-Rehabilitation Wearable",
      category: "embedded",
      categoryLabel: "RISC-V • Embedded • IoT",
      badge: "1st / 120+ Teams",
      summary:
        "Wearable rehabilitation platform powered by C-DAC VEGA ARIES V2.0 (RISC-V) & IMU kinematics for continuous, gamified patient therapy monitoring.",
      metrics: [
        { val: "1st Place", lbl: "120+ Teams (C-DAC)" },
        { val: "RISC-V", lbl: "VEGA ARIES V2.0" },
        { val: "Real-Time", lbl: "IMU Kinematics" }
      ],
      hop: {
        board: "VEGA ARIES V2.0 (RISC-V)",
        boardSub: "Wearable IMU Sensors",
        edge: "Motion Kinematics Loop",
        edgeSub: "Real-Time Signal Filtering",
        cloud: "Gamified Rehab Engine",
        cloudSub: "Patient Recovery Analytics"
      },
      hardware: "C-DAC VEGA ARIES V2.0 • Wearable IMU Sensors",
      tech: ["VEGA ARIES V2.0", "RISC-V", "IMU Sensors", "Embedded C", "Python"],
      githubUrl: "https://github.com/Deepak-prog15/gamified-rehabilitation-system-aries-board-v2",
      repoName: "gamified-rehabilitation-system-aries-board-v2"
    },
    {
      id: "road-anomaly",
      exhibit: "EXHIBIT 03",
      invention: "Real-Time CPU Edge Inference",
      title: "Road Anomaly Detection on Raspberry Pi",
      category: "edge-ai",
      categoryLabel: "YOLOv8-Nano • ONNX • ARM",
      badge: "ONNX Edge",
      summary:
        "Edge AI dashcam application on Raspberry Pi 4 (ARM Cortex-A72) detecting potholes and road anomalies in real time using YOLOv8-Nano + ONNX Runtime.",
      metrics: [
        { val: "YOLOv8n", lbl: "Lightweight Model" },
        { val: "ONNX", lbl: "CPU Runtime" },
        { val: "Cortex-A72", lbl: "Raspberry Pi 4" }
      ],
      hop: {
        board: "Raspberry Pi 4 (ARM A72)",
        boardSub: "Live Dashcam Stream",
        edge: "YOLOv8-Nano → ONNX",
        edgeSub: "CPU-Optimized Inference",
        cloud: "Road Anomaly Alerts",
        cloudSub: "Pothole & Hazard Telemetry"
      },
      hardware: "Raspberry Pi 4 (ARM Cortex-A72) • Dashcam Feed",
      tech: ["YOLOv8-Nano", "ONNX Runtime", "OpenCV", "Raspberry Pi 4", "Python"],
      githubUrl: "https://github.com/Deepak-prog15/Edge-AI-Road-Anomaly-Detection",
      repoName: "Edge-AI-Road-Anomaly-Detection"
    },
    {
      id: "wafer-defect",
      exhibit: "EXHIBIT 04",
      invention: "IESA Deeptech Pre-Finalist",
      title: "Edge-AI Semiconductor Wafer Classifier",
      category: "edge-ai",
      categoryLabel: "MobileNetV2 • ONNX • Inspection",
      badge: "Semiconductor AI",
      summary:
        "Lightweight CNN (MobileNetV2) defect classification pipeline for semiconductor wafer and die inspection with ONNX optimization and full evaluation metrics.",
      metrics: [
        { val: "MobileNetV2", lbl: "CNN Backbone" },
        { val: "ONNX", lbl: "Low-Latency Export" },
        { val: "Multi-Class", lbl: "Wafer Defects" }
      ],
      hop: {
        board: "Wafer Inspection Camera",
        boardSub: "High-Res Die Capture",
        edge: "MobileNetV2 + ONNX",
        edgeSub: "Quantized Edge Classifier",
        cloud: "Defect Yield Insights",
        cloudSub: "Automated QA Classification"
      },
      hardware: "Edge Inspection Pipeline • OpenCV + ONNX",
      tech: ["MobileNetV2", "ONNX", "OpenCV", "Python", "Deep Learning"],
      githubUrl: "https://github.com/Deepak-prog15/edge-ai-wafer-defect-classifier",
      repoName: "edge-ai-wafer-defect-classifier"
    },
    {
      id: "openswitch-rtl",
      exhibit: "EXHIBIT 05",
      invention: "Low-Power ASIC Exploration",
      title: "OpenSwitch RTL Power Analyzer",
      category: "vlsi",
      categoryLabel: "VLSI • Verilog • VCD",
      badge: "RTL Tooling",
      summary:
        "Open-source RTL switching analyzer that processes VCD simulation outputs to compute signal toggle rates and estimate dynamic power for low-power ASIC design.",
      metrics: [
        { val: "VCD Parser", lbl: "Waveform Input" },
        { val: "Toggle Rate", lbl: "Activity Factor" },
        { val: "Dynamic Pwr", lbl: "ASIC Estimation" }
      ],
      hop: {
        board: "Verilog RTL Testbench",
        boardSub: "VCD Simulation Dump",
        edge: "Signal Toggle Analyzer",
        edgeSub: "Switching Activity Parser",
        cloud: "Dynamic Power Profile",
        cloudSub: "Low-Power ASIC Metrics"
      },
      hardware: "RTL Simulation Flow • VCD & Gate Activity",
      tech: ["Verilog RTL", "VCD Analysis", "Low-Power ASIC", "Python"],
      githubUrl: "https://github.com/Deepak-prog15/openswitch-rtl-power-analyzer",
      repoName: "openswitch-rtl-power-analyzer"
    },
    {
      id: "drift-sense",
      exhibit: "EXHIBIT 06",
      invention: "Precision Tool Autonomy",
      title: "Drift-Sense: AI Navigation & Recovery",
      category: "edge-ai",
      categoryLabel: "AI Control • Wafer Tools",
      badge: "Error Recovery",
      summary:
        "AI-powered navigation and automated error-recovery system engineered for precision wafer inspection tools, combining drift detection with trajectory correction.",
      metrics: [
        { val: "Drift AI", lbl: "Anomaly Tracking" },
        { val: "Auto-Recover", lbl: "Control Loop" },
        { val: "Wafer Stage", lbl: "Target System" }
      ],
      hop: {
        board: "Wafer Stage Actuators",
        boardSub: "Precision Motion Feedback",
        edge: "Drift-Sense Vision AI",
        edgeSub: "Error Detection & Recovery",
        cloud: "Trajectory Correction",
        cloudSub: "Autonomous Tool Reliability"
      },
      hardware: "Wafer Inspection Stage • Vision & Control",
      tech: ["Python", "Computer Vision", "AI Navigation", "Control Systems"],
      githubUrl: "https://github.com/Deepak-prog15/Drift-Sense-AI-Powered-Navigation-Error-Recovery-for-Wafer-Inspection-Tools",
      repoName: "Drift-Sense-AI-Powered-Navigation..."
    }
  ],

  experience: [
    {
      substation: "SUBSTATION 01 // RESEARCH",
      role: "Research Intern – VLSI COE",
      org: "Chennai Institute of Technology, Tamil Nadu",
      period: "Nov 2025 – Dec 2025",
      highlights: [
        "4-Channel Synchronized PWM",
        "Hardware Fault-Prevention Logic",
        "Verilog RTL Simulation"
      ],
      bullets: [
        "Designed a multichannel PWM motor controller with fault-prevention logic for synchronized control of four DC motors using digital hardware design techniques.",
        "Developed and simulated the control logic in Verilog, implementing PWM generation, channel synchronization, and fault-handling mechanisms for reliable motor operation."
      ],
      tags: ["Verilog RTL", "PWM Controller", "Digital Design", "Fault-Prevention", "Simulation"],
      telemetryTitle: "4-CHANNEL PWM & FAULT LOGIC // VERILOG",
      telemetryType: "pwm",
      pwmChannels: [
        { name: "CH0 • MOTOR_A", duty: "75%", width: 75, status: "SYNC_OK" },
        { name: "CH1 • MOTOR_B", duty: "75%", width: 75, status: "SYNC_OK" },
        { name: "CH2 • MOTOR_C", duty: "60%", width: 60, status: "SYNC_OK" },
        { name: "CH3 • MOTOR_D", duty: "FAULT_PROT", width: 28, status: "SAFE_LOCK" }
      ]
    },
    {
      substation: "SUBSTATION 02 // INDUSTRIAL",
      role: "Production & Quality Intern",
      org: "Syrma SGS Technology Ltd., Chennai",
      period: "May 2025 – June 2025",
      highlights: [
        "End-to-End SMT Production Lines",
        "SPI & Automated Optical Inspection (AOI)",
        "ICT / FCT Quality Compliance"
      ],
      bullets: [
        "Gained hands-on exposure to PCB manufacturing and SMT production processes including screen printing, solder paste inspection (SPI), pick-and-place, reflow soldering, and automated optical inspection (AOI).",
        "Worked across incoming quality control, component kitting, through-hole wave soldering, ICT/FCT testing, potting, and mechanical assembly."
      ],
      tags: ["SMT Production", "SPI & AOI", "Reflow Soldering", "Wave Soldering", "ICT / FCT"],
      telemetryTitle: "SMT & ELECTRONICS MANUFACTURING PIPELINE",
      telemetryType: "smt",
      smtStages: ["Screen Print", "SPI", "Pick & Place", "Reflow", "AOI", "ICT / FCT"]
    }
  ],

  skills: [
    {
      title: "Languages & HDL",
      items: ["C", "C++", "Python", "Verilog", "Java"]
    },
    {
      title: "Microcontrollers & Edge AI Hardware",
      items: ["Raspberry Pi 5", "Raspberry Pi 4", "Hailo-8", "ESP32", "VEGA ARIES V2.0", "Renesas RA6E2", "RPi AI HAT"]
    },
    {
      title: "AI / ML & Computer Vision",
      items: ["PyTorch", "YOLOv8", "MobileNetV2", "ONNX Runtime", "TensorRT", "OpenCV", "TensorFlow", "OCR", "Vosk", "TTS"]
    },
    {
      title: "Communication Protocols",
      items: ["UART", "SPI", "I2C", "I2S", "CAN", "USB", "BLE", "Wi-Fi"]
    },
    {
      title: "VLSI, EDA & Circuit Tools",
      items: ["Cadence", "Synopsys", "Xilinx Vivado", "LTspice", "Proteus", "MATLAB"]
    }
  ],

  achievements: [
    {
      title: "CarbonX Vegathon 2025 (C-DAC)",
      rank: "1st Place • 120+ Teams",
      detail: "Awarded 1st Place for a sensor-based gamified neuro-rehabilitation system built on VEGA ARIES V2.0.",
      highlight: true
    },
    {
      title: "COMET AI Hackathon (IIIT Bangalore)",
      rank: "Final Round Selection",
      detail: "Selected for the Final Round for a 5G & Edge-AI based intelligent solution.",
      highlight: false
    },
    {
      title: "IESA Deeptech Hackathon",
      rank: "Pre-Final Round",
      detail: "Recognized for an AI-based semiconductor wafer defect detection pipeline.",
      highlight: false
    },
    {
      title: "Nimirndhu Nil Hackathon (EDII-TN)",
      rank: "Top 20 • District Hub",
      detail: "Built an IoT-based smart poultry monitoring system with real-time environmental telemetry.",
      highlight: false
    }
  ],

  certifications: [
    {
      issuer: "VLSI & Hardware Design",
      items: [
        "Digital Design Verification (Edveon)",
        "Full Custom Design Workshop — 5 Days (Prof. Wang)"
      ]
    },
    {
      issuer: "NPTEL",
      items: [
        "Introduction to Industry 4.0 and IIoT (73%)",
        "Microsensors and Nanosensors (79%)",
        "Developing Soft Skills and Personality (83%)"
      ]
    },
    {
      issuer: "Cisco & Google EduSkills",
      items: [
        "CCNA – Introduction to Networks, IoT & Digital Transformation",
        "Android Developers (Google for Developers / EduSkills)"
      ]
    }
  ],

  codingStats: [
    { platform: "LeetCode", solved: "115+", metric: "Rating 1400+" },
    { platform: "CodeChef", solved: "150+", metric: "Rating 1400+" },
    { platform: "SkillRack", solved: "400+", metric: "Verified" }
  ],

  // Drop your hackathon/project photos into `assets/gallery/` and set `image: "./assets/gallery/<file>"`
  gallery: [
    {
      id: "gal-vegathon",
      title: "CarbonX Vegathon 2025 — 1st Place",
      event: "C-DAC • 120+ Teams",
      caption: "Presenting our VEGA ARIES V2.0 RISC-V gamified neuro-rehabilitation wearable.",
      image: "./assets/gallery/cdac.jpg",
      placeholderTag: "HACKATHON WIN • PHOTO SLOT 01"
    },
    {
      id: "gal-nim",
      title: "Nimirndhu Nil Hackathon — Top 20",
      event: "EDII-TN • District Hub",
      caption: "IoT-based smart poultry monitoring system with real-time environmental telemetry.",
      image: "./assets/gallery/nim.jpeg",
      placeholderTag: "TOP 20 • PHOTO SLOT 02"
    },
    {
      id: "gal-comet",
      title: "COMET AI Hackathon — Final Round",
      event: "IIIT Bangalore • 5G / Edge AI",
      caption: "Final round demonstration of low-latency 5G & Edge-AI architecture.",
      image: "",
      placeholderTag: "FINALIST • PHOTO SLOT 03"
    },
    {
      id: "gal-iesa",
      title: "IESA Deeptech Hackathon",
      event: "Semiconductor & Edge AI",
      caption: "Wafer defect classification model benchmarked with ONNX Runtime.",
      image: "",
      placeholderTag: "DEEPTECH • PHOTO SLOT 04"
    }
  ]
};
