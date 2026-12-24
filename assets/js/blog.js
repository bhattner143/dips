// Blog posts data
const blogPosts = {
    'nvidia-robotics-day-2026': {
        title: 'NVIDIA Robotics Day 2026 — Embodied Intelligence at Imperial College London',
        date: 'February 11, 2026',
        body: `
            <p style="font-size:16px; color:#333; line-height:1.9;">
            On 11 February 2026, Imperial College London hosted <strong>NVIDIA Robotics Day 2026</strong> — a full-day
            symposium organised by the School of Convergence Science, Human and Artificial Intelligence. The event
            convened leading researchers from Imperial alongside engineers and scientists from NVIDIA to chart the
            frontiers of <strong>embodied intelligence</strong>: the convergence of perception, learning, simulation,
            and physical action that is redefining what robots can do in the real world.</p>

            <div class="blog-event-details">
                <span>📅 Wednesday 11 February 2026</span>
                <span>🕚 11:00 – 16:30 GMT</span>
                <span>📍 G16 Lecture Theatre, Sir Alexander Fleming Building</span>
                <span>🎟 Free admission</span>
            </div>

            <p>👉 <a href="https://www.imperial.ac.uk/events/204543/nvidia-robotics-day-2026/" target="_blank">
            Official Event Page</a></p>

            <!-- ═══════════════════════════════════════════════════════════ -->
            <!--  MORNING SESSION — Prof. Stephen James & Collaborators    -->
            <!-- ═══════════════════════════════════════════════════════════ -->

            <!-- ─── SECTION 1 — IMG_7684 (idx 0) ─── -->
            <h3 class="blog-section-title">1. Genima — Turning Robot Control into Image Generation</h3>
            <p>The symposium opened with a striking reframing of robot manipulation: what if a robot
            controller could simply <em>draw</em> the answer? <strong>Genima</strong>
            (Shridhar, Lo &amp; James, CoRL 2024) does exactly that — given the current camera
            observation, a diffusion model generates a <em>target image</em> depicting where objects
            should end up, and a low-level controller drives the robot to reach those targets.
            By casting control as image generation, Genima sidesteps the need for explicit
            action-space engineering.</p>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/nvidia-day-2026/jpg/IMG_7684.jpg" alt="Genima — Robotics Into an Image Generation Problem"
                     onclick="openLightbox('nvidia-robotics-day-2026', 0)" loading="lazy">
            </div>
            <p class="blog-caption">Opening slide: Framing robotic manipulation as an image generation problem (Shridhar, Lo &amp; James, CoRL 2024).</p>

            <div class="mermaid-container">
                <pre class="mermaid">
flowchart LR
    OBS["🤖 Current<br/>Observation"] --> DM["SD-Turbo<br/>+ ControlNet"]
    DM -->|draws| TGT["🎯 Target<br/>Image"]
    TGT --> CTRL["Low-Level<br/>Controller"]
    CTRL -->|executes| ACT["Robot<br/>Action"]
    ACT -.->|next frame| OBS
    style DM fill:#76b900,stroke:#333,color:#fff
    style CTRL fill:#0066cc,stroke:#333,color:#fff
                </pre>
            </div>

            <!-- ─── SECTION 2 — IMG_7685 (idx 1) ─── -->
            <h3 class="blog-section-title">2. An LLM-Powered Architecture for Perception &amp; Action</h3>
            <p>Next came an overview of a full-stack architecture for <strong>LLM-driven robotic control</strong>.
            The system fuses RGBD motion tracking, human state estimation (posture, gaze, actions),
            and SLAM-based scene understanding into a unified pipeline. Three LLM-powered assistants
            collaborate in sequence: an <em>Object Affordances Assistant</em> identifies what actions
            objects support, an <em>Action Generator</em> proposes the next action given the human's
            state and gaze, and an <em>Action Verification Assistant</em> validates the proposal
            before it reaches the motion planner.</p>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/nvidia-day-2026/jpg/IMG_7685.jpg" alt="LLM-based robotic control architecture"
                     onclick="openLightbox('nvidia-robotics-day-2026', 1)" loading="lazy">
            </div>
            <p class="blog-caption">A multi-assistant LLM architecture: RGBD perception → affordance reasoning → action generation → verification → motion planning.</p>

            <div class="mermaid-container">
                <pre class="mermaid">
flowchart TD
    W["🌐 World"] --> RGBD["RGBD Motion<br/>Tracking"]
    W --> RP["Robot's<br/>Perception (SLAM)"]
    RGBD --> H["Human State<br/>+ Gaze"]
    RP -->|detected objects| OA["Object Affordances<br/>Assistant (LLM)"]
    H --> AG["Action Generator<br/>Assistant (LLM)"]
    OA -->|affordances| AG
    AG -->|state, gaze,<br/>proposed action| AV["Action Verification<br/>Assistant (LLM)"]
    OA -->|affordances| AV
    AV -->|yes/no| MP["Motion<br/>Planner"]
    AG -->|actions| MP
    MP -->|trajectory| W
    style AG fill:#4285f4,stroke:#333,color:#fff
    style OA fill:#4285f4,stroke:#333,color:#fff
    style AV fill:#4285f4,stroke:#333,color:#fff
    style MP fill:#76b900,stroke:#333,color:#fff
                </pre>
            </div>

            <!-- ─── SECTION 3 — IMG_7686 (idx 2) ─── -->
            <h3 class="blog-section-title">3. Coarse-to-Fine Reinforcement Learning (CQN)</h3>
            <p>Prof. Stephen James then presented <strong>Coarse-to-Fine Reinforcement Learning</strong>
            (Seo, Uruc &amp; James, CoRL 2024), introducing <strong>CQN</strong> — a hierarchical method
            for continuous robot control. The key insight: rather than predicting a single continuous
            action value, CQN recursively subdivides the action space into discrete bins across
            multiple levels. At each level it selects the highest-Q bin and zooms in, achieving
            fine-grained precision without the sample inefficiency of purely continuous methods.</p>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/nvidia-day-2026/jpg/IMG_7686.jpg" alt="Coarse-to-Fine RL — Hierarchical Binning"
                     onclick="openLightbox('nvidia-robotics-day-2026', 2)" loading="lazy">
            </div>
            <p class="blog-caption">CQN: hierarchical action-space binning at 3 levels — progressively finer discretisation of the continuous action space.</p>

            <div class="mermaid-container">
                <pre class="mermaid">
flowchart TD
    L1["Level 1: 5 Coarse Bins<br/>[-1, 1]"] -->|"Q=0.78 → select [-0.2, 0.2]"| L2["Level 2: 5 Finer Bins<br/>[-0.2, 0.2]"]
    L2 -->|"Q=0.95 → select [-0.04, 0.04]"| L3["Level 3: 5 Finest Bins<br/>[-0.04, 0.04]"]
    L3 -->|"Q=0.99 → select"| ACT["Final Action: -0.016"]
    style L1 fill:#4285f4,stroke:#333,color:#fff
    style L2 fill:#34a853,stroke:#333,color:#fff
    style L3 fill:#f4a832,stroke:#333,color:#fff
    style ACT fill:#76b900,stroke:#333,color:#fff
                </pre>
            </div>

            <!-- ─── SECTION 4 — IMG_7687 (idx 3) + IMG_7688 (idx 4) ─── -->
            <h3 class="blog-section-title">4. In-Context Learning &amp; Robust Locomotion with FLAIR</h3>
            <p>The talk continued with <strong>in-context learning</strong> for robotics — a paradigm
            where a pretrained model receives a handful of demonstration trajectories as context and
            immediately generalises to new scenarios without fine-tuning. The model attends over a
            sequence of demonstration states to predict actions for the current state, enabling
            rapid deployment from just a few examples.</p>

            <p>Following this, the <strong>FLAIR</strong> framework demonstrated automatic compensation
            for external perturbations during robot locomotion. A mobile robot navigated while
            subjected to simulated wind; without FLAIR the robot drifted off course, while with
            FLAIR it maintained its planned trajectory — a critical capability for outdoor and
            industrial deployments.</p>

            <div class="blog-inline-images two-col">
                <img src="assets/media/dispatches/nvidia-day-2026/jpg/IMG_7687.jpg" alt="In-Context Learning for Robotics"
                     onclick="openLightbox('nvidia-robotics-day-2026', 3)" loading="lazy">
                <img src="assets/media/dispatches/nvidia-day-2026/jpg/IMG_7688.jpg" alt="FLAIR — Automatic Wind Perturbation Compensation"
                     onclick="openLightbox('nvidia-robotics-day-2026', 4)" loading="lazy">
            </div>
            <p class="blog-caption">Left: In-context learning from demo sequences — generalisation without fine-tuning. Right: FLAIR vs No FLAIR under simulated wind.</p>

            <div class="mermaid-container">
                <pre class="mermaid">
flowchart LR
    subgraph Context["📋 Demonstration Context"]
        D1["Demo 1<br/>States 1..L"]
        DN["Demo N<br/>States 1..L"]
    end
    CS["Current<br/>State"] --> TF["Transformer<br/>Policy"]
    Context --> TF
    TF --> P1["Action 1"]
    TF --> PT["Action T"]
    style TF fill:#76b900,stroke:#333,color:#fff
    style Context fill:#f0f8ff,stroke:#0066cc
                </pre>
            </div>

            <!-- ─── SECTION 5 — IMG_7689 (idx 5) + IMG_7690 (idx 6) ─── -->
            <h3 class="blog-section-title">5. Instant Policy &amp; the Full Genima Pipeline</h3>
            <p><strong>Instant Policy</strong> (Vosylius &amp; Johns, ICLR 2025) demonstrated
            real-time human-to-robot imitation: a person performs a task and the policy instantly
            replicates it on a Sawyer robot, with no explicit programming or re-training. This
            one-shot transfer from human demonstration to robot execution showcases how far
            few-shot imitation learning has come.</p>

            <p>The session then circled back to the full <strong>Genima pipeline</strong>, showing how
            SD-Turbo paired with ControlNet generates goal images that a low-level controller executes.
            The beauty of the approach lies in its modularity: the generative model handles high-level
            planning (what the scene should look like), while classical control handles low-level
            execution (how to get there).</p>

            <div class="blog-inline-images two-col">
                <img src="assets/media/dispatches/nvidia-day-2026/jpg/IMG_7689.jpg" alt="Instant Policy — Vosylius and Johns, ICLR 2025"
                     onclick="openLightbox('nvidia-robotics-day-2026', 5)" loading="lazy">
                <img src="assets/media/dispatches/nvidia-day-2026/jpg/IMG_7690.jpg" alt="Genima Pipeline — SD-Turbo + ControlNet"
                     onclick="openLightbox('nvidia-robotics-day-2026', 6)" loading="lazy">
            </div>
            <p class="blog-caption">Left: Instant Policy — real-time human-to-robot transfer on a Sawyer arm. Right: The complete Genima pipeline using SD-Turbo + ControlNet.</p>

            <!-- ─── SECTION 6 — IMG_7691 (idx 7) ─── -->
            <h3 class="blog-section-title">6. Real-World Validation: CQN in Action</h3>
            <p>Closing the morning session, Prof. James returned to <strong>CQN</strong> with
            compelling real-world results. Side-by-side comparisons on a drawer-opening task showed
            CQN significantly outperforming the <strong>DrQ-v2+</strong> baseline — achieving more
            consistent grasps, smoother trajectories, and higher success rates. The results validated
            that hierarchical coarse-to-fine discretisation translates from simulation to the real
            world with minimal performance degradation.</p>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/nvidia-day-2026/jpg/IMG_7691.jpg" alt="CQN vs DrQ-v2+ — Real-World Comparison"
                     onclick="openLightbox('nvidia-robotics-day-2026', 7)" loading="lazy">
            </div>
            <p class="blog-caption">CQN (left) vs DrQ-v2+ (right) on real-world drawer opening — CQN delivers more reliable grasps and smoother execution.</p>

            <!-- ═══════════════════════════════════════════════════════════ -->
            <!--  MIDDAY SESSION — NVIDIA                                  -->
            <!-- ═══════════════════════════════════════════════════════════ -->

            <!-- ─── SECTION 7 — IMG_7692 (idx 8) + IMG_7693 (idx 9) ─── -->
            <h3 class="blog-section-title">7. NVIDIA: Contact Physics &amp; Scaling Laws for Embodied AI</h3>
            <p>The midday NVIDIA session opened with their approach to <strong>contact simulation</strong> —
            the bedrock of physics-based robot training. Their key design principle: the physics solver
            should <em>not</em> need to know about geometry. A contact detection module finds overlapping
            pairs, identifies reaction points (position, normal direction, overlap depth, body references),
            and passes them to the solver as a flat list. Speculative contacts are created <em>before</em>
            actual overlap occurs, improving stability.</p>

            <p>This was immediately followed by a discussion of <strong>scaling laws</strong>: the observation
            that larger compute budgets, richer datasets, and bigger models reliably yield better
            performance. Long validated for LLMs and vision transformers, these laws are now being
            applied to robotics — suggesting that the same data-hungry, compute-intensive recipe
            can power the next generation of robot brains.</p>

            <div class="blog-inline-images two-col">
                <img src="assets/media/dispatches/nvidia-day-2026/jpg/IMG_7692.jpg" alt="NVIDIA — What is a Contact?"
                     onclick="openLightbox('nvidia-robotics-day-2026', 8)" loading="lazy">
                <img src="assets/media/dispatches/nvidia-day-2026/jpg/IMG_7693.jpg" alt="Scaling Laws for LLMs and Vision Transformers"
                     onclick="openLightbox('nvidia-robotics-day-2026', 9)" loading="lazy">
            </div>
            <p class="blog-caption">Left: NVIDIA's geometry-agnostic contact simulation. Right: Scaling laws — the foundation for embodied foundation models.</p>

            <div class="mermaid-container">
                <pre class="mermaid">
flowchart TD
    GEO["Geometry<br/>Representation"] --> CD["Contact<br/>Detection"]
    CD -->|"position, normal,<br/>overlap depth,<br/>body references"| CL["Contact<br/>Point List"]
    CL --> PS["Physics Solver<br/>(geometry-agnostic)"]
    PS --> DYN["Dynamics<br/>Update"]
    SC["Speculative<br/>Contacts"] -.->|"pre-overlap<br/>creation"| CL
    style CD fill:#76b900,stroke:#333,color:#fff
    style PS fill:#333,stroke:#76b900,color:#fff
                </pre>
            </div>

            <div class="mermaid-container">
                <pre class="mermaid">
graph LR
    A["Compute ↑"] --> D["Better Robot<br/>Performance"]
    B["Dataset Size ↑"] --> D
    C["Model Parameters ↑"] --> D
    D --> E["Foundation Models<br/>for Robotics"]
    E --> F["Sim-to-Real<br/>Transfer"]
    E --> G["Zero-Shot<br/>Generalisation"]
    E --> H["Multi-Task<br/>Learning"]
    style D fill:#76b900,stroke:#333,color:#fff
    style E fill:#333,stroke:#76b900,color:#fff
                </pre>
            </div>

            <!-- ─── SECTION 8 — IMG_7694 (idx 10) ─── -->
            <h3 class="blog-section-title">8. NVIDIA Research Ecosystem: Cosmos Policy, SONIC, DreamZero &amp; DreamGen</h3>
            <p>NVIDIA then mapped their broader research landscape for embodied AI,
            connecting four major threads of ongoing work:</p>
            <ul style="margin: 8px 0 16px 24px; color: #444; line-height: 1.8;">
                <li><strong>Cosmos Policy</strong> — world-model guided robot planning (arxiv 2601.16163)</li>
                <li><strong>SONIC</strong> — scalable open-domain navigation (arxiv 2511.07820)</li>
                <li><strong>DreamZero</strong> — dream-based robot policy learning without real data</li>
                <li><strong>DreamGen</strong> — generative world models for synthetic training data</li>
            </ul>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/nvidia-day-2026/jpg/IMG_7694.jpg" alt="NVIDIA Related Research — Cosmos, SONIC, DreamZero, DreamGen"
                     onclick="openLightbox('nvidia-robotics-day-2026', 10)" loading="lazy">
            </div>

            <div class="mermaid-container">
                <pre class="mermaid">
graph TB
    NV["NVIDIA Embodied AI<br/>Research Ecosystem"] --> CP["Cosmos Policy<br/>World-model guided<br/>robot planning"]
    NV --> SO["SONIC<br/>Scalable open-domain<br/>navigation"]
    NV --> DZ["DreamZero<br/>Dream-based robot<br/>policy learning"]
    NV --> DG["DreamGen<br/>Generative world<br/>models for training"]
    CP -->|"arxiv 2601.16163"| APP["Real-World<br/>Deployment"]
    SO -->|"arxiv 2511.07820"| APP
    DZ --> APP
    DG --> APP
    style NV fill:#76b900,stroke:#333,color:#fff
    style APP fill:#333,stroke:#76b900,color:#fff
                </pre>
            </div>

            <!-- ─── SECTION 9 — IMG_7695 (idx 11) + IMG_7696 (idx 12) + IMG_7697 (idx 13) + IMG_7698 (idx 14) ─── -->
            <h3 class="blog-section-title">9. NVIDIA Isaac for Healthcare — Surgical Robotics &amp; Simulation</h3>
            <p>A highlight of the NVIDIA session was <strong>Isaac for Healthcare</strong>, showcasing
            how the full NVIDIA stack — Omniverse, Isaac Sim, Cosmos, MONAI, and Holoscan — is being
            applied to train surgical robots. The pipeline combines digital twins with teleoperation,
            synthetic data generation, and both imitation and reinforcement learning to produce
            deployable AI policy models.</p>

            <div class="blog-inline-images two-col">
                <img src="assets/media/dispatches/nvidia-day-2026/jpg/IMG_7695.jpg" alt="Isaac for Healthcare architecture"
                     onclick="openLightbox('nvidia-robotics-day-2026', 11)" loading="lazy">
                <img src="assets/media/dispatches/nvidia-day-2026/jpg/IMG_7696.jpg" alt="Deformable Gaussian Splats with G-SHARP"
                     onclick="openLightbox('nvidia-robotics-day-2026', 12)" loading="lazy">
            </div>
            <p class="blog-caption">Left: NVIDIA Isaac for Healthcare — from digital twin to deployed surgical robot. Right: G-SHARP Gaussian splatting for surgical scene reconstruction.</p>

            <div class="mermaid-container">
                <pre class="mermaid">
flowchart LR
    subgraph Inputs["Inputs"]
        R["🤖 Robot"]
        S["📡 Sensor"]
        AN["🫀 Anatomy"]
    end
    Inputs --> DT["Digital Twin &<br/>Teleoperation<br/>(Omniverse)"]
    DT --> HD["Human<br/>Demonstration"]
    DT --> SDG["Synthetic Data<br/>Generation"]
    HD --> IL["Imitation<br/>Learning<br/>(Isaac)"]
    SDG --> RL["Reinforcement<br/>Learning<br/>(Cosmos)"]
    IL --> PM["AI Policy<br/>Model"]
    RL --> PM
    PM --> DEP["Deployed<br/>Surgical Robot<br/>(Holoscan)"]
    style DT fill:#76b900,stroke:#333,color:#fff
    style PM fill:#333,stroke:#76b900,color:#fff
    style DEP fill:#0066cc,stroke:#333,color:#fff
                </pre>
            </div>

            <p>Two breakthrough results followed in rapid succession:</p>
            <ul style="margin: 8px 0 16px 24px; color: #444; line-height: 1.8;">
                <li><strong>Deformable Gaussian Splats with G-SHARP</strong> — real-world surgical scenes
                reconstructed in under 2 minutes using a commercially usable Gaussian splatting engine,
                with inference at 30 fps. This enables real-to-sim transfer where Gaussians model tissue dynamics.</li>
                <li><strong>SDG: Data Augmentation via Controllable World Generation</strong> — using Cosmos-transfer1
                to generate diverse synthetic training data from simulator outputs.</li>
                <li><strong>Cosmos Transfer 2.5</strong> — integration with surgical simulators to achieve
                photorealistic simulation, producing 720p surgical videos at ~2 fps by training on real
                surgical datasets and extracting depth/instance segmentations.</li>
            </ul>

            <div class="blog-inline-images two-col">
                <img src="assets/media/dispatches/nvidia-day-2026/jpg/IMG_7697.jpg" alt="SDG: Data Augmentation via World Generation"
                     onclick="openLightbox('nvidia-robotics-day-2026', 13)" loading="lazy">
                <img src="assets/media/dispatches/nvidia-day-2026/jpg/IMG_7698.jpg" alt="Cosmos Transfer 2.5 with Surgical Simulators"
                     onclick="openLightbox('nvidia-robotics-day-2026', 14)" loading="lazy">
            </div>
            <p class="blog-caption">Left: Synthetic data generation with Cosmos-transfer1. Right: Cosmos Transfer 2.5 — photorealistic surgical simulation at 720p.</p>

            <!-- ═══════════════════════════════════════════════════════════ -->
            <!--  AFTERNOON SESSION — Brain & Behaviour Lab                -->
            <!-- ═══════════════════════════════════════════════════════════ -->

            <!-- ─── SECTION 10 — IMG_7699 (idx 15) + IMG_7700 (idx 16) + IMG_7701 (idx 17) ─── -->
            <h3 class="blog-section-title">10. Action Grammars, LLM Affordances &amp; the Scaling Challenge</h3>
            <p>The afternoon shifted to the <strong>Brain &amp; Behaviour Lab</strong> (Imperial), which
            presented work on bridging LLMs with physical robot control. Their framework decomposes
            natural human behaviour into formal <strong>action-grammars</strong> — structured rules
            of action sequences (Pick, Pour, Mix, Place) — and uses LLM-powered assistants for
            object affordance detection, action generation, and action verification before passing
            commands to a motion planner.</p>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/nvidia-day-2026/jpg/IMG_7699.jpg" alt="Natural human behavior has action-grammars"
                     onclick="openLightbox('nvidia-robotics-day-2026', 15)" loading="lazy">
            </div>
            <p class="blog-caption">Action grammars: decomposing natural human behaviour into structured, composable action sequences.</p>

            <p>The detailed architecture showed how LLM-based affordance reasoning connects perception
            to action: RGBD motion tracking feeds human state and gaze information to an Action Generator,
            while Robot Perception (SLAM) feeds detected objects to an Object Affordances assistant.
            An Action Verification step validates proposals before execution.</p>

            <div class="blog-inline-images two-col">
                <img src="assets/media/dispatches/nvidia-day-2026/jpg/IMG_7700.jpg" alt="LLM Affordances Architecture"
                     onclick="openLightbox('nvidia-robotics-day-2026', 16)" loading="lazy">
                <img src="assets/media/dispatches/nvidia-day-2026/jpg/IMG_7701.jpg" alt="LLMs work well in lab but scaling is a challenge"
                     onclick="openLightbox('nvidia-robotics-day-2026', 17)" loading="lazy">
            </div>
            <p class="blog-caption">Left: Full LLM affordance pipeline with GPT-4o. Right: The scaling challenge — LLMs work well in the lab, but robust scaling to diverse real-world environments remains an open problem.</p>

            <p>The key finding was candid and important: <em>LLMs work well in lab settings but scaling
            remains a fundamental challenge</em>. The system demonstrated real-time pick-and-pour tasks
            using GPT-4o for affordance reasoning, but transitioning to unstructured, diverse environments
            exposed the limits of current approaches.</p>

            <!-- ─── SECTION 11 — IMG_7702 (idx 18) + IMG_7705 (idx 21) ─── -->
            <h3 class="blog-section-title">11. Ongoing Frontiers: Egocentric Understanding &amp; Learning 1,000 Tasks</h3>
            <p>The closing talks highlighted <strong>ongoing work</strong> on action prediction and
            egocentric video understanding, using the <strong>HD-Epic dataset</strong> with a
            <strong>DAM (Describe Anything Model)</strong> visual backbone. Preliminary results
            showed promising action classification from 20-second memory windows of egocentric video,
            demonstrating the potential for robots to understand and predict human intent from
            first-person perspectives.</p>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/nvidia-day-2026/jpg/IMG_7702.jpg" alt="Ongoing work — HD-Epic dataset results"
                     onclick="openLightbox('nvidia-robotics-day-2026', 18)" loading="lazy">
            </div>
            <p class="blog-caption">Preliminary results: action prediction using DAM backbone on the HD-Epic egocentric video dataset.</p>

            <p>Perhaps the most ambitious result of the day came from the concluding presentation:
            <strong>"Learning a Thousand Tasks in a Day"</strong>
            (Dreczkowski, Vitiello, Vosylius &amp; Johns, <em>Science Robotics</em> 2025). Using just
            <strong>17 hours of data collection</strong>, a single robot learned <strong>1,000 different tasks</strong>
            across 402 real-world objects and 31 different skills — with only 1 demonstration per task.
            This unprecedented efficiency points toward a future where robots can be deployed and
            retrained in hours, not months.</p>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/nvidia-day-2026/jpg/IMG_7705.jpg" alt="Science Robotics — Learning 1000 Tasks in a Day"
                     onclick="openLightbox('nvidia-robotics-day-2026', 21)" loading="lazy">
            </div>
            <p class="blog-caption">Featured on the cover of Science Robotics — 1,000 tasks, 402 objects, 17 hours of data collection.</p>

            <!-- ─── SECTION 12: OVERALL ARCHITECTURE ─── -->
            <h3 class="blog-section-title">12. The Emerging Architecture of Embodied Intelligence</h3>
            <p>Stepping back, the talks collectively painted a coherent architectural picture of where
            embodied AI is heading. The following diagram synthesises the key themes from the symposium
            into a unified view of the modern embodied intelligence stack:</p>

            <div class="mermaid-container">
                <pre class="mermaid">
flowchart TB
    subgraph Foundation["🧠 Foundation Layer"]
        SL["Scaling Laws"]
        FM["Foundation Models<br/>(LLMs, VLMs, Diffusion)"]
        SL --> FM
    end
    subgraph Simulation["🖥️ Simulation Layer (NVIDIA)"]
        OV["Omniverse /<br/>Isaac Sim"]
        CS["Cosmos World<br/>Models"]
        PH["PhysX Contact<br/>Simulation"]
    end
    subgraph Learning["📚 Learning Layer"]
        IL["Imitation<br/>Learning"]
        RL["Reinforcement<br/>Learning (CQN)"]
        ICL["In-Context<br/>Learning"]
        GEN["Generative Control<br/>(Genima)"]
    end
    subgraph Deployment["🤖 Deployment Layer"]
        MAN["Manipulation<br/>(1000 tasks/day)"]
        SUR["Surgical<br/>Robotics"]
        LOC["Robust<br/>Locomotion (FLAIR)"]
        HRI["Human-Robot<br/>Interaction"]
    end
    Foundation --> Learning
    Simulation --> Learning
    Learning --> Deployment
    style Foundation fill:#f0f8ff,stroke:#0066cc
    style Simulation fill:#1a1a2e,stroke:#76b900,color:#fff
    style Learning fill:#f5f5f5,stroke:#333
    style Deployment fill:#e8f5e9,stroke:#34a853
                </pre>
            </div>

            <!-- ─── CLOSING ─── -->
            <h3 class="blog-section-title">Closing Remarks</h3>
            <p>NVIDIA Robotics Day 2026 reinforced a clear thesis: the tools for building truly
            intelligent robots — foundation models, high-fidelity simulation, and scalable learning
            algorithms — are converging. The gap between simulated and real-world performance is
            narrowing, the number of tasks a single robot can learn is exploding, and the
            infrastructure (Omniverse, Isaac, Cosmos) is maturing into a production-grade platform.
            For researchers at Imperial and beyond, the message was unmistakable: <em>the era of
            embodied intelligence is no longer approaching — it has arrived</em>.</p>

            <p style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #e0e0e0; color: #888; font-size: 13px;">
            <em>Written by Dr. Dipankar Bhattacharya. Photos taken during the symposium at Imperial College London.</em></p>
        `,
        photos: [
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7684.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7685.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7686.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7687.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7688.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7689.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7690.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7691.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7692.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7693.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7694.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7695.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7696.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7697.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7698.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7699.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7700.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7701.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7702.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7703.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7704.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7705.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7707.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7708.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7709.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7710.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7711.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7712.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7713.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7714.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7715.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7716.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7717.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7718.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7719.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7720.jpg',
            'assets/media/dispatches/nvidia-day-2026/jpg/IMG_7721.jpg'
        ]
    },
    'eta-london-2026': {
        title: 'European Talent Academy 2026 — London Session, Imperial College London',
        date: 'March 18–20, 2026',
        body: `
            <p style="font-size:16px; color:#333; line-height:1.9;">
            Excited to be a part of the highly competitive <strong>European Talent Academy (ETA) 2026</strong>,
            London session (March 18–20, 2026) at <strong>Imperial College London</strong>.
            Over three inspiring days, we had the chance to connect with fellow early-career researchers
            from across Europe, exchange ideas, and explore how interdisciplinary collaboration can help
            address major societal challenges.</p>

            <div class="blog-event-details">
                <span>📅 March 18–20, 2026</span>
                <span>📍 Imperial College London (South Kensington &amp; White City)</span>
                <span>🤝 ETA Cohort — Imperial, TUM &amp; PoliMi</span>
            </div>

            <p>👉 <a href="https://www.imperial.ac.uk/admin-services/international-relations/european-talent-academy/" target="_blank">
            Official ETA Programme Page</a></p>

            <h3 class="blog-section-title">Day 1 — Guided Tour of South Kensington</h3>
            <p>The session began with a guided tour of South Kensington, offering a great introduction to
            Imperial's historic surroundings and a chance to get to know the cohort in a more informal setting.
            Walking past the Royal Albert Hall and the Albert Memorial provided a memorable backdrop
            for the start of what would be an intensive and rewarding three days.</p>

            <div class="blog-inline-images two-col">
                <img src="assets/media/dispatches/eta/London/1774608437336.jpeg" alt="Royal Albert Hall, South Kensington"
                     onclick="openLightbox('eta-london-2026', 1)" loading="lazy">
                <img src="assets/media/dispatches/eta/London/1774608450894.jpeg" alt="Albert Memorial, South Kensington"
                     onclick="openLightbox('eta-london-2026', 3)" loading="lazy">
            </div>
            <p class="blog-caption">South Kensington neighbourhood: Royal Albert Hall and the Albert Memorial — landmarks that frame Imperial College London.</p>

            <h3 class="blog-section-title">Day 2 — Sessions at White City Campus</h3>
            <p>Day 2 was packed with engaging sessions at White City Campus — from programme introductions
            and alumni insights to research pitches, collaboration meetings, and group discussions.
            It was especially valuable to hear the breadth of research interests in the room and begin
            identifying common themes and opportunities for future collaboration.</p>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/eta/London/1774608437192.jpeg" alt="Collaboration sessions at White City Campus"
                     onclick="openLightbox('eta-london-2026', 0)" loading="lazy">
            </div>
            <p class="blog-caption">Round 1 collaboration meetings at White City Campus — early-career researchers pitching and connecting across disciplines.</p>

            <h3 class="blog-section-title">Day 3 — Teamwork, Self-Awareness &amp; DiSC</h3>
            <p>Day 3 focused on teamwork and self-awareness, including a session on <strong>DiSC personality analysis</strong>.
            DiSC is a framework that helps individuals better understand their working and communication styles
            across four broad tendencies — <strong>D</strong>ominance, <strong>I</strong>nfluence,
            <strong>S</strong>teadiness, and <strong>C</strong>onscientiousness.
            It was a useful reminder that strong collaboration is not only about expertise, but also about
            understanding how people interact, contribute, and work best together.</p>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/eta/London/1774608440016.jpeg" alt="ETA 2026 London cohort group photo"
                     onclick="openLightbox('eta-london-2026', 2)" loading="lazy">
            </div>
            <p class="blog-caption">The ETA 2026 London cohort — early-career researchers from Imperial, TUM, and PoliMi gathered at White City Campus.</p>

            <h3 class="blog-section-title">Looking Ahead — Munich &amp; Milan</h3>
            <p>Grateful to be part of a programme that brings together young researchers to build connections,
            strengthen professional skills, and lay the groundwork for future interdisciplinary projects.
            The journey continued with the
            <a href="#" onclick="openBlogOverlay('eta-munich-2026'); return false;">Munich session</a>
            in June 2026 and closed with the
            <a href="#" onclick="openBlogOverlay('eta-milan-2026'); return false;">Milan retreat at PoliMi</a>
            in October 2026.</p>

            <p style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #e0e0e0; color: #888; font-size: 13px;">
            <em>Written by Dr. Dipankar Bhattacharya. Photos taken during the ETA 2026 London session.</em></p>
        `,
        photos: [
            'assets/media/dispatches/eta/London/1774608437192.jpeg',
            'assets/media/dispatches/eta/London/1774608437336.jpeg',
            'assets/media/dispatches/eta/London/1774608440016.jpeg',
            'assets/media/dispatches/eta/London/1774608450894.jpeg'
        ]
    },
    'eta-munich-2026': {
        title: 'European Talent Academy 2026 — Munich Session, Technical University of Munich',
        date: 'June 16–18, 2026',
        body: `
            <p style="font-size:16px; color:#333; line-height:1.9;">
            Three days in Munich for the second in-person session of the
            <strong>European Talent Academy (ETA) 2026</strong> (June 16–18, 2026) at the
            <strong>Technical University of Munich (TUM)</strong>.
            The cohort from Imperial College London, Politecnico di Milano, and TUM came together around the theme
            <em>Smarter and healthier cities on a changing planet</em> — building cross-European collaborations
            among early-career researchers through workshops, grant training, and team-based proposal development.</p>

            <div class="blog-event-details">
                <span>📅 June 16–18, 2026</span>
                <span>📍 TUM — Vorhoelzer Forum &amp; Faculty Club, Munich</span>
                <span>🤝 ETA Cohort — Imperial, TUM &amp; PoliMi</span>
            </div>

            <p>👉 <a href="https://www.imperial.ac.uk/admin-services/international-relations/european-talent-academy/" target="_blank">
            Official ETA Programme Page</a></p>

            <h3 class="blog-section-title">Day 1 — Welcome, Old Town &amp; Bavarian Networking</h3>
            <p>Day 1 opened with welcome and introductions at the <strong>Vorhoelzer Forum</strong> and
            <strong>Faculty Club, TUM</strong>, followed by a walking tour of Munich's old town starting at
            <strong>Odeonsplatz</strong>. The evening brought Bavarian Kegeln at
            <strong>Wirtshaus Hohenwart</strong> and dinner at <strong>Park Café</strong> — a great way to
            reconnect with the cohort and meet colleagues from across Imperial, TUM, and PoliMi in a more
            informal setting.</p>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/eta/London/Munich/a763582c-c550-4262-9a66-c53b734940de.jpg" alt="ETA 2026 Munich cohort at TUM"
                     onclick="openLightbox('eta-munich-2026', 0)" loading="lazy">
            </div>
            <p class="blog-caption">The ETA 2026 Munich cohort at the Technical University of Munich (TUM).</p>

            <div class="blog-inline-images two-col">
                <img src="assets/media/dispatches/eta/London/Munich/IMG_8902.jpeg" alt="Munich old town walking tour"
                     onclick="openLightbox('eta-munich-2026', 1)" loading="lazy">
                <img src="assets/media/dispatches/eta/London/Munich/IMG_8903.jpeg" alt="Frauenkirche towers, Munich"
                     onclick="openLightbox('eta-munich-2026', 2)" loading="lazy">
            </div>
            <p class="blog-caption">Walking tour of Munich's old town — Frauenkirche towers in the distance.</p>

            <div class="blog-inline-images two-col">
                <img src="assets/media/dispatches/eta/London/Munich/2a6f5fc1-933c-4e7a-92a4-0947d0b8339e.jpg" alt="ETA cohort networking dinner, Munich"
                     onclick="openLightbox('eta-munich-2026', 3)" loading="lazy">
                <img src="assets/media/dispatches/eta/London/Munich/IMG_8877.jpeg" alt="Park Café dinner, Munich"
                     onclick="openLightbox('eta-munich-2026', 4)" loading="lazy">
            </div>
            <p class="blog-caption">Networking dinner at Park Café and an outdoor beer-garden gathering with the ETA cohort.</p>

            <div class="blog-inline-images three-col">
                <img src="assets/media/dispatches/eta/London/Munich/IMG_8875.jpeg" alt="Bavarian appetizers, Munich"
                     onclick="openLightbox('eta-munich-2026', 5)" loading="lazy">
                <img src="assets/media/dispatches/eta/London/Munich/IMG_8878.jpeg" alt="Pretzel and beer, Munich"
                     onclick="openLightbox('eta-munich-2026', 6)" loading="lazy">
                <img src="assets/media/dispatches/eta/London/Munich/IMG_8879.jpeg" alt="Schnitzel at Hofbräuhaus, Munich"
                     onclick="openLightbox('eta-munich-2026', 7)" loading="lazy">
            </div>

            <h3 class="blog-section-title">Day 2 — Grant-Writing Workshop &amp; Team Proposals</h3>
            <p>Day 2 was led by <strong>Judy Mielke</strong> (scientifyRESEARCH) in a hands-on
            <strong>Grant-Writing Workshop</strong>. We worked through developing a research vision
            (what, why, how, who, and why now), adopting a funder's perspective, turning strategy into text,
            and drafting abstracts. The practical highlight was delivering <strong>3-minute pitches</strong>
            with peer feedback and developing <strong>joint proposals</strong> within our cohort teams.</p>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/eta/London/Munich/3bae267c-1829-4e63-bab2-d4bac1dc6fbf.jpg" alt="Grant-writing workshop at ETA Munich 2026"
                     onclick="openLightbox('eta-munich-2026', 8)" loading="lazy">
            </div>
            <p class="blog-caption">Grant-writing workshop led by Judy Mielke (scientifyRESEARCH) — developing research vision and funder-ready abstracts.</p>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/eta/London/Munich/806f6585-bbf6-450e-8030-db65b37512e8.jpg" alt="ETA team proposal development session"
                     onclick="openLightbox('eta-munich-2026', 9)" loading="lazy">
            </div>
            <p class="blog-caption">Team-based joint proposal development — my cohort team included Angela Casarella, Simone Mentasti, Nicolò Botteghi, Sandra Rojas, and Simone Perottoni.</p>

            <h3 class="blog-section-title">Day 3 — Future Vision, Leadership &amp; Academic Careers</h3>
            <p>Day 3 focused on career development and visibility. <strong>Inês P. Perpétuo, PhD</strong> (Imperial)
            led a session on future leadership, professional narrative, and researcher findability.
            <strong>Dr. Thomas Alcock</strong> (TUM) discussed navigating academia, mobility, and competitive funding,
            and <strong>Prof. Anna Dowbaj</strong> (TUM) shared insights on the career path from PhD to Principal Investigator.</p>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/eta/London/Munich/IMG_8911.jpeg" alt="Dr Thomas Alcock on academic careers, ETA Munich 2026"
                     onclick="openLightbox('eta-munich-2026', 10)" loading="lazy">
            </div>
            <p class="blog-caption">Dr. Thomas Alcock (TUM) — "Why did I choose an academic career?" session on Day 3.</p>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/eta/London/Munich/IMG_8904.jpeg" alt="Munich street view, ETA 2026"
                     onclick="openLightbox('eta-munich-2026', 11)" loading="lazy">
            </div>

            <h3 class="blog-section-title">Looking Ahead — Milan &amp; Beyond</h3>
            <p>Grateful to the organising team — Bettina Burger, Iris Figliolia, Inês P. Perpétuo, Judy Mielke,
            and Jennifer Borzomì — and to my cohort teammates for three intensive and rewarding days in Munich.
            The final retreat followed in
            <a href="#" onclick="openBlogOverlay('eta-milan-2026'); return false;">Milan at Politecnico di Milano</a>
            (October 2026) — see also the
            <a href="#" onclick="openBlogOverlay('eta-london-2026'); return false;">London session</a>.</p>

            <p style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #e0e0e0; color: #888; font-size: 13px;">
            <em>Written by Dr. Dipankar Bhattacharya. Photos taken during the ETA 2026 Munich session.</em></p>
        `,
        photos: [
            'assets/media/dispatches/eta/London/Munich/a763582c-c550-4262-9a66-c53b734940de.jpg',
            'assets/media/dispatches/eta/London/Munich/IMG_8902.jpeg',
            'assets/media/dispatches/eta/London/Munich/IMG_8903.jpeg',
            'assets/media/dispatches/eta/London/Munich/2a6f5fc1-933c-4e7a-92a4-0947d0b8339e.jpg',
            'assets/media/dispatches/eta/London/Munich/IMG_8877.jpeg',
            'assets/media/dispatches/eta/London/Munich/IMG_8875.jpeg',
            'assets/media/dispatches/eta/London/Munich/IMG_8878.jpeg',
            'assets/media/dispatches/eta/London/Munich/IMG_8879.jpeg',
            'assets/media/dispatches/eta/London/Munich/3bae267c-1829-4e63-bab2-d4bac1dc6fbf.jpg',
            'assets/media/dispatches/eta/London/Munich/806f6585-bbf6-450e-8030-db65b37512e8.jpg',
            'assets/media/dispatches/eta/London/Munich/IMG_8911.jpeg',
            'assets/media/dispatches/eta/London/Munich/IMG_8904.jpeg'
        ]
    },

    'imperial-lates-robots-2026': {
        title: 'Imperial Lates: Robots — What My Robot Taught Me About Being Human',
        date: 'October 29, 2026',
        body: `
            <p style="font-size:16px; color:#333; line-height:1.9;">
            What has building a robot taught you about being human?
            That was the question we sat with at <strong>Imperial Lates: Robots</strong> last Thursday —
            and it stayed with me.</p>

            <div class="blog-event-details">
                <span>📅 Thursday 29 October 2026</span>
                <span>🕕 18:00–21:00</span>
                <span>📍 Imperial College London · Exhibition Road</span>
                <span>🎟 Free public engagement · 18+</span>
            </div>

            <p>👉 <a href="https://www.imperial.ac.uk/be-inspired/lates/" target="_blank">
            Official Imperial Lates page</a></p>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/imperial-lates-2026/web/IMG_1050.jpg" alt="Imperial Lates Robots entrance boards on Exhibition Road"
                     onclick="openLightbox('imperial-lates-robots-2026', 3)" loading="lazy">
            </div>
            <p class="blog-caption">Evening on Exhibition Road — Imperial Lates: Robots sandwich boards at the Main Entrance.</p>

            <h3 class="blog-section-title">Booth #4 — Building intelligence into the body</h3>
            <p>Earlier in the evening, Morph Lab (Dyson School of Design Engineering) ran
            <strong>booth #4</strong> in the City &amp; Guilds Building foyer.
            Visitors tried our hands-on <strong>ball-and-cup challenge</strong>: tune your arm to keep the ball
            steady when a surprise “brake” hits — plus goat-hoof robotic feet demos from the Morph Lab kit.
            Watching people retune their arms in real time was the same idea as the panel, lived rather than lectured.</p>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/imperial-lates-2026/web/IMG_9001.jpg" alt="Morph Lab booth at Imperial Lates — ball-and-cup demo crowd"
                     onclick="openLightbox('imperial-lates-robots-2026', 2)" loading="lazy">
            </div>
            <p class="blog-caption">Booth #4 — hands-on energy around the ball-and-cup table in the City &amp; Guilds foyer.</p>

            <div class="blog-inline-images two-col">
                <img src="assets/media/dispatches/imperial-lates-2026/web/IMG_8998.jpg" alt="Morph Lab stand detail at Imperial Lates"
                     onclick="openLightbox('imperial-lates-robots-2026', 7)" loading="lazy">
                <img src="assets/media/dispatches/imperial-lates-2026/web/IMG_9006.jpg" alt="Visitors at the Morph Lab Imperial Lates booth"
                     onclick="openLightbox('imperial-lates-robots-2026', 5)" loading="lazy">
            </div>
            <p class="blog-caption">Stand details and visitors exploring Morph Lab demos.</p>

            <div class="blog-inline-images">
                <video controls playsinline preload="metadata" poster="assets/media/dispatches/imperial-lates-2026/web/IMG_9001.jpg">
                    <source src="assets/media/dispatches/imperial-lates-2026/web/IMG_9004.mp4" type="video/mp4">
                    Your browser does not support the video tag.
                </video>
            </div>
            <p class="blog-caption">Short clip from the Morph Lab booth during Imperial Lates: Robots.</p>

            <h3 class="blog-section-title">Panel — What my robot taught me about being human</h3>
            <p>I was invited to speak on the evening panel. At 20:00 in Lecture Theatre 200 I joined
            <strong>Prof. Thrishantha Nanayakkara</strong> and <strong>Chris Kalogroulis</strong>
            from Morph Lab for <em>What My Robot Taught Me About Being Human</em>,
            hosted by <strong>Rachel Wheeley</strong>.</p>
            <p>We talked about intelligence beyond the brain: how much of what we call “us” lives in the body,
            in movement, and in our coupling with the environment. Thrish brought themes from
            <em>Ghost Circuits</em>. Chris spoke about morphological intelligence through goat-hoof robotic feet.
            I shared how learning a new movement — like riding a bicycle — often begins with stiffness, and how a
            wearable robot might act less like a machine that moves for you, and more like a physical coach that
            helps you learn, then fades away.</p>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/imperial-lates-2026/web/IMG_9018.jpg" alt="Panel What my robot taught me about being human — Imperial Lates"
                     onclick="openLightbox('imperial-lates-robots-2026', 0)" loading="lazy">
            </div>
            <p class="blog-caption">Panel in LT200: Rachel Wheeley with Thrishantha Nanayakkara, Dipankar Bhattacharya, and Chris Kalogroulis (Morph Lab).</p>

            <div class="blog-inline-images two-col">
                <img src="assets/media/dispatches/imperial-lates-2026/web/IMG_9013.jpg" alt="Closer view of the Imperial Lates robots panel"
                     onclick="openLightbox('imperial-lates-robots-2026', 1)" loading="lazy">
                <img src="assets/media/dispatches/imperial-lates-2026/web/IMG_9015.jpg" alt="Imperial Lates panel discussion in LT200"
                     onclick="openLightbox('imperial-lates-robots-2026', 6)" loading="lazy">
            </div>
            <p class="blog-caption">On stage — Ghost Circuits, morphological intelligence, and robots that coach rather than replace.</p>

            <h3 class="blog-section-title">Thanks</h3>
            <p>Imperial Lates is free public engagement at its best — curious adults, sharp questions, and research
            that becomes a conversation. Huge thanks to <strong>James Romero</strong>, <strong>Mimmi Mårtensson</strong>
            and the Societal Engagement team, Rachel for hosting, Thrish and Chris, and everyone who stopped by the
            stand or asked a question in the theatre.</p>
            <p>If you came — thank you. If you missed it — follow
            <a href="https://www.imperial.ac.uk/be-inspired/lates/" target="_blank">#ImperialLates</a> for the next one.</p>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/imperial-lates-2026/web/IMG_8995.jpg" alt="Imperial Lates Robots atmosphere"
                     onclick="openLightbox('imperial-lates-robots-2026', 4)" loading="lazy">
            </div>
            <p class="blog-caption">Atmosphere from the evening — robots, demos, and conversations across campus.</p>

            <p style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #e0e0e0; color: #888; font-size: 13px;">
            <em>Written by Dr. Dipankar Bhattacharya. Photos and video from Imperial Lates: Robots, 29 October 2026.</em></p>
        `,
        photos: [
            'assets/media/dispatches/imperial-lates-2026/web/IMG_9018.jpg',
            'assets/media/dispatches/imperial-lates-2026/web/IMG_9013.jpg',
            'assets/media/dispatches/imperial-lates-2026/web/IMG_9001.jpg',
            'assets/media/dispatches/imperial-lates-2026/web/IMG_1050.jpg',
            'assets/media/dispatches/imperial-lates-2026/web/IMG_8995.jpg',
            'assets/media/dispatches/imperial-lates-2026/web/IMG_9006.jpg',
            'assets/media/dispatches/imperial-lates-2026/web/IMG_9015.jpg',
            'assets/media/dispatches/imperial-lates-2026/web/IMG_8998.jpg'
        ]
    },

    'eta-milan-2026': {
        title: 'European Talent Academy 2026 — Milan Session, Politecnico di Milano',
        date: 'October 6–8, 2026',
        body: `
            <p style="font-size:16px; color:#333; line-height:1.9;">
            Three days in Milan for the final in-person retreat of the
            <strong>European Talent Academy (ETA) 2026</strong> (October 6–8, 2026) at
            <strong>Politecnico di Milano</strong> — Campus Leonardo.
            After <a href="#" onclick="openBlogOverlay('eta-london-2026'); return false;">London</a>
            and <a href="#" onclick="openBlogOverlay('eta-munich-2026'); return false;">Munich</a>,
            this was the moment to turn cohort ideas into concrete research pitches, get mentor feedback,
            and celebrate a collaboration that had grown into a real team.</p>

            <div class="blog-event-details">
                <span>📅 October 6–8, 2026</span>
                <span>📍 PoliMi — EDUCAFÉ, Building 2, Campus Leonardo</span>
                <span>🤝 SMART-MOLE cohort + RESONATE pitch</span>
            </div>

            <p>👉 <a href="https://www.imperial.ac.uk/admin-services/international-relations/european-talent-academy/" target="_blank">
            Official ETA Programme Page</a></p>

            <h3 class="blog-section-title">Arrival — Hotel Lombardia &amp; First Dinner</h3>
            <p>We checked in at <strong>Hotel Lombardia</strong> (Viale Lombardia) near Città Studi, met at
            Piazza Leonardo da Vinci, and opened the retreat with dinner at
            <strong>Osteria dei Vecchi Sapori</strong> — a good reset before two dense days of pitches
            and mentor sessions.</p>

            <div class="blog-inline-images two-col">
                <img src="assets/media/dispatches/eta/Milan/photos/IMG_0720.jpeg" alt="Hotel Lombardia, Milan"
                     onclick="openLightbox('eta-milan-2026', 3)" loading="lazy">
                <img src="assets/media/dispatches/eta/Milan/photos/IMG_0732.jpeg" alt="Osteria dei Vecchi Sapori, Milan"
                     onclick="openLightbox('eta-milan-2026', 4)" loading="lazy">
            </div>
            <p class="blog-caption">Hotel Lombardia and dinner at Osteria dei Vecchi Sapori on arrival evening.</p>

            <div class="blog-inline-images two-col">
                <img src="assets/media/dispatches/eta/Milan/photos/IMG_0734.jpeg" alt="Italian antipasti dinner, Milan"
                     onclick="openLightbox('eta-milan-2026', 5)" loading="lazy">
                <img src="assets/media/dispatches/eta/Milan/photos/IMG_0736.jpeg" alt="Antipasti boards at dinner"
                     onclick="openLightbox('eta-milan-2026', 6)" loading="lazy">
            </div>
            <p class="blog-caption">Antipasti and conversation — the informal start of the Milan retreat.</p>

            <h3 class="blog-section-title">Day 1 — Impact, Group Work &amp; PoliMi Group Photo</h3>
            <p>Sessions ran in <strong>EDUCAFÉ</strong> (Building 2, Campus Leonardo): impact and dissemination,
            then a brief introduction to proposal pitches and focused <strong>group work</strong>.
            Midday we paused for the official cohort photograph on the steps of Politecnico di Milano —
            a nice full-circle image of Imperial, TUM, and PoliMi early-career researchers together.</p>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/eta/Milan/Group-Photos/PHOTO-2026-10-07-11-58-04.jpg" alt="ETA 2026 Milan cohort at Politecnico di Milano"
                     onclick="openLightbox('eta-milan-2026', 0)" loading="lazy">
            </div>
            <p class="blog-caption">The ETA 2026 Milan cohort on the steps of Politecnico di Milano (Campus Leonardo).</p>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/eta/Milan/photos/IMG_0749.jpeg" alt="Workshop mural at PoliMi EDUCAFÉ"
                     onclick="openLightbox('eta-milan-2026', 7)" loading="lazy">
            </div>
            <p class="blog-caption">Workshop space at EDUCAFÉ — design-for-learning mural on the wall behind our sessions.</p>

            <h3 class="blog-section-title">SMART-MOLE — Our Cohort Pitch</h3>
            <p>The highlight for me was pitching <strong>SMART-MOLE</strong>:
            <em>Soil-monitoring Mobile Autonomous Robot for Targeted Management Of post-fire Landslides
            and Ecosystem restoration</em>. The idea is a field-ready sensing and locomotion platform
            that maps burn scars and unstable slopes, supports targeted infiltration, and enables
            revegetation — framed toward Horizon Europe
            <code>HORIZON-CL6-2027-01-BIODIV-03</code> (technical innovation to protect and restore ecosystems).</p>
            <p>What made Milan special was the <strong>cohort</strong> itself. Over London and Munich we had
            already found each other; by Milan SMART-MOLE felt like a real scientific core:</p>
            <ul>
                <li><strong>Angela Casarella</strong> (Imperial) — soil mechanics</li>
                <li><strong>Simone Mentasti</strong> (PoliMi / Imperial) — autonomy and sensing</li>
                <li><strong>Dipankar Bhattacharya</strong> (Imperial) — vision and machine learning</li>
                <li><strong>Nicolò Botteghi</strong> (PoliMi) — digital twin and control</li>
                <li><strong>Sandra Rojas-Botero</strong> (TUM) — restoration ecology</li>
            </ul>
            <p>Standing together for the pitch — with the post-fire landscape on the screen behind us —
            was the clearest sign that ETA had done its job: not just networking, but a team with a shared
            technical story and a path toward Connect Fund / Horizon consortium work.</p>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/eta/Milan/photos-selected/90d13b60-eb3b-46b7-98df-75485504070b-Topaz-Sharpen-Strong-Denoise.jpg" alt="SMART-MOLE proposal pitch at ETA Milan 2026"
                     onclick="openLightbox('eta-milan-2026', 1)" loading="lazy">
            </div>
            <p class="blog-caption">SMART-MOLE pitch — the cohort presenting together at PoliMi EDUCAFÉ.</p>

            <h3 class="blog-section-title">RESONATE — A Second Pitch</h3>
            <p>I also co-presented <strong>RESONATE</strong>
            (<em>(Recommending Evidence-based Soundscape interventions for noise-sensitive urban territories)</em>
            with <strong>Simone Perottoni</strong> (PoliMi) and <strong>Sandra Rojas-Botero</strong> (TUM):
            an AI neighbourhood acoustic twin that moves from “where is it loud?” to ranked, place-specific
            interventions around schools, hospitals, and care homes. A shorter complementary pitch to SMART-MOLE —
            same ETA spirit of cross-university problem framing, different urban challenge.</p>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/eta/Milan/photos-selected/672ff1b4-1796-4c0f-8264-99a60aebab38-Topaz-Sharpen-Strong-Denoise.jpg" alt="RESONATE proposal pitch at ETA Milan 2026"
                     onclick="openLightbox('eta-milan-2026', 2)" loading="lazy">
            </div>
            <p class="blog-caption">RESONATE pitch — acoustic-twin interventions for noise-sensitive urban sites.</p>

            <h3 class="blog-section-title">Day 2 — Mentor Feedback &amp; Wrap-Up</h3>
            <p>The final morning was devoted to <strong>research proposal pitches with mentors’ feedback</strong>,
            then lunch, wrap-up, and next steps. Hearing external mentors push on impact, partners, and
            timeline was exactly what the SMART-MOLE plan needed before the autumn Connect Fund and
            consortium visits.</p>

            <div class="blog-inline-images two-col">
                <img src="assets/media/dispatches/eta/Milan/photos/IMG_0753.jpeg" alt="Dinner with the ETA Milan cohort"
                     onclick="openLightbox('eta-milan-2026', 8)" loading="lazy">
                <img src="assets/media/dispatches/eta/Milan/photos/IMG_0751.jpeg" alt="Evening in Milan after ETA sessions"
                     onclick="openLightbox('eta-milan-2026', 9)" loading="lazy">
            </div>
            <p class="blog-caption">Evenings in Milan with the cohort — dinner and a walk through the city.</p>

            <h3 class="blog-section-title">Closing the ETA Trilogy</h3>
            <p>London opened the network, Munich trained the grant muscle, and Milan locked in the teams.
            Grateful to the organisers across Imperial, TUM, and PoliMi, to the mentors who challenged our
            pitches, and especially to the <strong>SMART-MOLE</strong> cohort for turning a programme
            acquaintance into a collaboration I want to keep building.
            Full series:
            <a href="#" onclick="openBlogOverlay('eta-london-2026'); return false;">London</a> ·
            <a href="#" onclick="openBlogOverlay('eta-munich-2026'); return false;">Munich</a> ·
            Milan.</p>

            <p style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #e0e0e0; color: #888; font-size: 13px;">
            <em>Written by Dr. Dipankar Bhattacharya. Photos taken during the ETA 2026 Milan session at Politecnico di Milano.</em></p>
        `,
        photos: [
            'assets/media/dispatches/eta/Milan/Group-Photos/PHOTO-2026-10-07-11-58-04.jpg',
            'assets/media/dispatches/eta/Milan/photos-selected/90d13b60-eb3b-46b7-98df-75485504070b-Topaz-Sharpen-Strong-Denoise.jpg',
            'assets/media/dispatches/eta/Milan/photos-selected/672ff1b4-1796-4c0f-8264-99a60aebab38-Topaz-Sharpen-Strong-Denoise.jpg',
            'assets/media/dispatches/eta/Milan/photos/IMG_0720.jpeg',
            'assets/media/dispatches/eta/Milan/photos/IMG_0732.jpeg',
            'assets/media/dispatches/eta/Milan/photos/IMG_0734.jpeg',
            'assets/media/dispatches/eta/Milan/photos/IMG_0736.jpeg',
            'assets/media/dispatches/eta/Milan/photos/IMG_0749.jpeg',
            'assets/media/dispatches/eta/Milan/photos/IMG_0753.jpeg',
            'assets/media/dispatches/eta/Milan/photos/IMG_0751.jpeg'
        ]
    },

    'iros-pittsburgh-2026': {
        title: 'From Steel City to Roboburgh — IROS 2026 Pittsburgh',
        date: 'September 27 – October 1, 2026',
        body: `
            <p style="font-size:16px; color:#333; line-height:1.9;">
            Pittsburgh spent a century making steel. For five days at the
            <strong>38th IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS 2026)</strong>,
            it made a convincing case that it now makes robots — <em>Roboburgh</em>. More than
            <strong>1,900</strong> contributed papers (each with a talk and a poster),
            <strong>170+</strong> exhibitors, plenaries, workshops, and competitions filled the
            David L. Lawrence Convention Center on the Allegheny riverfront.</p>

            <div class="blog-event-details">
                <span>📅 27 September – 1 October 2026</span>
                <span>📍 David L. Lawrence Convention Center, Pittsburgh, PA</span>
                <span>📄 Our paper #3269 · RTFF</span>
            </div>

            <p>👉 <a href="https://bhattner143.github.io/iros-2026-pittsburgh/" target="_blank">Full trip blog — From Steel City to Roboburgh</a>
            &nbsp;·&nbsp;
            <a href="https://2026.ieee-iros.org/" target="_blank">IROS 2026</a></p>

            <h3 class="blog-section-title">1. The plenary question</h3>
            <p>Monday’s plenary on startups and entrepreneurship put <strong>Vijay Kumar</strong>,
            <strong>Andrea Thomaz</strong> (Diligent Robotics) and others on the Hall C stage, with
            Lisa Chai and Henrik I. Christensen moderating. Wednesday closed the scientific programme
            with the debate the organising committee had teased all year:
            <em>Should robots be generalists or specialists?</em></p>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/iros-pittsburgh-2026/hero-hall.jpg" alt="IROS 2026 exhibit hall overview"
                     onclick="openLightbox('iros-pittsburgh-2026', 0)" loading="lazy">
                <img src="assets/media/dispatches/iros-pittsburgh-2026/debate.jpg" alt="Generalist vs specialist debate slide"
                     onclick="openLightbox('iros-pittsburgh-2026', 1)" loading="lazy">
            </div>
            <p class="blog-caption">Exhibit hall overview · Wednesday’s generalist vs specialist debate.</p>

            <h3 class="blog-section-title">2. Humanoids can already do hard stage work</h3>
            <p>Walking the humanoid aisle, it is hard not to be impressed by how far the form has come.
            Bodies that once struggled to stay upright now sell athletic competence as a product demo —
            <strong>Unitree</strong> G1 clusters, <strong>EngineAI</strong> T800 sparring in a ring,
            <strong>Galbot</strong> humanoid tennis with whole-body planning. The motion control is real,
            and it is evolving fast.</p>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/iros-pittsburgh-2026/booth-engineai.jpg" alt="EngineAI humanoids at IROS 2026"
                     onclick="openLightbox('iros-pittsburgh-2026', 2)" loading="lazy">
                <img src="assets/media/dispatches/iros-pittsburgh-2026/booth-unitree.jpg" alt="Unitree booth at IROS 2026"
                     onclick="openLightbox('iros-pittsburgh-2026', 5)" loading="lazy">
                <img src="assets/media/dispatches/iros-pittsburgh-2026/booth-galbot.jpg" alt="Galbot humanoid demo"
                     onclick="openLightbox('iros-pittsburgh-2026', 8)" loading="lazy">
            </div>
            <p class="blog-caption">EngineAI · Unitree · Galbot — athletic demos on the exhibit floor.</p>

            <h3 class="blog-section-title">3. Why I favour specialists — and where humanoids still matter</h3>
            <p>Stage routines are closed-world performances. Homes and garment cells are open-world,
            non-stationary, and full of contact that vision alone does not solve. That is why I leave
            IROS on the <strong>specialist</strong> side of the plenary: robot vacuums, warehouse AMRs,
            force-controlled cobots such as <strong>Flexiv</strong>, and fabric policies like
            <strong>RTFF</strong> are designed for a narrow job and already ship value.</p>
            <p>Humanoids still matter where the world is built for people and working conditions are poor —
            warehouses and fulfilment centres. Amazon’s aisle, with yellow automation beside Digit-class picking,
            makes that pitch clear. The point is not humanoid everywhere. It is humanoid where human form is
            the constraint, and specialist machines everywhere else.</p>
            <blockquote style="margin:1em 0; padding:0.75em 1em; border-left:3px solid #b85c38; color:#333; font-style:italic;">
            Humanoids for harsh, human-shaped workplaces. Specialists such as vacuums, arms and fabric policies for the rest.
            </blockquote>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/iros-pittsburgh-2026/booth-amazon.jpg" alt="Amazon fulfilment automation booth"
                     onclick="openLightbox('iros-pittsburgh-2026', 9)" loading="lazy">
                <img src="assets/media/dispatches/iros-pittsburgh-2026/booth-digit.jpg" alt="Digit-class biped picking"
                     onclick="openLightbox('iros-pittsburgh-2026', 11)" loading="lazy">
                <img src="assets/media/dispatches/iros-pittsburgh-2026/booth-flexiv.jpg" alt="Flexiv force-controlled arms"
                     onclick="openLightbox('iros-pittsburgh-2026', 12)" loading="lazy">
            </div>
            <p class="blog-caption">Amazon · Digit-class picking · Flexiv Enlight — specialist and humanoid niches side by side.</p>

            <h3 class="blog-section-title">4. Our paper — RTFF (#3269)</h3>
            <p>Kai Tang and I share first authorship on
            <em>RTFF: Random-to-Target Fabric Flattening Policy Using Dual-Arm Manipulator</em>,
            with Hang Xu, Fuyuki Tokuda, Norman C. Tien, and Kazuhiro Kosuge. Kai gave the talk on Wednesday
            afternoon in <em>Learning Priors for Specialized Manipulation Skills</em> (rooms 411/412);
            we stood the poster at Pod C11 West from 16:30–18:00.</p>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/iros-pittsburgh-2026/talk-kai.jpg" alt="Kai Tang presenting RTFF"
                     onclick="openLightbox('iros-pittsburgh-2026', 15)" loading="lazy">
                <img src="assets/media/dispatches/iros-pittsburgh-2026/poster-full.jpg" alt="RTFF conference poster"
                     onclick="openLightbox('iros-pittsburgh-2026', 16)" loading="lazy">
                <img src="assets/media/dispatches/iros-pittsburgh-2026/poster-dipankar.jpg" alt="Dipankar beside the RTFF poster"
                     onclick="openLightbox('iros-pittsburgh-2026', 17)" loading="lazy">
            </div>
            <p class="blog-caption">Talk · poster · Pod C11 West.</p>
            <p>[<a href="https://arxiv.org/abs/2510.00814" target="_blank">arXiv</a>]
            [<a href="https://kaitang98.github.io/RTFF_Policy/" target="_blank">Project</a>]
            [<a href="https://github.com/bhattner143/mesh_gat_dataset_generation" target="_blank">Code</a>]</p>

            <h3 class="blog-section-title">5. Pittsburgh between sessions</h3>
            <p>Between sessions the terrace looks onto the yellow bridges. One lunch was a Primanti Bros
            sandwich with fries in the sandwich. Wednesday night the conference moved to the Carnegie Science
            Center for the farewell reception — Steel City still, with better actuators.</p>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/iros-pittsburgh-2026/bridges.jpg" alt="Yellow bridges over the Allegheny"
                     onclick="openLightbox('iros-pittsburgh-2026', 25)" loading="lazy">
                <img src="assets/media/dispatches/iros-pittsburgh-2026/skyline.jpg" alt="Downtown Pittsburgh skyline"
                     onclick="openLightbox('iros-pittsburgh-2026', 26)" loading="lazy">
            </div>
            <p class="blog-caption">Allegheny bridges · downtown from the convention centre terrace.</p>

            <p style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #e0e0e0;">
            <strong>Read the full essay, booth catalog, and 222-photo album:</strong>
            <a href="https://bhattner143.github.io/iros-2026-pittsburgh/" target="_blank">bhattner143.github.io/iros-2026-pittsburgh</a></p>

            <p style="margin-top: 12px; color: #888; font-size: 13px;">
            <em>Written by Dr. Dipankar Bhattacharya. Photos from IROS 2026, Pittsburgh.</em></p>
        `,
        photos: [
            'assets/media/dispatches/iros-pittsburgh-2026/hero-hall.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/debate.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/booth-engineai.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/booth-engineai-1.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/booth-engineai-2.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/booth-unitree.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/booth-unitree-1.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/booth-unitree-2.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/booth-galbot.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/booth-amazon.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/booth-amazon-1.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/booth-digit.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/booth-flexiv.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/booth-flexiv-1.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/booth-franka.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/talk-kai.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/poster-full.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/poster-dipankar.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/DSC09519.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/DSC09520.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/DSC09522.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/DSC09524.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/DSC09526.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/DSC09530.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/poster-simlify.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/bridges.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/skyline.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/hall-paxini.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/DSC09508.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/DSC09325.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/poster-deform.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/poster-hop.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/flexiv.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/unitree-ish.jpg',
            'assets/media/dispatches/iros-pittsburgh-2026/booster.jpg'
        ]
    },

    'wrc-beijing-2025': {
        title: 'WRC 2025 — TransGP &amp; SewingDX Exhibit at the 10th World Robot Conference, Beijing',
        date: 'August 8–12, 2025',
        body: `
            <p style="font-size:16px; color:#333; line-height:1.9;">
            The <strong>10th World Robot Conference (WRC 2025)</strong> took place from 8 to 12 August 2025 at the
            Beiren Etrong International Exhibition and Convention Center in Beijing, China. As the largest robotics
            exhibition in China, WRC 2025 brought together over 400 exhibitors, 170+ robots on display, and thousands
            of attendees from industry, academia, and government — showcasing the latest breakthroughs in industrial
            automation, humanoid robotics, surgical systems, and intelligent manufacturing.</p>

            <div class="blog-event-details">
                <span>📅 8–12 August 2025</span>
                <span>📍 Beiren Etrong International Exhibition &amp; Convention Center, Beijing</span>
                <span>🤖 400+ exhibitors · 170+ robots</span>
            </div>

            <p>👉 <a href="https://www.worldrobotconference.com/en/" target="_blank">Official WRC 2025 Website</a></p>

            <h3 class="blog-section-title">1. TransGP at WRC 2025</h3>
            <p>Representing the <strong>Center for Transformative Garment Production (TransGP)</strong> — an
            InnoHK research centre hosted at the University of Hong Kong under the direction of
            <strong>Prof. Kazuhiro Kosuge</strong> — our team exhibited the
            <strong>Smart 3D Sewing System</strong>, an end-to-end automated garment manufacturing pipeline.
            The system integrates dual-arm robotic fabric handling, real-time 3D perception, mesh-based state
            estimation, and adaptive seam planning to autonomously load, align, sew, and unload garment panels
            without human intervention.</p>

            <p>Alongside the research exhibit, <strong>SewingDX Limited</strong> — a TransGP spin-off company —
            demonstrated the commercial translation pathway, showcasing how the Smart 3D Sewing System is being
            productised for factory-floor deployment. The combined presence of TransGP and SewingDX illustrated
            the full spectrum from fundamental robotics research to industry-ready automation solutions for the
            global garment manufacturing sector.</p>

            <h3 class="blog-section-title">2. Exhibition Highlights</h3>
            <p>The TransGP booth attracted significant interest from industry partners, government delegates,
            and international visitors. Live demonstrations of the 3D sewing process — from fabric pickup and
            alignment through to stitched output — showed the system's ability to handle stretchable fabrics of
            varying shapes and sizes, a long-standing challenge in automated garment production.</p>

            <p>As a Senior Research Engineer at TransGP, I contributed to the fabric perception and manipulation
            modules underpinning the exhibition, alongside colleagues from the dual-arm manipulation, sewing
            hardware, and software integration teams.</p>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/wrc-beijing-2025/IMG_1914.JPG" alt="TransGP Smart 3D Sewing System at WRC 2025"
                     onclick="openLightbox('wrc-beijing-2025', 0)" loading="lazy">
            </div>
            <p class="blog-caption">The TransGP Smart 3D Sewing System on display at the World Robot Conference 2025, Beijing.</p>

            <p style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #e0e0e0; color: #888; font-size: 13px;">
            <em>Written by Dr. Dipankar Bhattacharya. Photos taken during WRC 2025 at the Beiren Etrong International Exhibition and Convention Center, Beijing.</em></p>
        `,
        photos: [
            'assets/media/dispatches/wrc-beijing-2025/IMG_1914.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_1893.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_1898.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_1901.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_1918.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_1923.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_1930.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_1931.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_1934.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_3805.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_3829.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_3889.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_3896.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_3898.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_3924.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_3939.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_4038.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_4042.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_4046.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_4052.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_4060.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_4066.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_4070.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_4074.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_4084.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_4088.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_4093.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_4099.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_4103.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_4113.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_4117.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_4121.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_4127.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_4131.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_4146.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_4150.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_4154.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_4160.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_4164.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_4168.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_4174.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_4178.JPG',
            'assets/media/dispatches/wrc-beijing-2025/IMG_4182.JPG'
        ]
    },

    'icra-london-2023': {
        title: 'IEEE ICRA 2023 — Poster Presentation in London',
        date: 'May 29 – June 3, 2023',
        body: `
            <p style="font-size:16px; color:#333; line-height:1.9;">
            The 2023 IEEE International Conference on Robotics and Automation (ICRA 2023) was held from
            <strong>29 May to 3 June 2023</strong> at the <strong>ExCeL London</strong>, United Kingdom.
            ICRA is one of the flagship conferences of the IEEE Robotics and Automation Society, and
            ICRA 2023 brought together several thousand researchers from across the world to present
            the latest advances in robotics, automation, perception, planning, and control.</p>

            <div class="blog-event-details">
                <span>📅 29 May – 3 June 2023</span>
                <span>📍 ExCeL London, United Kingdom</span>
                <span>🤖 IEEE International Conference on Robotics and Automation (ICRA)</span>
            </div>

            <p>👉 <a href="https://ewh.ieee.org/soc/ras/conf/fullysponsored/icra/ICRA%202023/www.icra2023.org/icra-programme.html" target="_blank">
            ICRA 2023 Programme</a></p>

            <h3 class="blog-section-title">1. The Conference</h3>
            <p>ICRA 2023 featured keynotes, workshops, oral sessions, and a large poster/expo floor
            showcasing cutting-edge research across the robotics community. The ExCeL London venue
            — with its waterfront location in the Royal Docks — provided an excellent setting for
            the conference's broad technical and networking programme.</p>

            <h3 class="blog-section-title">2. My Poster Presentation</h3>
            <p>I presented the poster <em>Kinematic Modeling of Cable Wrapping in Complex Geometrical
            Shaped Cable-Driven Parallel Robots</em> (with Y.&nbsp;Wang, T.&nbsp;K.&nbsp;Cheung, and D.&nbsp;Lau),
            sharing cable-wrapping kinematics work developed at CUHK. The poster session was a great
            opportunity to discuss the work with researchers working on related problems in manipulation,
            modelling, and control.</p>

            <div class="blog-inline-images">
                <img src="assets/media/dispatches/icra-london-2023/IMG_5463.jpg" alt="ICRA London 2023 — Conference Highlights"
                     onclick="openLightbox('icra-london-2023', 0)" loading="lazy">
            </div>
            <p class="blog-caption">ICRA 2023 at ExCeL London — view from the conference floor.</p>

            <p style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #e0e0e0; color: #888; font-size: 13px;">
            <em>Written by Dr. Dipankar Bhattacharya. Photos taken during IEEE ICRA 2023 at ExCeL London.</em></p>
        `,
        photos: [
            'assets/media/dispatches/icra-london-2023/IMG_5376.JPG',
            'assets/media/dispatches/icra-london-2023/IMG_5398.jpg',
            'assets/media/dispatches/icra-london-2023/IMG_5404.jpg',
            'assets/media/dispatches/icra-london-2023/IMG_5463.jpg',
            'assets/media/dispatches/icra-london-2023/IMG_5467.jpg',
            'assets/media/dispatches/icra-london-2023/IMG_5473.jpg',
            'assets/media/dispatches/icra-london-2023/IMG_5475.jpg'
        ]
    }
};

