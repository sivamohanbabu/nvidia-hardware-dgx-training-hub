export const HERO_SLIDES = [
  {
    src: "assets/dgx_vera_rubin_nvl72.jpg",
    title: "NVIDIA DGX Vera Rubin NVL72 — 3.6 Exaflops Rack-Scale AI Factory",
    desc: "Six-chip extreme codesign uniting 72 Rubin GPUs, 36 Vera CPUs, NVLink 6, BlueField-4, ConnectX-9, and Spectrum-6 Ethernet."
  },
  {
    src: "assets/dgx_spark.jpg",
    title: "NVIDIA DGX Spark — Personal AI Supercomputer on Your Desk",
    desc: "Powered by the GB10 Grace Blackwell Superchip with 128 GB unified memory and 1 PFLOP FP4 performance for up to 200B-parameter models."
  },
  {
    src: "assets/dgx_station.jpg",
    title: "NVIDIA DGX Station (GB300) — Deskside 20 PFLOPS Workstation",
    desc: "Built on the GB300 Grace Blackwell Ultra Desktop Superchip with 748–784 GB coherent memory for local 1T-parameter development."
  },
  {
    src: "assets/dgx_gb200.jpg",
    title: "NVIDIA DGX SuperPOD with GB200 & GB300 NVL72",
    desc: "Liquid-cooled 72-GPU rack domains acting as one unified virtual GPU for trillion-parameter training and real-time agentic AI inference."
  },
  {
    src: "assets/dgx_b300.jpg",
    title: "NVIDIA DGX B300 & B200 — Enterprise 8-GPU Rack Servers",
    desc: "Blackwell and Blackwell Ultra 8-GPU systems bringing up to 288 GB HBM3e per GPU and massive FP4 compute to standard enterprise racks."
  },
  {
    src: "assets/spectrum_x.jpg",
    title: "Spectrum-X Ethernet & Co-Packaged Photonics",
    desc: "AI-optimized networking fabrics and optical silicon interconnects designed to scale multi-building gigawatt AI factories."
  },
  {
    src: "assets/jetson_thor.jpg",
    title: "NVIDIA Jetson AGX Thor & DRIVE Thor — Physical AI",
    desc: "Blackwell-powered robotics and autonomous vehicle compute modules turning foundation models into real-world machines."
  }
];

export const MENTAL_MODELS = [
  {
    badge: "1. The Brains (Chips)",
    title: "GPUs, CPUs, DPUs & Superchips",
    summary:
      "Think of a CPU as a smart project manager handling sequential instructions, a GPU as an army of thousands of parallel math engines for AI, and a DPU as the dedicated security & traffic controller.",
    bullets: [
      "GPUs (H100, B200, B300, Rubin): Run AI training, LLMs, and graphics in parallel.",
      "CPUs (Grace, Vera): Orchestrate system tasks, memory, and agentic reasoning.",
      "Superchips (GB200, GB300, Vera Rubin): Fuse CPU + GPU over NVLink-C2C so they share one giant pool of memory.",
      "DPUs (BlueField-3/4): Offload networking, storage encryption, and firewalling."
    ]
  },
  {
    badge: "2. The Highways (Fabrics)",
    title: "NVLink, InfiniBand, Ethernet & Photonics",
    summary:
      "Fast chips starve without fast data highways. NVIDIA builds both inside-the-rack copper/NVLink links and across-the-datacenter optical photonics switches.",
    bullets: [
      "NVLink 5 & 6: Connects up to 72 GPUs inside a rack as one single giant GPU.",
      "ConnectX SuperNICs (7/8/9): High-speed network cards up to 800–1600 Gb/s per node.",
      "Quantum InfiniBand & Spectrum-X Ethernet: Connect thousands of servers with ultra-low latency.",
      "Co-Packaged Optics (Photonics): Replaces power-hungry copper cables between racks with laser light."
    ]
  },
  {
    badge: "3. The Turnkey Factories (DGX)",
    title: "DGX Systems: Desk to SuperPOD",
    summary:
      "Instead of buying loose parts, enterprises buy DGX machines—pre-engineered, liquid- or air-cooled turnkey AI systems bundled with NVIDIA Base Command & AI Enterprise software.",
    bullets: [
      "On Your Desk: DGX Spark (1 PFLOP) and DGX Station (20 PFLOPS) for local prototyping.",
      "In the Server Room: DGX B200 / B300 (8-GPU nodes) for standard enterprise data centers.",
      "Rack-Scale AI Factory: GB200 / GB300 / Vera Rubin NVL72 (72-GPU liquid-cooled racks).",
      "Multi-Rack Scale: DGX SuperPOD linking dozens of racks into sovereign or cloud AI factories."
    ]
  }
];

