export interface Metric {
  value: string;
  label: string;
  highlight?: boolean;
}

export interface DetailSection {
  title: string;
  body?: string;
  bullets?: string[];
  table?: { headers: string[]; rows: string[][] };
  cards?: { title: string; body: string; note?: string }[];
  figure?: { src: string; alt: string; caption?: string };
}

export interface ProjectDetail {
  problem: string;
  approach?: string;
  contributions: string[];
  metrics: Metric[];
  sections: DetailSection[];
  lesson?: string;
}

export interface Project {
  name: string;
  description: string;
  highlight?: string;
  context?: string;
  period?: string;
  team?: string;
  role?: string;
  // Notion-sourced projects get /projects/<slug>; config projects with `detail` get /work/<slug>.
  slug?: string;
  link?: string;
  skills: string[];
  detail?: ProjectDetail;
}

interface Experience {
  company: string;
  title: string;
  dateRange: string;
  bullets: string[];
}

interface Education {
  school: string;
  degree: string;
  minor?: string;
  dateRange: string;
  achievements: string[];
}

interface Principle {
  title: string;
  body: string;
}

interface SiteConfig {
  name: string;
  title: string;
  description: string;
  accentColor: string;
  social: {
    email: string;
    linkedin: string;
    github: string;
  };
  aboutMe: string;
  principles: Principle[];
  researchInterests: string[];
  skills: string[];
  projects: Project[];
  experience: Experience[];
  education: Education[];
}

