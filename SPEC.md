# Recruiter Portfolio Website Spec (`index.html`, `styles.css`, `script.js`)

## Sections to Build
1. **Hero & Navigation:**
   - Name: Alfred Chettiar | Title: Lead CAE Durability & Simulation Automation Engineer
   - Subtitle: 3+ Years R&D at Royal Enfield | M.Tech CAD/CAM (VIT Vellore) | Open to Pune, Mumbai & Bangalore
   - CTA Buttons: View Live ML Projects, Download Resume (`assets/Alfred_Resume.pdf`), GitHub (`https://github.com/AlfredChettiar`), LinkedIn (`https://linkedin.com/in/alfred-chettiar-0b3b53189`), Email (`alfred.chettiar@gmail.com`).
2. **Engineering Impact Metrics Strip:**
   - `12+` Standardized Durability DVPs (~60% Turnaround Time Reduction)
   - `1,000+` Virtual Geometries Evaluated via Physics-Guided ML Surrogates
   - `>90%` Virtual-to-Physical PSD Fatigue Test-Bench Correlation
   - `3x` Royal Enfield Trailblazer Award Winner (2024–2026)
3. **Featured AI & Simulation Projects Grid (Filterable by Domain):**
   - **Project 1 (Built and benchmarked, v1.0.0):** DVP Copilot: an LLM agent that turns a plain-English durability request into a checked, solved CalculiX run through typed tool calls, DVP retrieval, code guardrails and deterministic deck checks, plus a Gaussian-process what-if screen (`Python`, LLM tool calling, MCP, `CalculiX`, scikit-learn). Headline numbers: Claude Sonnet 52/52 with guardrails; local qwen3:8b wrong load cases 11 → 1 over 104 runs. Source: `docs/progress/M4.md`, `M5.md` in the project repo. (Replaces the FRAMED benchmark card.)
   - **Project 2 (Live):** Motorcycle frame weight optimization with PSD-based durability: DOE, surrogate models (MLS, RSM, RBF, Gaussian process) and an FE-verified optimum, rebuilt from SAE 2026-28-0207. Five figures on the main page; full write-up in `projects/psd-frame/README.md`; code in `https://github.com/AlfredChettiar/psd-chassis-surrogate`. (Replaces the earlier RLD-to-PSD card.)
   - **Project 4 (In progress):** Mesh-to-stress field surrogate on the NAFEMS plate-with-hole benchmark (D1–D6): Transolver selected over MeshGraphNet; tuned 4-seed ensemble on 30 blind cases reaches field R² 0.9965 and 2.7 % mean peak-stress error, with a trust grade and HyperView export (`PyTorch`). Numbers come from `docs/results_blind_comparison.md` and `results/validation/` in `https://github.com/AlfredChettiar/mesh-stress-surrogate`; figures in `assets/stress-field/`. OptiStruct meshes are next. (Replaces the earlier GATv2 / pyNastran plan.)
   - **Project 3, Enterprise Highlight:** Automated Multi-Tool CAE DVP Pipeline & Centralized Chassis Durability Hub (`Python`, `Tcl/Tk`, `OptiStruct`, `HyperMesh`, `CAEFatigue`).
4. **Publications & Credentials:**
   - SAE APAC 2026 (New Delhi): *"A Surrogate Modeling Approach for the Weight Optimization of a Two Wheeler Chassis with PSD Based Durability Validation"*
   - Journal Publications (2023, 2024): Nonlinear thermo-elastic stability & post-buckling of variable-stiffness composite beams (*Int. J. of Non-Linear Mechanics* & *J. of Reinforced Plastics and Composites*).
   - Education: M.Tech CAD/CAM, VIT Vellore (9.67 CGPA) | B.E. Mechanical, DBIT Mumbai (8.77 CGPA).