export const CHIPS_CATALOG = [
  {
    id: "rubin-gpu",
    name: "NVIDIA Rubin GPU (R-Series)",
    category: "Data Center GPUs",
    arch: "Rubin Architecture (2026)",
    image: "assets/vera_rubin.jpg",
    plainEnglish:
      "NVIDIA's newest flagship data-center AI processor built for multi-step agentic AI, long-context reasoning, and ultra-low-cost token generation.",
    specs: [
      "Up to 50 PFLOPS NVFP4 inference / 35 PFLOPS training per GPU",
      "288 GB HBM4 memory with 22 TB/s bandwidth per GPU",
      "6th-Gen NVLink (3.6 TB/s per GPU) + Adaptive Compression Transformer Engine",
      "Up to 10x lower inference token cost vs. Blackwell"
    ],
    url: "https://www.nvidia.com/en-us/data-center/technologies/rubin/"
  },
  {
    id: "blackwell-ultra",
    name: "NVIDIA Blackwell Ultra (B300 / GB300)",
    category: "Data Center GPUs",
    arch: "Blackwell Ultra (2025–2026)",
    image: "assets/dgx_b300.jpg",
    plainEnglish:
      "An enhanced Blackwell GPU packing 50% more HBM3e memory and boosted FP4 Tensor Cores specifically for reasoning models that 'think' before answering.",
    specs: [
      "Up to 15 PFLOPS dense FP4 compute per GPU",
      "288 GB HBM3e high-bandwidth memory (~8 TB/s)",
      "2nd-Gen Transformer Engine with hardware FP4 & FP6 precision",
      "Available in 8-GPU HGX/DGX B300 and 72-GPU GB300 NVL72 racks"
    ],
    url: "https://www.nvidia.com/en-us/data-center/dgx-b300/"
  },
  {
    id: "blackwell-b200",
    name: "NVIDIA Blackwell B200 GPU",
    category: "Data Center GPUs",
    arch: "Blackwell Architecture (2024–2025)",
    image: "assets/blackwell_arch.jpg",
    plainEnglish:
      "A dual-die super-chiplet GPU (208 billion transistors) stitched together with a 10 TB/s chip-to-chip link, powering the bulk of 2025–2026 generative AI clusters.",
    specs: [
      "208 Billion transistors built on custom TSMC 4NP process",
      "180–192 GB HBM3e memory at up to 8 TB/s bandwidth",
      "Up to 9–10 PFLOPS sparse FP4 compute per GPU",
      "Decompression Engine & Confidential Computing built into silicon"
    ],
    url: "https://www.nvidia.com/en-us/data-center/technologies/blackwell-architecture/"
  },
  {
    id: "hopper-h200",
    name: "NVIDIA Hopper H200 Tensor Core GPU",
    category: "Data Center GPUs",
    arch: "Hopper Architecture",
    image: "assets/hopper_h200.jpg",
    plainEnglish:
      "The first GPU equipped with HBM3e memory, nearly doubling LLM inference throughput over the H100 by holding huge models in faster memory.",
    specs: [
      "141 GB HBM3e memory (vs. 80 GB on H100)",
      "4.8 TB/s memory bandwidth (~1.4x H100)",
      "~4 PFLOPS FP8 Tensor Core performance",
      "Drop-in compatible with existing HGX H100 server infrastructure"
    ],
    url: "https://www.nvidia.com/en-us/data-center/h200/"
  },
  {
    id: "hopper-h100",
    name: "NVIDIA Hopper H100 Tensor Core GPU",
    category: "Data Center GPUs",
    arch: "Hopper Architecture",
    image: "assets/h100_gpu.jpg",
    plainEnglish:
      "The iconic GPU that launched the global Generative AI boom by introducing the Transformer Engine (FP8) for training frontier LLMs.",
    specs: [
      "80 GB HBM3 memory (SXM5) with 3.35 TB/s bandwidth",
      "80 Billion transistors with 4th-Gen NVLink (900 GB/s)",
      "Transformer Engine dynamically switches FP8/FP16",
      "Supports Multi-Instance GPU (MIG) partitioning up to 7 instances"
    ],
    url: "https://www.nvidia.com/en-us/data-center/h100/"
  },
  {
    id: "ampere-a100",
    name: "NVIDIA Ampere A100 Tensor Core GPU",
    category: "Data Center GPUs",
    arch: "Ampere Architecture",
    image: "assets/a100_gpu.jpg",
    plainEnglish:
      "The foundational enterprise AI workhorse that unified AI training, inference, and scientific HPC with 3rd-Gen Tensor Cores and MIG slicing.",
    specs: [
      "40 GB or 80 GB HBM2e memory (up to 2.0 TB/s bandwidth)",
      "TF32 precision for zero-code-change AI acceleration",
      "Structural 2:4 sparsity doubling math throughput",
      "Still widely used for mid-size fine-tuning and enterprise inference"
    ],
    url: "https://www.nvidia.com/en-us/data-center/a100/"
  },
  {
    id: "vera-cpu",
    name: "NVIDIA Vera CPU",
    category: "CPUs",
    arch: "Rubin Platform (2026)",
    image: "assets/vera_rubin.jpg",
    plainEnglish:
      "NVIDIA's custom 88-core Arm processor engineered specifically for agentic AI orchestration, tool-calling loops, and ultra-fast data feeding to Rubin GPUs.",
    specs: [
      "88 custom Arm Olympus cores (176 threads with Spatial Multithreading)",
      "Paired with up to 1.5 TB LPDDR5X SOCAMM memory per compute tray",
      "Coherent 1.8 TB/s NVLink-C2C connection to Rubin GPUs",
      "Doubles memory capacity and data-movement speed vs. Grace"
    ],
    url: "https://www.nvidia.com/en-us/data-center/technologies/rubin/"
  },
  {
    id: "grace-cpu",
    name: "NVIDIA Grace CPU Superchip",
    category: "CPUs",
    arch: "Arm Neoverse V2",
    image: "assets/grace_cpu.jpg",
    plainEnglish:
      "A high-efficiency, 144-core server CPU built for cloud data centers and HPC, delivering roughly 2x performance per watt over traditional x86 server chips.",
    specs: [
      "144 Arm Neoverse V2 cores across two Grace dies linked via NVLink-C2C",
      "Up to 960 GB server-class LPDDR5X ECC memory (~1 TB/s bandwidth)",
      "500W total module TDP for high-density data centers",
      "Powers GB200, GB300, GH200, and standalone Grace cloud nodes"
    ],
    url: "https://www.nvidia.com/en-us/data-center/grace-cpu-superchip/"
  },
  {
    id: "vera-rubin-superchip",
    name: "Vera Rubin Superchip (VR200)",
    category: "Superchips",
    arch: "Rubin Platform (2026)",
    image: "assets/dgx_vera_rubin_nvl72.jpg",
    plainEnglish:
      "Fuses 1 Vera CPU with 2 Rubin GPUs on a single coherent compute board—eliminating PCIe bottlenecks for multi-trillion-parameter reasoning models.",
    specs: [
      "1x Vera CPU (88 cores) + 2x Rubin GPUs via NVLink-C2C",
      "576 GB HBM4 + up to 1.5 TB LPDDR5X coherent tray memory",
      "100 PFLOPS NVFP4 inference per compute tray",
      "18 trays combine inside a single DGX Vera Rubin NVL72 rack"
    ],
    url: "https://www.nvidia.com/en-us/data-center/dgx-vera-rubin-nvl72/"
  },
  {
    id: "gb200-gb300-superchip",
    name: "Grace Blackwell Superchip (GB200 / GB300)",
    category: "Superchips",
    arch: "Blackwell / Blackwell Ultra",
    image: "assets/gb200_nvl72.jpg",
    plainEnglish:
      "Combines 1 NVIDIA Grace CPU with 2 Blackwell (or Blackwell Ultra) GPUs over a 900 GB/s coherent link so huge AI models spill seamlessly into CPU memory.",
    specs: [
      "1x Grace CPU (72 Arm Neoverse V2 cores) + 2x Blackwell GPUs",
      "900 GB/s bidirectional NVLink-C2C CPU-to-GPU interconnect",
      "GB300 upgrades GPU memory to 288 GB HBM3e per GPU",
      "Forms the building block of NVL72 liquid-cooled AI racks"
    ],
    url: "https://www.nvidia.com/en-us/data-center/gb200-nvl72/"
  },
  {
    id: "gh200-superchip",
    name: "Grace Hopper Superchip (GH200)",
    category: "Superchips",
    arch: "Hopper + Grace",
    image: "assets/grace_hopper.jpg",
    plainEnglish:
      "NVIDIA's breakthrough CPU+GPU superchip that proved unified coherent memory could dramatically accelerate massive recommender systems and LLMs.",
    specs: [
      "72-core Grace CPU + H100/H200 Tensor Core GPU",
      "Up to 624 GB total fast memory (480 GB LPDDR5X + 144 GB HBM3e)",
      "900 GB/s NVLink-C2C link (7x faster than PCIe Gen5)",
      "Deployed in national supercomputers (JUPITER, Alps, Isambard-AI)"
    ],
    url: "https://www.nvidia.com/en-us/data-center/grace-hopper-superchip/"
  },
  {
    id: "gb10-superchip",
    name: "NVIDIA GB10 Grace Blackwell Desktop Superchip",
    category: "Superchips",
    arch: "Blackwell Desktop (Co-designed w/ MediaTek)",
    image: "assets/dgx_spark.jpg",
    plainEnglish:
      "A palm-sized CPU+GPU superchip that puts a 1-PetaFLOP AI supercomputer inside a quiet desktop box running off a standard wall outlet.",
    specs: [
      "20-core Arm CPU (10x Cortex-X925 + 10x Cortex-A725) + Blackwell GPU",
      "128 GB coherent unified LPDDR5X memory (273 GB/s)",
      "Up to 1 PFLOP FP4 AI performance (~240W total system power)",
      "Powers NVIDIA DGX Spark and OEM personal AI workstations"
    ],
    url: "https://www.nvidia.com/en-us/products/workstations/dgx-spark/"
  },
  {
    id: "bluefield-dpu",
    name: "NVIDIA BlueField-3 & BlueField-4 DPU",
    category: "DPUs",
    arch: "Data Processing Units",
    image: "assets/bluefield_dpu.jpg",
    plainEnglish:
      "A 'data center on a chip' that sits on the network card to handle encryption, storage access, and zero-trust security—freeing GPUs and CPUs to focus 100% on AI.",
    specs: [
      "BlueField-3: 400 Gb/s Ethernet/InfiniBand + 16 Arm A78 cores",
      "BlueField-4 (Vera Rubin era): 800 Gb/s + 64 Grace cores for agentic KV-cache storage",
      "Hardware-accelerated TLS/IPsec, NVMe-oF storage, and micro-segmentation",
      "Isolates multi-tenant cloud workloads from host servers"
    ],
    url: "https://www.nvidia.com/en-us/networking/products/data-processing-unit/"
  },
  {
    id: "nvlink-switch",
    name: "NVIDIA NVLink 5 & NVLink 6 Switch Chips",
    category: "Networking & Optics",
    arch: "Scale-Up Interconnect Silicon",
    image: "assets/nvlink.jpg",
    plainEnglish:
      "Ultra-fast switch ASICs inside AI racks that let 72 GPUs talk to each other simultaneously at full speed—turning an entire rack into one logical computer.",
    specs: [
      "NVLink 5 (Blackwell): 1.8 TB/s per GPU (130 TB/s rack-scale domain)",
      "NVLink 6 (Rubin): 3.6 TB/s per GPU (260 TB/s aggregate NVL72 domain)",
      "Includes in-network SHARP reductions to accelerate collective math",
      "Eliminates multi-GPU communication wait times during LLM training"
    ],
    url: "https://www.nvidia.com/en-us/data-center/nvlink/"
  },
  {
    id: "spectrum-quantum-photonics",
    name: "Spectrum-X Ethernet, Quantum InfiniBand & Co-Packaged Photonics",
    category: "Networking & Optics",
    arch: "Scale-Out & Optical Silicon",
    image: "assets/spectrum_x.jpg",
    plainEnglish:
      "High-radix switches and laser-based Co-Packaged Optics (CPO) that connect tens of thousands of GPUs across data center halls with minimal power loss.",
    specs: [
      "Spectrum-X / Spectrum-6 Ethernet: Adaptive routing & congestion control for AI Ethernet",
      "Quantum-2 (400G) & Quantum-X800 (800G) InfiniBand for ultra-low-latency HPC/AI",
      "Co-Packaged Optics (Photonics): Silicon photonics integrated directly onto the switch package",
      "Pairs with ConnectX-7 (400G), ConnectX-8 (800G), and ConnectX-9 (1.6T) SuperNICs"
    ],
    url: "https://www.nvidia.com/en-us/networking/spectrumx/"
  },
  {
    id: "jetson-thor-orin",
    name: "NVIDIA Jetson AGX Thor & Jetson Orin",
    category: "Edge & Auto",
    arch: "Embedded Robotics SoC",
    image: "assets/jetson_thor.jpg",
    plainEnglish:
      "Compact, rugged 'robot brains' that run Vision-Language-Action (VLA) models directly on humanoids, warehouse AMRs, drones, and medical scanners.",
    specs: [
      "Jetson AGX Thor: Blackwell-based SoC delivering up to 800–2070 FP4 TFLOPS for humanoids",
      "Jetson Orin (Nano / NX / AGX): 40 to 275 TOPS across edge devices",
      "Low power envelope (15W to 130W) with real-time camera/LiDAR I/O",
      "Runs NVIDIA Isaac ROS, Metropolis, and Holoscan edge SDKs"
    ],
    url: "https://www.nvidia.com/en-us/autonomous-machines/embedded-systems/jetson-thor/"
  },
  {
    id: "drive-thor",
    name: "NVIDIA DRIVE Thor & DRIVE Orin SoCs",
    category: "Edge & Auto",
    arch: "Automotive Functional-Safety SoC",
    image: "assets/drive_thor.jpg",
    plainEnglish:
      "Automotive-grade supercomputer chips certified for safety (ASIL-D) that process 360-degree cameras, radar, and LiDAR to drive autonomous cars and trucks.",
    specs: [
      "DRIVE Thor (Blackwell): Up to 1,000–2,000 TFLOPS FP8/FP4 automotive compute",
      "DRIVE Orin: 254 TOPS production AV & ADAS chip adopted globally",
      "Consolidates autonomous driving + AI cockpit on a single central computer",
      "Backed by NVIDIA DriveOS and Omniverse-based synthetic driving simulation"
    ],
    url: "https://www.nvidia.com/en-us/self-driving-cars/in-vehicle-computing/"
  },
  {
    id: "geforce-rtx-pro",
    name: "GeForce RTX 50 Series & NVIDIA RTX PRO Workstations",
    category: "Client & Workstation",
    arch: "Blackwell Client & ProViz",
    image: "assets/geforce_rtx_50.jpg",
    plainEnglish:
      "Consumer and professional desktop GPUs bringing Blackwell ray tracing, DLSS 4 neural rendering, and local generative AI to creators, engineers, and gamers.",
    specs: [
      "GeForce RTX 5090: GDDR7 memory, 3,352 AI TOPS, DLSS 4 multi-frame generation",
      "NVIDIA RTX PRO Workstation GPUs: Up to 96 GB ECC GDDR7 for CAD, VFX & local LLMs",
      "Dedicated RT Cores (ray tracing) + Tensor Cores (AI) + NVENC media engines",
      "Powers laptops, creator PCs, and Omniverse OpenUSD 3D design studios"
    ],
    url: "https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/"
  }
];