// Current lightbox state
let currentLightboxPhotos = [];
let currentLightboxIndex = 0;

function openBlogOverlay(postId) {
    const post = blogPosts[postId];
    if (!post) {
        console.error('Blog post not found:', postId);
        return;
    }

    closeLightbox();

    const body = document.getElementById('blog-overlay-body');

    let galleryHtml = '';
    if (post.photos && post.photos.length > 0) {
        galleryHtml = '<h3 style="margin-top: 28px; margin-bottom: 12px; color: #333;">📸 Photos (' + post.photos.length + ')</h3>';
        galleryHtml += '<div class="blog-gallery">';
        post.photos.forEach(function(src, i) {
            galleryHtml += '<img src="' + src + '" alt="Photo ' + (i + 1) + '" onclick="openLightbox(\'' + postId + '\', ' + i + '); event.stopPropagation();" loading="lazy">';
        });
        galleryHtml += '</div>';
    }

    body.innerHTML =
        '<h2 class="blog-post-title">' + post.title + '</h2>' +
        '<div class="blog-post-meta">📅 ' + post.date + '</div>' +
        '<div class="blog-post-body">' + post.body + '</div>' +
        galleryHtml;

    // Ensure inline body images also stop propagation when opening lightbox
    body.querySelectorAll('.blog-post-body img[onclick*="openLightbox"]').forEach(function(img) {
        var existing = img.getAttribute('onclick') || '';
        if (existing.indexOf('stopPropagation') === -1) {
            img.setAttribute('onclick', existing.replace(/;?\s*$/, '') + '; event.stopPropagation();');
        }
    });

    document.getElementById('blog-overlay').style.display = 'block';
    document.body.style.overflow = 'hidden';

    // Render Mermaid diagrams in the blog overlay
    if (window.mermaid) {
        mermaid.run({ nodes: body.querySelectorAll('.mermaid') });
    }
}

