# Recruiter Portfolio Website Spec (`index.html`, `styles.css`, `script.js`)

## Sections to Build
1. **Hero & Navigation:**
   - Name: Alfred Chettiar | Title: Lead CAE Durability & Simulation Automation Engineer
   - Subtitle: 3.5+ Years R&D at Royal Enfield | M.Tech CAD/CAM (VIT Vellore) | Open to Pune, Mumbai & Bangalore
   - CTA Buttons: View Live ML Projects, Download Resume (`assets/Alfred_Chettiar_Resume.pdf`), GitHub (`https://github.com/AlfredChettiar`), LinkedIn (`https://linkedin.com/in/alfred-chettiar-0b3b53189`), Email (`alfred.chettiar@gmail.com`).
2. **Engineering Impact Metrics Strip:**
   - `12+` Standardized Durability DVPs (~60% Turnaround Time Reduction)
   - `1,000+` Virtual Geometries Evaluated via Physics-Guided ML Surrogates
   - `>90%` Virtual-to-Physical PSD Fatigue Test-Bench Correlation
   - `3x` Royal Enfield Trailblazer Award Winner (2024–2026)
3. **Featured AI & Simulation Projects Grid (Filterable by Domain):**
   - **Project 1 (In progress):** DVP Copilot: an LLM agent that turns a plain-English durability request into a checked, solved CalculiX run through typed tool calls, DVP retrieval and deterministic deck checks (`Python`, LLM tool calling, RAG, `CalculiX`, `Streamlit`). Overview with Problem / Method / Result and an architecture diagram; no results claimed until the request benchmark is run. (Replaces the FRAMED benchmark card.)
   - **Project 2 (Live):** Motorcycle frame weight optimization with PSD-based durability: DOE, surrogate models (MLS, RSM, RBF, Gaussian process) and an FE-verified optimum, rebuilt from SAE 2026-28-0207. Five figures on the main page; full write-up in `projects/psd-frame/README.md`. (Replaces the earlier RLD-to-PSD card.)
   - **Project 3 (In progress):** Mesh-to-stress field surrogate on the NAFEMS plate-with-hole benchmark (D1–D6): Transolver selected over MeshGraphNet; tuned 4-seed ensemble on 30 blind cases reaches field R² 0.9965 and 2.7 % mean peak-stress error, with a trust grade and HyperView export (`PyTorch`). Numbers come from `docs/results_blind_comparison.md` and `results/validation/` in `https://github.com/AlfredChettiar/3d-mesh-stress-gnn`; figures in `assets/stress-field/`. OptiStruct meshes are next. (Replaces the earlier GATv2 / pyNastran plan.)
   - **Enterprise Highlight:** Automated Multi-Tool CAE DVP Pipeline & Centralized Chassis Durability Hub (`Python`, `Tcl/Tk`, `OptiStruct`, `HyperMesh`, `CAEFatigue`).
4. **Publications & Credentials:**
   - SAE APAC 2026 (New Delhi): *"A Surrogate Modeling Approach for the Weight Optimization of a Two Wheeler Chassis with PSD Based Durability Validation"*
   - Journal Publications (2023): Nonlinear thermo-elastic stability & post-buckling of variable-stiffness composite beams (*Int. J. of Non-Linear Mechanics* & *J. of Reinforced Plastics and Composites*).
   - Education: M.Tech CAD/CAM, VIT Vellore (9.67 CGPA) | B.E. Mechanical, DBIT Mumbai (8.77 CGPA).