export const DGX_SYSTEMS = [
  {
    id: "dgx-spark",
    name: "NVIDIA DGX Spark",
    tier: "Deskside / Personal",
    era: "2025–2026 (Blackwell Desktop)",
    image: "assets/dgx_spark.jpg",
    summary:
      "Compact 1.1-liter personal AI supercomputer built for developers, trainers, and researchers to prototype 200B-parameter models right on their desk.",
    chips: "1x GB10 Grace Blackwell Superchip (20-core Arm + Blackwell GPU)",
    memory: "128 GB Coherent Unified LPDDR5X (273 GB/s)",
    aiPerf: "1 PFLOP (FP4 w/ sparsity)",
    power: "240W External Power Supply",
    idealFor: "Individual AI engineers, training cohorts, local fine-tuning (up to 200B, or 405B dual-linked)",
    url: "https://www.nvidia.com/en-us/products/workstations/dgx-spark/"
  },
  {
    id: "dgx-station",
    name: "NVIDIA DGX Station (GB300)",
    tier: "Deskside / Personal",
    era: "2025–2026 (Blackwell Ultra)",
    image: "assets/dgx_station.jpg",
    summary:
      "A silent, deskside tower powerhouse delivering data-center-class Blackwell Ultra performance from a standard office workspace without a server room.",
    chips: "1x GB300 Grace Blackwell Ultra Desktop Superchip (72-core Grace + B300 GPU)",
    memory: "748–784 GB Coherent Unified Memory (HBM3e + LPDDR5X)",
    aiPerf: "20 PFLOPS (FP4 w/ sparsity)",
    power: "1,600W Deskside Workstation",
    idealFor: "Local research on 1-trillion-parameter models, R&D labs, Omniverse & Agentic AI dev",
    url: "https://www.nvidia.com/en-us/products/workstations/dgx-station/"
  },
  {
    id: "dgx-b200",
    name: "NVIDIA DGX B200",
    tier: "8-GPU Rack Servers",
    era: "2024–2025 (Blackwell)",
    image: "assets/dgx_b200.jpg",
    summary:
      "Unified 10U air-cooled enterprise server packing 8 Blackwell B200 GPUs—built as a drop-in upgrade for standard corporate data centers.",
    chips: "8x Blackwell B200 GPUs + Dual Intel Xeon CPUs + 8x ConnectX-7 + 2x BlueField-3",
    memory: "1.4 TB GPU HBM3e (64 TB/s aggregate)",
    aiPerf: "72 PFLOPS FP4 training / 144 PFLOPS FP4 inference",
    power: "~14.3 kW Air-Cooled 10U Chassis",
    idealFor: "Enterprise RAG, multi-modal AI, fine-tuning, and high-throughput corporate inference",
    url: "https://www.nvidia.com/en-us/data-center/dgx-b200/"
  },
  {
    id: "dgx-b300",
    name: "NVIDIA DGX B300",
    tier: "8-GPU Rack Servers",
    era: "2025–2026 (Blackwell Ultra)",
    image: "assets/dgx_b300.jpg",
    summary:
      "Upgraded 8-GPU Blackwell Ultra server expanding total HBM3e capacity above 2 TB for long-context reasoning and massive batch inference.",
    chips: "8x Blackwell Ultra B300 GPUs + Dual Intel Xeon 6776P + ConnectX-8 (800G)",
    memory: "~2.1–2.3 TB HBM3e (288 GB per GPU, 64 TB/s agg.)",
    aiPerf: "108–144 PFLOPS FP4",
    power: "~14 kW Enterprise Rack",
    idealFor: "Test-time scaling reasoning LLMs, agentic workflows, enterprise AI factories",
    url: "https://www.nvidia.com/en-us/data-center/dgx-b300/"
  },
  {
    id: "dgx-gb200-nvl72",
    name: "NVIDIA DGX GB200 NVL72",
    tier: "NVL72 Rack-Scale",
    era: "2025 (Blackwell Rack-Scale)",
    image: "assets/dgx_gb200.jpg",
    summary:
      "Full liquid-cooled rack combining 36 Grace CPUs and 72 Blackwell GPUs over NVLink 5 so the entire rack behaves like a single 72-GPU processor.",
    chips: "36x Grace CPUs + 72x Blackwell GPUs + 18x NVLink 5 Switches",
    memory: "~13.4–18 TB HBM3e + Unified Grace LPDDR5X",
    aiPerf: "1,440 PFLOPS (1.44 Exaflops) FP4",
    power: "~120 kW Direct Liquid Cooling",
    idealFor: "Frontier LLM training & real-time trillion-parameter inference at hyperscalers",
    url: "https://www.nvidia.com/en-us/data-center/dgx-gb200/"
  },
  {
    id: "dgx-gb300-nvl72",
    name: "NVIDIA DGX GB300 NVL72",
    tier: "NVL72 Rack-Scale",
    era: "2025–2026 (Blackwell Ultra Rack-Scale)",
    image: "assets/dgx_gb300.jpg",
    summary:
      "100% liquid-cooled Blackwell Ultra rack boosting memory to ~20.1 TB HBM3e and integrating ConnectX-8 800G SuperNICs for massive Mixture-of-Experts models.",
    chips: "36x Grace CPUs (2,592 cores) + 72x Blackwell Ultra GPUs + ConnectX-8",
    memory: "~20.1 TB HBM3e (576 TB/s agg.) + ~37.9 TB total fast memory",
    aiPerf: "1,080–1,440 PFLOPS FP4 / 720 PFLOPS FP8",
    power: "~130–140 kW Direct Liquid Cooling",
    idealFor: "Hyperscale AI reasoning, sovereign AI clouds, DGX SuperPOD building blocks",
    url: "https://www.nvidia.com/en-us/data-center/dgx-gb300/"
  },
  {
    id: "dgx-vera-rubin-nvl72",
    name: "NVIDIA DGX Vera Rubin NVL72",
    tier: "NVL72 Rack-Scale",
    era: "2026 (Rubin Extreme Codesign)",
    image: "assets/dgx_vera_rubin_nvl72.jpg",
    summary:
      "NVIDIA's flagship 2026 rack-scale AI supercomputer uniting 6 brand-new custom chips—delivering 3.6 Exaflops of NVFP4 inference inside one liquid-cooled rack.",
    chips: "36x Vera CPUs + 72x Rubin GPUs + NVLink 6 + BlueField-4 + ConnectX-9 + Spectrum-6",
    memory: "20.7 TB HBM4 (1,580 TB/s agg.) + 54 TB LPDDR5X rack memory",
    aiPerf: "3,600 PFLOPS (3.6 Exaflops) NVFP4 inference / 2.52 EF training",
    power: "100% Warm-Water Liquid Cooled Rack",
    idealFor: "Next-gen multi-agent AI factories, 4x fewer GPUs needed for MoE training",
    url: "https://www.nvidia.com/en-us/data-center/dgx-vera-rubin-nvl72/"
  },
  {
    id: "dgx-rubin-nvl8",
    name: "NVIDIA DGX Rubin NVL8",
    tier: "8-GPU Rack Servers",
    era: "2026 (Rubin 8-GPU Node)",
    image: "assets/dgx_rubin_nvl8.jpg",
    summary:
      "Brings Rubin architecture power in a modular 8-GPU NVLink server form factor for enterprise data centers adopting Rubin in standard clusters.",
    chips: "8x Rubin GPUs linked via NVLink 6 + Host CPUs + ConnectX-9 / Spectrum-X",
    memory: "2.3 TB HBM4 (288 GB per Rubin GPU)",
    aiPerf: "400 PFLOPS NVFP4 inference per 8-GPU node",
    power: "Enterprise Liquid/Hybrid Rack Node",
    idealFor: "Enterprise AI upgrades transitioning from DGX H100/B200 to Rubin silicon",
    url: "https://www.nvidia.com/en-us/data-center/technologies/rubin/"
  },
  {
    id: "dgx-superpod",
    name: "NVIDIA DGX SuperPOD",
    tier: "NVL72 Rack-Scale",
    era: "Turnkey AI Factory Architecture",
    image: "assets/dgx_superpod.jpg",
    summary:
      "Not a single box, but NVIDIA's complete data-center blueprint linking dozens of DGX B200/GB200/GB300/Vera Rubin racks via Quantum InfiniBand or Spectrum-X.",
    chips: "Multi-rack DGX nodes + Quantum InfiniBand / Spectrum-X + BlueField DPUs",
    memory: "Scales to Hundreds of Terabytes of Coherent HBM",
    aiPerf: "Multi-Exaflop AI Factory Scale",
    power: "Megawatt to Gigawatt Data Center Facilities",
    idealFor: "National sovereign AI clouds, biotech drug discovery, frontier foundation labs",
    url: "https://www.nvidia.com/en-us/data-center/dgx-superpod/"
  },
  {
    id: "dgx-h100-h200",
    name: "NVIDIA DGX H100 & DGX H200",
    tier: "8-GPU Rack Servers",
    era: "2022–2024 (Hopper)",
    image: "assets/dgx_h100.jpg",
    summary:
      "The Hopper-era 8-GPU workhorses that powered the first wave of enterprise generative AI, with H200 upgrading memory to 1.1 TB HBM3e.",
    chips: "8x H100 or H200 GPUs + Dual x86 CPUs + 4x NVSwitch + ConnectX-7",
    memory: "640 GB HBM3 (DGX H100) / 1.1 TB HBM3e (DGX H200)",
    aiPerf: "32 PFLOPS FP8",
    power: "~10.2 kW 8U Air-Cooled Chassis",
    idealFor: "Widely deployed cloud & enterprise LLM training and inference clusters",
    url: "https://www.nvidia.com/en-us/data-center/dgx-h100/"
  },
  {
    id: "dgx-a100-legacy",
    name: "DGX-1, DGX-2 & DGX A100 (Historical Lineage)",
    tier: "Legacy Pioneers",
    era: "2016–2021 (Pascal / Volta / Ampere)",
    image: "assets/dgx_a100.jpg",
    summary:
      "The foundational systems that created modern deep learning: DGX-1 (2016, 8x P100/V100), DGX-2 (2018, 16x V100 w/ NVSwitch), and DGX A100 (2020, 5 PFLOPS, MIG).",
    chips: "DGX-1 (8x P100/V100) -> DGX-2 (16x V100) -> DGX A100 (8x A100)",
    memory: "128 GB (DGX-1) -> 512 GB (DGX-2) -> 640 GB HBM2e (DGX A100)",
    aiPerf: "170 TF -> 2 PF -> 5 PFLOPS AI",
    power: "3.2 kW -> 10 kW -> 6.5 kW",
    idealFor: "Understanding how NVIDIA evolved from single-node GPU boxes to AI factories",
    url: "https://www.nvidia.com/en-us/data-center/dgx-a100/"
  }
];