export const siteConfig: SiteConfig = {
  name: "Jungwoo Suh",
  title: "Machine Learning Engineer, Vision & Optimization",
  description:
    "Jungwoo Suh — vision models and 3D reconstruction evaluation, optimization under hard constraints, and careful evaluation of ML systems.",
  accentColor: "#1d4ed8",
  social: {
    email: "candorleo02@gmail.com",
    linkedin: "https://www.linkedin.com/in/jungwoo-suh-/",
    github: "https://github.com/glaubeleo-ruth",
  },
  aboutMe:
    "I come to machine learning from industrial engineering, so I treat a model like any system that has to work in operation: set the baseline first, question the metric, and keep only results that hold up when checked again. I study Industrial Engineering and AI at Soongsil University.",
  principles: [
    {
      title: "Set the baseline first",
      body: "An improvement only means something next to a comparison. I compared the dispatcher against nearest-vehicle assignment, and each solver version against the previous one on the same instances.",
    },
    {
      title: "Question the metric",
      body: "On imbalanced data, 90% accuracy can say nothing. I pick the metric that fits the problem before comparing models, and I check automated graders before trusting them.",
    },
    {
      title: "Trust only verified results",
      body: "Even when a solver or an AI agent reported an improvement, I kept it only after it passed the official checker and repeated measurement. Failed experiments get reported too.",
    },
  ],
  researchInterests: [
    "3D reconstruction and vision models for edge devices",
    "Machine learning for combinatorial optimization",
    "Decision-making under uncertainty",
    "Reliable evaluation of ML and vision-language models",
  ],
  skills: [
    "Python",
    "PyTorch",
    "Transformers",
    "vLLM",
    "LoRA",
    "OpenCV",
    "ONNX",
    "XGBoost",
    "Scikit-learn",
    "Gurobi",
    "OR-Tools CP-SAT",
    "MILP",
    "PuLP",
    "Arena",
    "RoboDK",
    "Pandas",
    "NumPy",
    "R",
    "C++",
  ],
  projects: [
    {
      name: "Vision Steering Model for an NPU Board (PilotNet)",
      description:
        "A closed-loop driving system: a camera watches a driving simulator, a CNN on a Telechips TOPST NPU board predicts the steering value, and a microcontroller feeds it back as joystick input. Compared 9 PilotNet variants under the same conditions and exported all of them to ONNX. In progress; on-board measurements are still to come.",
      highlight: "Test MAE −34% · 43% fewer parameters at the same error · 9/9 exported to ONNX",
      context: "Telechips industry-mentored project",
      period: "Sep – Dec 2026",
      team: "Team project",
      role: "Team lead · model variants and comparison experiments",
      slug: "npu-vision-steering",
      link: "https://github.com/glaubeleo-ruth/pilotnet-npu",
      skills: ["PyTorch", "ONNX", "INT8 quantization", "CNN regression"],
      detail: {
        problem:
          "A camera films the road in a driving simulator (Euro Truck Simulator 2), and a CNN predicts the steering value that drives the truck. The model has to run on an NPU board, so accuracy and model size matter together. Steering data is also lopsided: 44.7% of frames are almost straight (|steer| ≤ 0.05).",
        approach:
          "I fixed the original PilotNet as the baseline and changed one thing at a time: batch normalization, a global-average-pooling tail, stacking three frames, input resolution, Huber loss, and weighted MSE. Every variant trained for 15 epochs with the same seed and with curve frames sampled 3×. The 63,825 frames were split by driving session (22 sessions; 3 for validation, 3 for test) so neighboring frames never sit on both sides of the split.",
        contributions: [
          "Led the team and chose which model changes to test",
          "Ran the 9-variant comparison and wrote up the results",
          "Exported all 9 models to ONNX (opset 13) and checked the outputs against PyTorch (difference ≤ 1e-7)",
        ],
        metrics: [
          { value: "−34%", label: "Test MAE, baseline → 3-frame stack + Huber loss (0.0686 → 0.0451)", highlight: true },
          { value: "−43%", label: "Parameters in the slim variant at the same test MAE (0.0453)" },
          { value: "9 / 9", label: "Variants exported to ONNX and matched against PyTorch" },
          { value: "63,825", label: "Real-road frames (public dataset), split by session" },
        ],
        sections: [
          {
            title: "Nine variants, same conditions",
            table: {
              headers: ["Variant", "Change", "Parameters", "Test MAE", "Curve MAE"],
              rows: [
                ["baseline", "Original PilotNet", "252,219", "0.0686", "0.0897"],
                ["bn", "+ batch normalization", "252,691", "0.0659", "0.1011"],
                ["gap", "bn + global-average-pooling tail", "131,885", "0.0816", "0.0962"],
                ["stack3", "bn + 3 stacked frames", "256,291", "0.0525", "0.0641"],
                ["res96", "gap + 96×288 input", "131,885", "0.0964", "0.1090"],
                ["huber", "bn + Huber loss", "252,691", "0.0606", "0.0879"],
                ["weighted", "bn + weighted MSE", "252,691", "0.0772", "0.0990"],
                ["stack3_huber", "bn + 3 frames + Huber", "256,291", "0.0451", "0.0609"],
                ["stack3_huber_slim", "stack3_huber + lighter head", "145,773", "0.0453", "0.0536"],
              ],
            },
          },
          {
            title: "Replay of a test session",
            figure: {
              src: "/work/pilotnet-replay.jpg",
              alt: "A road frame from a test session with bars showing the true steering value and the predictions of all nine models",
              caption: "One frame from a test session. The bars show the driver's steering (truth) and each model's prediction.",
            },
          },
          {
            title: "What these numbers do not show yet",
            bullets: [
              "Open-loop only: predictions are compared with a human driver's steering on recorded frames. Nothing here measures how long the truck stays in its lane.",
              "One seed per variant, and the best variant was picked after seeing the test set. Small gaps may be noise.",
              "The data is a public real-road dataset, not frames from the project's own simulator setup.",
              "Accuracy after INT8 quantization and latency on the NPU have not been measured. The path so far is PyTorch → ONNX; operator support, calibration, quantization, and NPU compilation remain.",
            ],
          },
        ],
        lesson:
          "Two changes that looked like safe ways to shrink the model, a pooling tail and a different input size, both scored worse than the baseline. Stacking three frames helped the most. Neither result was obvious before running them under the same conditions.",
      },
    },
    {
      name: "Vision-Language Model Evaluation & Fine-Tuning",
      description:
        "Improving Qwen3-VL-4B on the MMMU benchmark. Measured seed-to-seed variance before training, caught an LLM grader that marked short correct answers wrong, and tested five fine-tuning hypotheses against the same baseline.",
      highlight: "+5.7 pp from evaluation setup alone · truncated answers 88 → 45 · MMMU-Pro 54.08 → 55.14",
      context: "Multimodal Deep Learning team project",
      period: "Sep – Dec 2026",
      team: "Team of 4",
      role: "Team lead · evaluation and final training design",
      slug: "vlm-evaluation-fine-tuning",
      link: "https://github.com/tangerlyn/Multimodal_project",
      skills: ["PyTorch", "Transformers", "LoRA", "DPO", "vLLM"],
      detail: {
        problem:
          "Fine-tune a 4B-parameter vision-language model (Qwen3-VL-4B) to score higher on MMMU, a college-level multimodal benchmark. Answers combine an image and a question and are written out in full, so how the output is graded drives the result as much as the model does.",
        approach:
          "We tested hypotheses one at a time (connector training, input resolution, adapters, external data, teacher distillation, DPO, and self-generated-solution SFT) and compared every one against a baseline measured in the same environment. Four members ran separate tracks in parallel.",
        contributions: [
          "Led the 4-person team and coordinated each member's experiment track",
          "Designed the evaluation setup (prompt, output limit, resolution, scoring rules) and the error analysis",
          "Implemented the final design, H-SFT: training on the model's own correct solutions",
          "Ran paired per-question tests and a reproduction from a clean environment",
        ],
        metrics: [
          { value: "+5.7 pp", label: "From evaluation setup alone, no training (59.56 → 65.22%)", highlight: true },
          { value: "88 → 45", label: "Answers cut off at the output limit (p < 0.0001)" },
          { value: "54.08 → 55.14", label: "MMMU-Pro average accuracy (%)" },
          { value: "63.63%", label: "MMMU test, 10,500 questions (final model)" },
        ],
        sections: [
          {
            title: "Hypotheses and results, against the same-environment baseline",
            table: {
              headers: ["Hypothesis", "Result", "Verdict"],
              rows: [
                ["Training the vision connector improves diagram reading", "Did not beat input upscaling (no training)", "The bottleneck is not the connector"],
                ["LoRA on external datasets' solutions", "Mostly worse (down to about −13 pp)", "Breaks the model's own solving style"],
                ["Distill from a 32B teacher", "65.56 → 62.78%", "Worse even on fully answered questions (p = 0.011)"],
                ["DPO on correct/incorrect pairs", "65.56 → 65.33%, more truncation", "No effect"],
                ["SFT on the model's own correct solutions (H-SFT)", "Same accuracy, half the truncation", "Adopted as the final model"],
              ],
            },
          },
          {
            title: "Checking the measurement before the model",
            bullets: [
              "Baseline variance: the same model moved between 64.22% and 65.78% with only the seed changed, flipping 134 questions. Differences inside that band were not counted as improvements; changes were judged with paired tests and multiple seeds.",
              "Scoring rules in the open: reported the official-parser score (63.00%) next to the pipeline score (65.22%), and counted what the extra rules gained (24) and lost (11).",
              "LLM grader check: the Qwen2.5-7B grader for long-form engineering answers marked short correct answers such as \"Answer: M12\" as wrong. Keeping the model and decoding fixed, a revised rubric judged by the key fact; the 16 items where the two rubrics disagreed were set aside for human grading.",
              "Error breakdown: answers that wrote out a solution were 81% correct versus 55.5% for answer-only output, which pointed to the prompt rather than the model. Two teammates cross-tagged 68 engineering errors; 85% fell into visual reading, reasoning, or domain knowledge.",
              "Image dependence: removing images dropped accuracy from 65.56% to 46.22%. Reproduction from the public package in a clean Colab gave 67.00% (originally 66.44%) and surfaced a script bug, which was fixed.",
            ],
          },
        ],
        lesson:
          "H-SFT's accuracy gain on MMMU val was not statistically significant (p = 0.67). The drop in truncation was clear, and on questions both models finished, accuracy was the same. So the conclusion was not \"the model got smarter\" but \"it finishes its answers more often.\"",
      },
    },
    {
      name: "Parcel Re-Reading Robot Cell",
      description:
        "A low-cost cell for parcels a sorter failed to read: a UR10 arm with a vacuum gripper and top and bottom cameras re-reads the label and drops the parcel into the right basket. Built an OpenCV detection baseline, measured where barcode decoding breaks, and tuned the cycle in a RoboDK digital twin. On the physical cell, 12 of 12 parcels in a continuous run went to the correct zone. In progress.",
      highlight: "12/12 parcels sorted on the real UR10 · Simulated cycle 10.4 s → 5.16 s · 100% decode at ≥ 2 px per bar",
      context: "Smart Factory Design course project",
      period: "Sep – Dec 2026",
      team: "Team project",
      role: "Vision input layer and RoboDK digital twin",
      slug: "parcel-rereading-cell",
      skills: ["OpenCV", "pyzbar", "RoboDK", "UR10"],
      detail: {
        problem:
          "Sorters reject parcels whose labels they cannot read, and small hubs handle those by hand. The cell picks up each rejected parcel, reads its label from above or below, and sorts it by destination. The camera layer has to say where the parcel is, how it is rotated, and what the barcode says.",
        approach:
          "Before training anything, I built a baseline with plain OpenCV: contours and a minimum-area rectangle give the parcel's position and angle and the label region, and pyzbar decodes the Code 128 barcode. A learned segmentation model is designed but will only go in if it beats this baseline on the same test set. The robot side was modeled in RoboDK and timed over a 20-parcel scenario.",
        contributions: [
          "Built the OpenCV detection baseline and confirmed it on a live camera",
          "Measured barcode decoding on 26 test labels across resolution, blur, and rotation",
          "Built the RoboDK twin and removed wasted arm motion by unifying the joint targets",
        ],
        metrics: [
          { value: "12 / 12", label: "Parcels sorted to the correct zone in one continuous run on the real UR10 (average cycle 20.8 s)", highlight: true },
          { value: "10.4 s → 5.16 s", label: "Simulated average cycle (about 697 parcels per hour)" },
          { value: "100%", label: "Decoded at 2 px per bar or more, including 45° rotation" },
          { value: "0%", label: "Decoded at 1.2 px per bar or less, or with 2 px of blur" },
        ],
        sections: [
          {
            title: "Where barcode decoding breaks",
            table: {
              headers: ["Condition", "Decode rate"],
              rows: [
                ["2 px per bar or more", "100%"],
                ["1.5 px per bar, with upscaling", "100%"],
                ["1.2 px per bar or less", "0%"],
                ["2 px of blur", "0%"],
                ["Rotated 45°", "100%"],
              ],
            },
          },
          {
            title: "First continuous run on the physical cell",
            body: "On Dec 2, 2026 the team ran the real cell: a UR10 with a single suction cup, a fixed camera, and three destination zones (Seoul, Gyeonggi, Incheon). Each parcel carried an ArUco tag in place of a barcode label.",
            table: {
              headers: ["Measure", "Result"],
              rows: [
                ["Parcels in the run", "12"],
                ["Sorted to the correct zone", "12 (100%)"],
                ["Average cycle", "20.8 s"],
                ["Shortest and longest cycle", "19.4 s and 22.8 s"],
                ["Camera calibration error on held-out points", "2.2 px average, 2.7 px at most"],
              ],
            },
          },
          {
            title: "What these numbers do not show yet",
            bullets: [
              "The physical run is 12 parcels in one session. Earlier trials that day used other paths and speeds, included one stopped pick, and are not counted.",
              "The real cycle (20.8 s) is about four times the simulated one (5.16 s). The real arm made its contact moves at 24 mm/s and placed onto pallet zones, so the two are not a like-for-like comparison.",
              "The calibration error is measured on the image, not as pick accuracy in millimeters.",
              "Simulated robot move times come from RoboDK path planning; wait and read times are assumed values.",
              "The decoding test used 26 offline test labels, not parcels on a running line.",
              "The learned segmentation model exists as a design only.",
            ],
          },
        ],
        lesson:
          "Decoding went from 100% at 1.5 pixels per bar (with upscaling) to 0% at 1.2, and 2 pixels of blur was enough to break it. So the first thing to fix in the cell is camera distance and focus, not the model.",
      },
    },
    {
      name: "Shipyard Block Scheduling — OGC 2026",
      description:
        "Joint bay assignment, 2D placement of irregular polygonal blocks, and entry/exit timing for 100–250 blocks per instance. A logic-based Benders decomposition matheuristic runs alongside an ALNS portfolio, and only solutions that pass the official checker are returned. Built with role-separated AI agents.",
      highlight: "Hidden-set objective −49% to −99.6% · 100% feasible · 36/40 training instances improved, 0 regressions",
      context: "Optimization Grand Challenge 2026 · Team SANDLE",
      period: "Jun – Jul 2026",
      team: "Team of 2",
      role: "Solver design & implementation lead",
      slug: "shipyard-block-scheduling",
      link: "https://github.com/glaubeleo-ruth/OGC_2026",
      skills: ["Python", "Gurobi", "OR-Tools CP-SAT", "Benders decomposition", "ALNS"],
      detail: {
        problem:
          "A shipyard has several fixed bays and 100–250 ship blocks per instance. For every block the solver decides which bay it goes to, where it sits and in which orientation, and on which days it enters and leaves, so that blocks sharing a bay never overlap. Blocks are stacks of non-convex polygons, so even the overlap test is expensive. The objective weighs tardiness, workload balance across bays, and bay preference, and every run must return a feasible schedule within its 60–900 second limit.",
        approach:
          "Two solver lines share one time budget. A logic-based Benders decomposition solves bay assignment and timing exactly while ignoring geometry; a per-bay packing oracle then tries to place the blocks and, when a plan does not fit, returns the reason as a cut. An adaptive large neighborhood search runs in the remaining time as a hedge for instance types the newer line has never seen. Whatever is returned has passed the official feasibility checker first.",
        contributions: [
          "Designed the overall architecture: LBBD and ALNS lines inside one time budget",
          "Implemented the assignment master (MIP), the per-bay packing oracle, and the repair tiers",
          "Built the pre-output audit against the official checker and the timeout safeguards",
          "Built the 40-instance benchmark harness and ran regression checks before every submission",
        ],
        metrics: [
          { value: "−49% to −99.6%", label: "Hidden-set objective, first accepted entry → final", highlight: true },
          { value: "61.6M → 220K", label: "Instance P3 objective (lower is better)" },
          { value: "100%", label: "Feasible on every official evaluation and all 40 training instances" },
          { value: "36 / 40", label: "Training instances improved, 0 regressions" },
        ],
        sections: [
          {
            title: "What an instance looks like",
            figure: {
              src: "/work/ogc-instance.png",
              alt: "Training instance prob_1: two bays, block footprints, and release-to-due windows for 100 blocks",
              caption: "Training instance prob_1: 2 bays and 100 blocks. Middle: block footprints (darker = upper layer). Right: each block's release-to-due window.",
            },
          },
          {
            title: "Agent harness: implementation and verification kept apart",
            body: "I set the direction, and three AI coding agents with fixed permissions did the work. Agent reports were never taken at face value: a reported improvement counted only after it passed the official checker and at least five repeated measurements. The pre-submission check found and fixed two time-limit bugs.",
            cards: [
              { title: "Implementation agent", body: "Implements only the agreed change and self-checks feasibility.", note: "Cannot judge performance" },
              { title: "Benchmark agent", body: "Runs A/B measurements, repeated runs, and the full pre-submission sweep.", note: "Cannot edit solver code" },
              { title: "Verification agent", body: "Tries to refute key claims with measurements and hunts regressions at each commit.", note: "Cannot edit solver code" },
            ],
          },
          {
            title: "Results",
            figure: {
              src: "/work/ogc-results.png",
              alt: "Hidden-set objective by submission, and training-set comparison of the previous and final solver versions",
              caption: "Left: hidden-set objective by accepted submission (log scale). Right: previous version (gray) vs final version (blue) on the 40 training instances. On one instance the result matched the best objective among 958 registered teams; on structured instances the solver proved optimality.",
            },
          },
        ],
        lesson:
          "When the first submission scored 61.6M on one instance, I didn't just swap algorithms. I first built a way to tell which changes really helped, and every later improvement was measured against it.",
      },
    },
    {
      name: "EV Shuttle Dispatch — ML Energy Prediction + MILP",
      description:
        "Six-stage pipeline: discrete-event simulation of an autonomous electric shuttle fleet, a Random Forest trip-energy model, and a rolling-horizon MILP dispatcher compared against a nearest-vehicle baseline across 135 scenarios.",
      highlight: "Service rate 35.3% → 64.6% · deadhead −74% · energy model R² 0.989",
      context: "Illinois Institute of Technology · SURE Program",
      period: "Jan – Feb 2026",
      team: "Solo research",
      role: "Designed and built the full pipeline",
      slug: "ev-shuttle-dispatch",
      link: "https://github.com/glaubeleo-ruth/ml-milp-ev-fleet-optimization",
      skills: ["Python", "PuLP", "Gurobi", "Scikit-learn", "MILP"],
      detail: {
        problem:
          "An autonomous electric shuttle fleet serves passengers on the IIT campus. The dispatcher decides which vehicle takes each request and when vehicles charge. Heating and cooling loads change with temperature, so the same route can cost different energy, and a fixed energy rate can produce assignments a battery cannot finish.",
        approach:
          "I simulated one operating day with discrete-event simulation to generate 9,473 trips, trained a model to predict each trip's energy, and fed the predictions to the dispatch MILP as a feasibility filter. The MILP is re-solved every few minutes (rolling horizon). Every scenario is compared against nearest-vehicle assignment on the same demand.",
        contributions: [
          "Built the six-stage pipeline: simulation → energy prediction → MILP → scenario sweep → analysis",
          "Compared Random Forest and XGBoost with 5-fold cross-validation",
          "Formulated the dispatch and charging MILP and implemented the greedy baseline",
          "Ran a 135-scenario sensitivity analysis over fleet size, decision interval, objective weights, and temperature",
          "Wrote the research report and the MILP formulation document",
        ],
        metrics: [
          { value: "35.3% → 64.6%", label: "Service rate vs nearest-vehicle baseline (135-scenario mean)", highlight: true },
          { value: "787 → 204 km", label: "Deadhead (empty) distance, −74%" },
          { value: "1,749 → 269 s", label: "Average passenger wait" },
          { value: "R² 0.989", label: "Energy model (Random Forest), MAPE 3.3%" },
        ],
        sections: [
          {
            title: "Service rate by fleet size",
            table: {
              headers: ["Fleet size", "MILP", "Nearest-vehicle baseline"],
              rows: [
                ["5", "39.9%", "17.0%"],
                ["8", "56.9%", "27.8%"],
                ["10", "66.5%", "35.2%"],
                ["12", "74.7%", "42.8%"],
                ["15", "84.8%", "53.8%"],
              ],
            },
          },
        ],
        lesson:
          "The MILP with the learned energy model and the MILP with a fixed energy rate produced identical results in all 135 scenarios. The gain came from the optimizer; in this scenario range, a more accurate energy estimate changed no decision. Whether a model is accurate and whether it changes a decision are separate questions, and both need checking.",
      },
    },
    {
      name: "Earth-Observation Satellite Imaging Scheduling",
      description:
        "Sixteen imaging satellites, 2,783 photo requests in one day, and room for only 2,470 photos. Decides which requests to photograph, with which satellite, and at what second. Each satellite plans its own best sequence, and a price on contested targets settles which satellite takes them. Every schedule is checked by a separate checker.",
      highlight: "0.14% below the upper bound in 5 minutes · Beat ALNS on 9 of 9 test cases · Gurobi: no schedule in 1 minute on 5 of 6 days",
      context: "Applied Optimization course project",
      period: "Nov 2026",
      team: "Solo",
      role: "Formulation, algorithm design, implementation, experiments",
      slug: "satellite-imaging-scheduling",
      link: "https://github.com/glaubeleo-ruth/aeos-scheduling",
      skills: ["Python", "Gurobi", "Lagrangian relaxation", "Dynamic programming"],
      detail: {
        problem:
          "A satellite sees each target for only a couple of minutes per orbit. Its camera is fixed to the body, so the whole satellite has to turn between photos, which takes from 12 seconds to over a minute. Power allows at most 10 photos per orbit. Most requests are visible to several satellites but count only once, so the hard part is deciding who takes what.",
        approach:
          "The method, LR-DP, combines Lagrangian relaxation with dynamic programming. Planning the best sequence for one satellite is easy, so each satellite plans alone. When two satellites want the same target, that target gets a temporary price that makes it less attractive: the satellite with a good alternative switches and the other keeps it. This repeats, and the final schedule is built from the choices the satellites made most often. All methods ran on the same computer with the same time budget: 1 minute for an emergency re-plan and 5 minutes for a regular plan.",
        contributions: [
          "Formulated the problem and designed and implemented LR-DP",
          "Implemented the comparison methods: a Gurobi model and an ALNS heuristic",
          "Wrote an independent checker that tests every schedule against all the rules, with 79 automated tests in the repository",
        ],
        metrics: [
          { value: "0.14%", label: "Average gap to the upper bound after 5 minutes on one thread (ALNS 1.27%)", highlight: true },
          { value: "0.45%", label: "Average gap after 1 minute (ALNS 1.98%)" },
          { value: "9 / 9", label: "Test cases where LR-DP scored higher than ALNS, at both time budgets" },
          { value: "5 of 6", label: "One-day cases where Gurobi (8 threads) had no schedule after 1 minute" },
        ],
        sections: [
          {
            title: "One pass, three ways to choose",
            figure: {
              src: "/work/aeos-pass.png",
              alt: "Map of one satellite pass with 63 visible photo requests and three chosen sequences of 10 photos, scoring 60, 77 and 95 points",
              caption: "One real pass of about 6 minutes. The satellite sees 63 requests but can take 10 photos. Taking whatever comes next scores 60 points, taking the most important next target scores 77, and the best sequence for the whole pass scores 95. Map labels are in Korean.",
            },
          },
          {
            title: "Same time budget, three methods",
            body: "The gap is how far a schedule falls below the best score any schedule could reach (an upper bound, with start times on a 10-second grid). Averages are over six one-day test cases.",
            table: {
              headers: ["Method", "Gap after 1 min", "Gap after 5 min"],
              rows: [
                ["Gurobi (8 threads)", "No schedule on 5 of 6 days", "6.88%"],
                ["ALNS (1 thread)", "1.98%", "1.27%"],
                ["LR-DP (1 thread)", "0.45%", "0.14%"],
              ],
            },
          },
          {
            title: "Each test case",
            figure: {
              src: "/work/aeos-compare.png",
              alt: "Chart of the gap for each of six one-day test cases at the 1-minute and 5-minute budgets, with LR-DP below ALNS in every case",
              caption: "Each row is one day. Blue is LR-DP, orange is ALNS over 5 random seeds, and Gurobi's results are off the chart. Labels are in Korean.",
            },
          },
          {
            title: "What these numbers do not show",
            bullets: [
              "Given 20 minutes and 8 threads, Gurobi reaches a 0.08% gap, which is better than LR-DP's 0.14%. LR-DP's advantage is at short time budgets.",
              "Clouds and image downloads are not modeled.",
              "All tests use one public benchmark, EOS-Bench.",
            ],
          },
        ],
        lesson:
          "The general-purpose solver was not wrong, only late. Its model has about 13 million constraints and takes over 6 minutes just to build and simplify, so a method shaped around the problem's structure was the one that could answer inside a 1-minute re-plan.",
      },
    },
    {
      name: "Food Delivery Delay Prediction",
      description:
        "Late-delivery classification on ~15,000 orders with 90/10 class imbalance. Showed that a 90%-accuracy KNN had AUC 0.54 and caught almost no delays, and moved model selection to AUC and delayed-class F1.",
      highlight: "90% accuracy, AUC 0.54 · delayed-class F1 0.01",
      context: "Machine Learning course project",
      period: "Mar – Jun 2026",
      team: "Team of 2",
      role: "Model comparison, imbalance handling, features",
      slug: "food-delivery-delay",
      link: "https://github.com/glaubeleo-ruth/food-delivery-delay-prediction",
      skills: ["Python", "XGBoost", "Scikit-learn", "Pandas"],
      detail: {
        problem:
          "Of about 15,000 orders, only 9.5% were delayed. A KNN model reached 90% accuracy, yet its AUC was 0.54 and its delayed-class F1 was 0.01: it caught almost no delays.",
        contributions: [
          "Switched the evaluation from accuracy to AUC and delayed-class F1",
          "Handled imbalance with scale_pos_weight instead of resampling",
          "Engineered a traffic/weather stress score, peak-hour flags, and related features",
        ],
        metrics: [
          { value: "0.54", label: "AUC of the 90%-accuracy KNN" },
          { value: "0.01", label: "Delayed-class F1 of the same KNN", highlight: true },
          { value: "~15,000", label: "Orders, 9.5% delayed" },
        ],
        sections: [
          {
            title: "What these numbers do not show",
            body: "The XGBoost model's features included the actual and estimated delivery times, which nearly define a delay, so its high scores are not a fair estimate of predictive skill. The finding that holds is the KNN result: accuracy alone hid a model that missed almost every delay.",
          },
        ],
      },
    },
    {
      name: "Distribution Center Simulation",
      description:
        "Arena discrete-event model of a distribution center with closed-loop stock synchronization and AGV transporters. Found that transporters back up at the packing process (average of 16.4 waiting at the transporter call point) and proposed parallel packing stations and more transporters.",
      context: "System Simulation course project",
      period: "Sep – Dec 2025",
      team: "Team of 3",
      role: "Team lead",
      slug: "distribution-center-simulation",
      link: "https://github.com/glaubeleo-ruth/distribution-center-agv-simulation",
      skills: ["Arena", "Discrete-event simulation"],
      detail: {
        problem:
          "Small distribution centers move goods between docks, racks, and packing with a handful of automated guided vehicles (AGVs). When the fleet is too small for the workload, orders wait for a vehicle and lead time grows. The question was where the flow stalls first with a fleet of four.",
        approach:
          "We built a discrete-event model in Arena with four zones: inbound dock, storage racks, charging station, and outbound dock, joined by a network the AGVs travel on. A shared stock array keeps inbound and outbound in step: each order searches for a rack that holds the product, and waits and retries if none does. Dock ports and the main equipment are held and released so entities cannot pass through each other. The scenario had goods arriving every 3 minutes and orders every 2 minutes over a 4-hour run.",
        contributions: [
          "Led the 3-person team",
          "Identified the packing process as the main bottleneck from the queue statistics",
          "Proposed parallel packing stations and a larger AGV fleet as the next experiments",
        ],
        metrics: [
          { value: "16.4", label: "Average number waiting at the transporter call point (Request 3)", highlight: true },
          { value: "46", label: "Most waiting at that call point at one time" },
          { value: "12 min", label: "Longest recorded wait for a transporter there" },
          { value: "4", label: "AGVs in the fleet, with a 4×5 stock array for the racks" },
        ],
        sections: [
          {
            title: "Layout",
            figure: {
              src: "/work/dc-network.png",
              alt: "Floor plan of the simulated distribution center: a grid of AGV paths between storage racks, with a charging station on the left, inbound and outbound docks at the bottom, and the packing process at the top",
              caption: "The AGV network. Yellow lines are the paths between racks, docks, charging, and packing.",
            },
          },
          {
            title: "Where entities waited",
            table: {
              headers: ["Queue", "Average number waiting", "Most waiting", "Average wait", "Longest wait"],
              rows: [
                ["Request 3 (transporter call)", "16.40", "46", "1.8 min", "12.1 min"],
                ["Request 1 (transporter call)", "0.08", "1", "1.6 min", "5.6 min"],
                ["Wait for outbound port", "0.86", "1", "1.9 min", "6.5 min"],
                ["Wait for main equipment", "0.77", "1", "0.3 min", "3.9 min"],
                ["Inbound port", "0.74", "1", "0 min", "0 min"],
              ],
            },
          },
          {
            title: "Dashboard during the run",
            figure: {
              src: "/work/dc-dashboard.png",
              alt: "Simulation dashboard with stock levels for five products across the racks, the queue at the packing process over time, and the number of AGVs in use",
              caption: "Stock per rack (left), the packing queue over time (right), and AGV use (bottom). By the end of the run every AGV is tied up at packing.",
            },
          },
          {
            title: "What these numbers do not show",
            bullets: [
              "One replication only, so the report gives no confidence intervals.",
              "The fixes are proposals. Parallel packing stations and other fleet sizes were not simulated.",
              "No equipment failures or other exceptions are modeled.",
            ],
          },
        ],
        lesson:
          "The average wait at the call point was under 2 minutes, yet the queue there averaged 16.4 and reached 46. Waiting time is only recorded when an entity leaves the queue, so queue length was the measure that showed the backlog.",
      },
    },
  ],
  experience: [
    {
      company: "Seoul National University",
      title: "Undergraduate Researcher",
      dateRange: "Jun 2026 - Present",
      bullets: [
        "Undergraduate research in a university lab; details are not public",
      ],
    },
    {
      company: "Illinois Institute of Technology",
      title: "Undergraduate Research Intern (SURE) — Optimization",
      dateRange: "Jan 2026 - Feb 2026",
      bullets: [
        "Raised trip service rate from 35.3% to 64.6% and cut deadhead distance 74% (787 to 204 km) vs a nearest-vehicle baseline with a rolling-horizon MILP dispatcher",
        "Built a trip-level energy prediction model (Random Forest vs XGBoost, 5-fold CV; R² 0.989, MAPE 3.3%) on 9,473 simulated trips",
        "Ran a 135-scenario sensitivity analysis over fleet size, decision interval, objective weights, and temperature",
      ],
    },
    {
      company: "Soongsil University",
      title: "Team Lead — Distribution Center Simulation",
      dateRange: "Sep 2025 - Dec 2025",
      bullets: [
        "Led a 3-person team modeling distribution center throughput with discrete-event simulation (Arena)",
        "Identified the packing process as the primary bottleneck (average queue of 16.4) and proposed parallel packing stations and additional transporters",
      ],
    },
  ],
  education: [
    {
      school: "Soongsil University",
      degree: "B.S. Industrial Engineering",
      minor: "Double Major in AI Convergence",
      dateRange: "Mar 2022 - Feb 2028 (Expected)",
      achievements: [
        "Relevant coursework: Operations Research, Machine Learning, Multimodal Deep Learning, Advanced AI Mathematics, Simulation Modeling",
        "Probability & Statistics I·II, Data Structures, Computer Architecture, Operating Systems",
      ],
    },
  ],
};