function closeBlogOverlay() {
    closeLightbox();
    document.getElementById('blog-overlay').style.display = 'none';
    document.body.style.overflow = '';
}

function openLightbox(postId, index) {
    const post = blogPosts[postId];
    if (!post || !post.photos) {
        console.error('Lightbox photos not found:', postId);
        return;
    }

    currentLightboxPhotos = post.photos;
    currentLightboxIndex = index;
    showLightbox();
}

function showLightbox() {
    // Remove existing lightbox if any
    const existing = document.querySelector('.blog-lightbox');
    if (existing) existing.remove();

    const lb = document.createElement('div');
    lb.className = 'blog-lightbox';
    lb.innerHTML =
        '<button class="blog-lightbox-close" onclick="event.stopPropagation(); closeLightbox()">&times;</button>' +
        '<button class="blog-lightbox-nav blog-lightbox-prev" onclick="event.stopPropagation(); lightboxPrev()">&#8249;</button>' +
        '<img src="' + currentLightboxPhotos[currentLightboxIndex] + '" alt="Photo" onclick="event.stopPropagation()">' +
        '<button class="blog-lightbox-nav blog-lightbox-next" onclick="event.stopPropagation(); lightboxNext()">&#8250;</button>';

    lb.addEventListener('click', function(e) {
        if (e.target === lb) closeLightbox();
    });

    document.body.appendChild(lb);
}

function closeLightbox() {
    const lb = document.querySelector('.blog-lightbox');
    if (lb) lb.remove();
}

function lightboxPrev() {
    currentLightboxIndex = (currentLightboxIndex - 1 + currentLightboxPhotos.length) % currentLightboxPhotos.length;
    showLightbox();
}

function lightboxNext() {
    currentLightboxIndex = (currentLightboxIndex + 1) % currentLightboxPhotos.length;
    showLightbox();
}

// Keyboard navigation for lightbox
document.addEventListener('keydown', function(e) {
    const lb = document.querySelector('.blog-lightbox');
    if (lb) {
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowLeft') lightboxPrev();
        else if (e.key === 'ArrowRight') lightboxNext();
    } else if (document.getElementById('blog-overlay').style.display === 'block') {
        if (e.key === 'Escape') closeBlogOverlay();
    }
});

// Close blog overlay when clicking outside content
document.getElementById('blog-overlay').addEventListener('click', function(e) {
    if (e.target === this) closeBlogOverlay();
});