export const INNOVATIONS = [
  {
    id: "inn-vera-rubin",
    tag: "Silicon & Architectures",
    title: "Vera Rubin 6-Chip Extreme Codesign (2026)",
    image: "assets/vera_rubin.jpg",
    summary:
      "Rather than upgrading one chip in isolation, NVIDIA co-designed six silicon engines together: Vera CPU, Rubin GPU, NVLink 6, ConnectX-9, BlueField-4, and Spectrum-6.",
    impact: "Cuts inference token cost by up to 10x vs. Blackwell and reduces GPUs needed to train MoE models by 4x."
  },
  {
    id: "inn-fp4",
    tag: "Silicon & Architectures",
    title: "Blackwell Dual-Die Silicon & Native FP4 Precision",
    image: "assets/blackwell_arch.jpg",
    summary:
      "Blackwell merges two reticle-limit dies via a 10 TB/s NV-HBI link into one 208B-transistor GPU and introduces hardware 4-bit floating point (NVFP4) math.",
    impact: "Doubles compute density and slashes memory footprint for real-time LLM and reasoning inference."
  },
  {
    id: "inn-photonics",
    tag: "Photonics & Networking",
    title: "Spectrum-X & Quantum-X Co-Packaged Optics (Photonics)",
    image: "assets/spectrum_x.jpg",
    summary:
      "Integrates silicon photonics engines directly onto switch ASIC packages, replacing power-hungry pluggable transceivers with laser light across data center halls.",
    impact: "Drastically lowers networking power draw and boosts reliability across million-GPU AI factories."
  },
  {
    id: "inn-nvlink6",
    tag: "Rack-Scale & Cooling",
    title: "NVLink 6 & Warm-Water Direct Liquid Cooling",
    image: "assets/nvlink.jpg",
    summary:
      "Rack-scale systems like GB200/GB300 and Vera Rubin NVL72 use 100% cableless compute trays and warm-water liquid cooling to pack 72 GPUs into one cabinet.",
    impact: "Delivers 260 TB/s aggregate scale-up bandwidth inside a single rack without air-cooling limits."
  },
  {
    id: "inn-bluefield4",
    tag: "Photonics & Networking",
    title: "BlueField-4 Storage & Agentic KV-Cache Acceleration",
    image: "assets/bluefield_dpu.jpg",
    summary:
      "As AI agents hold massive multi-step context windows, BlueField-4 offloads KV-cache context memory, zero-trust isolation, and 800G storage I/O.",
    impact: "Keeps trillion-parameter agentic pipelines fast without wasting expensive GPU HBM memory."
  },
  {
    id: "inn-physical-ai",
    tag: "Physical & Edge AI",
    title: "Physical AI: Jetson Thor, DRIVE Thor & Omniverse Cosmos",
    image: "assets/jetson_thor.jpg",
    summary:
      "Combines Cosmos world foundation models, Isaac Lab digital twins, and Blackwell edge silicon (Jetson Thor / DRIVE Thor) to train robots and autonomous fleets.",
    impact: "Bridges simulated virtual factories in Omniverse directly to real-world humanoid robots and AVs."
  }
];

export const MARKET_PLATFORMS = [
  {
    name: "1. Data Center",
    share: "Primary Growth Engine",
    chips: "Rubin, B300/B200, H200/H100, Grace/Vera CPUs, BlueField, Spectrum-X, Quantum InfiniBand",
    desc: "Powers cloud hyperscalers, sovereign AI factories, enterprise RAG, and scientific supercomputing."
  },
  {
    name: "2. Gaming",
    share: "Consumer Foundation",
    chips: "GeForce RTX 50 Series, Custom Console SoCs",
    desc: "Real-time ray tracing, DLSS neural graphics, esports, and local PC creator AI workflows."
  },
  {
    name: "3. Professional Visualization",
    share: "Design & Digital Twins",
    chips: "NVIDIA RTX PRO Workstation GPUs, DGX Station, Omniverse",
    desc: "3D CAD engineering, film/VFX rendering, architectural visualization, and industrial digital twins."
  },
  {
    name: "4. Automotive",
    share: "Software-Defined Vehicles",
    chips: "NVIDIA DRIVE Thor, DRIVE Orin",
    desc: "End-to-end autonomous driving stacks, ADAS safety compute, and in-cabin AI cockpits."
  },
  {
    name: "5. OEM & Embedded Edge",
    share: "Robotics & Physical AI",
    chips: "NVIDIA Jetson Thor / Orin, IGX, Custom Partner Boards",
    desc: "Humanoid robotics, factory automation, medical imaging scanners, and smart-city vision."
  }
];

export const INDUSTRY_VERTICALS = [
  { sector: "Cloud & Consumer Internet", useCase: "Hyperscale LLM training, search, recommendations & AI APIs" },
  { sector: "Healthcare & Life Sciences", useCase: "Medical imaging (MONAI), genomics, drug discovery (BioNeMo)" },
  { sector: "Manufacturing & Industrial", useCase: "Factory digital twins (Omniverse), automated inspection, robotics" },
  { sector: "Automotive & Mobility", useCase: "Autonomous driving (DRIVE), synthetic sensor simulation, EV design" },
  { sector: "Telecommunications", useCase: "AI-RAN 5G/6G networks, network slicing, telco customer agents" },
  { sector: "Financial Services", useCase: "Real-time fraud detection, risk modeling, algorithmic trading" },
  { sector: "Robotics & Logistics", useCase: "Humanoid robots (Project GR00T / Jetson Thor), route optimization (cuOpt)" },
  { sector: "Energy, Oil & Gas", useCase: "Seismic subsurface imaging, weather modeling (Earth-2), grid forecasting" },
  { sector: "Media, Gaming & VFX", useCase: "DLSS neural rendering, virtual production, generative 3D assets" },
  { sector: "Aerospace & Defense", useCase: "CFD aerodynamics simulation, satellite imagery AI, mission autonomy" },
  { sector: "Retail & CPG", useCase: "Smart checkout vision AI, supply chain forecasting, virtual try-ons" },
  { sector: "Semiconductor & EDA", useCase: "cuLitho computational lithography, chip verification & placement" },
  { sector: "Architecture & Construction", useCase: "Real-time BIM ray tracing, smart building digital twins" },
  { sector: "Higher Education & Labs", useCase: "National supercomputers (GH200/GB200), climate & physics research" },
  { sector: "Public Sector & Sovereign AI", useCase: "National language LLMs, civic services, sovereign AI clouds" },
  { sector: "IT & Consulting Services", useCase: "Enterprise NIM microservice deployment, RAG & agentic workflows" }
];

export const FAQ_ITEMS = [
  {
    q: "What is the simplest difference between a CPU, a GPU, and a DPU?",
    a: "A CPU (like Grace or Vera) is a generalist with dozens of fast cores for sequential logic and operating systems. A GPU (like H100, B200, or Rubin) has thousands of parallel math cores built to crunch AI matrices at once. A DPU (BlueField) is a dedicated 'infrastructure chip' that handles network traffic, security encryption, and storage so the CPU and GPU don't waste cycles."
  },
  {
    q: "What is a 'Superchip' (GH200, GB200, GB300, Vera Rubin) and why does it matter?",
    a: "Normally, a CPU and GPU talk over a slower PCIe slot. A Superchip fuses the CPU and GPU together using NVLink-C2C (900 GB/s to 1.8 TB/s), allowing them to share one giant coherent memory pool. That lets huge AI models overflow seamlessly from GPU HBM into CPU memory without crashing or slowing down."
  },
  {
    q: "How do DGX Spark, DGX Station, DGX B200/B300, and NVL72 differ?",
    a: "DGX Spark sits on your desk (1 PFLOP, 128 GB, standard power) for personal prototyping. DGX Station sits beside your desk (20 PFLOPS, ~784 GB) for local 1T-parameter R&D. DGX B200/B300 are 8-GPU servers for standard data center racks. NVL72 (GB200/GB300/Vera Rubin) links 72 GPUs inside one liquid-cooled rack so the whole rack acts as one single computer."
  },
  {
    q: "Why does NVIDIA talk so much about FP4, Liquid Cooling, and Photonics in 2025–2026?",
    a: "Modern AI models are hitting power and memory walls. FP4 shrinks number precision to 4 bits so chips compute twice as fast using half the memory. Liquid cooling handles 120 kW+ racks without noisy fans. And Co-Packaged Optics (Photonics) uses laser light instead of copper cables to link huge clusters without burning megawatts just moving bits."
  },
  {
    q: "What is the difference between NVIDIA's 5 Market Platforms and 16+ Industry Verticals?",
    a: "NVIDIA groups its hardware business into 5 core Market Platforms (Data Center, Gaming, Pro Visualization, Automotive, OEM/Edge), while its software and AI stacks (CUDA, NIM, Omniverse, BioNeMo) customize those chips for 16+ end-user Industry Verticals like Healthcare, Telecom, Finance, Robotics, and Energy."
  }
];

export const QUIZ_QUESTIONS = [
  {
    q: "Which NVIDIA desktop system fits on a desk (240W), packs 128 GB unified memory, and uses the GB10 Superchip?",
    opts: ["DGX B200", "DGX Spark", "DGX GB200 NVL72", "DGX-1"],
    ans: 1,
    explain: "DGX Spark uses the GB10 Grace Blackwell Superchip with 128 GB unified LPDDR5X memory and 1 PFLOP FP4 performance."
  },
  {
    q: "What connects the CPU and GPU inside an NVIDIA Superchip (GH200, GB200, Vera Rubin) at 900 GB/s–1.8 TB/s?",
    opts: ["PCIe Gen4", "NVLink-C2C", "HDMI 2.1", "SATA Express"],
    ans: 1,
    explain: "NVLink-C2C (Chip-to-Chip) creates a high-bandwidth, memory-coherent bridge directly between NVIDIA CPUs and GPUs."
  },
  {
    q: "Which chip category is known as a 'data center on a chip' for offloading networking, storage, and zero-trust security?",
    opts: ["BlueField DPU", "GeForce RTX GPU", "Jetson Nano", "Grace CPU"],
    ans: 0,
    explain: "NVIDIA BlueField DPUs (Data Processing Units) offload networking, storage virtualization, and security from host processors."
  },
  {
    q: "How many GPUs and CPUs operate together inside a single NVL72 rack (GB200, GB300, or Vera Rubin NVL72)?",
    opts: ["8 GPUs + 2 CPUs", "16 GPUs + 4 CPUs", "72 GPUs + 36 CPUs", "128 GPUs + 64 CPUs"],
    ans: 2,
    explain: "An NVL72 rack unifies 72 GPUs and 36 Grace/Vera CPUs via NVLink switches into a single liquid-cooled coherent domain."
  },
  {
    q: "Which 2026 platform unites 6 custom chips (Vera CPU, Rubin GPU, NVLink 6, ConnectX-9, BlueField-4, Spectrum-6)?",
    opts: ["Ampere A100", "Hopper H100", "Vera Rubin Platform", "Jetson Orin"],
    ans: 2,
    explain: "The Vera Rubin platform uses extreme codesign across all 6 custom chips to deliver up to 3.6 Exaflops of NVFP4 inference per NVL72 rack."
  },
  {
    q: "Why is NVIDIA deploying Co-Packaged Optics (Spectrum-X / Quantum-X Photonics) in AI factories?",
    opts: [
      "To replace cooling water with mineral oil",
      "To move data across large AI clusters with laser light, cutting transceiver power draw",
      "To render video games at 8K resolution",
      "To add Wi-Fi 7 to DGX racks"
    ],
    ans: 1,
    explain: "Co-Packaged Optics integrates silicon photonics right onto the switch chip, overcoming copper cable distance and power limits."
  },
  {
    q: "Which NVIDIA chip family is engineered specifically for humanoid robots, drones, and edge autonomous machines?",
    opts: ["NVIDIA Jetson (Orin / Thor)", "DGX-2", "Quantum InfiniBand", "GeForce GTX"],
    ans: 0,
    explain: "NVIDIA Jetson (including Jetson Orin and Blackwell-based Jetson AGX Thor) brings low-power edge AI compute to robotics and autonomous machines."
  },
  {
    q: "What numerical precision did NVIDIA introduce in hardware on Blackwell to double AI inference efficiency?",
    opts: ["FP64", "FP32", "FP4 (NVFP4)", "INT32"],
    ans: 2,
    explain: "Blackwell introduced native 4-bit floating-point (FP4) Tensor Core support, dramatically boosting token throughput while halving memory usage."
  }
];
