<h1 align="center">Uni-MemRSI</h1>

<p align="center">
  <strong>Recursive Self-Improvement through Generalizable Memory for Robot-Use Agents</strong>
</p>

<p align="center">Unix Embodied AI &amp; Robotics Lab</p>

<p align="center">
  <a href="https://upstream001.github.io/Uni-MemRSI-page/"><strong>Project Page</strong></a> ·
  <a href="static/pdfs/Unix_Technical_Report.pdf"><strong>Technical Report</strong></a>
</p>

<p align="center">
  <a href="#overview">Overview</a> ·
  <a href="#method">Method</a> ·
  <a href="#robodojo-results">RoboDojo Results</a> ·
  <a href="#demonstrations">Demonstrations</a> ·
  <a href="#citation">Citation</a>
</p>

---

## Overview

In long-horizon manipulation, a successful procedure can carry over to a new scene even when the objects, layout, or grasp poses change. **Uni-MemRSI** extracts reusable dependencies and constraints from verified executions and stores them as **process memory**. At runtime, the agent binds object roles to the current scene and generates the parameters needed to execute the retrieved procedure. Verified outcomes guide revisions that can be reused later.

[![Uni-MemRSI overview showing tool reuse, cross-episode self-improvement, active stereo, and example RoboDojo tasks](static/images/unimemrsi-method-architecture.webp)](https://upstream001.github.io/Uni-MemRSI-page/#method-title)

## Method

- **Within an episode.** The robot-use agent keeps Python tools in a persistent session and reuses them with parameters computed for the current object and scene.
- **Across episodes.** MemRSI stores successful procedures and failure diagnoses separately. The planner tests corrections on new layouts while the model weights stay fixed.
- **Across tasks.** Process memory records object roles and the conditions under which a procedure applies. A sorting basket and a disposal bin can both serve as the receptacle in a placement procedure.

[Explore the RUA and MemRSI diagrams](https://upstream001.github.io/Uni-MemRSI-page/#method-details).

## RoboDojo Results

| Metric | Uni-MemRSI-Base |
| --- | ---: |
| Mean score across four equally weighted capabilities | **94.35 / 100** |
| Mean success rate across the same four capabilities | **93.15%** |
| Evaluation size | **1,700 episodes** across 34 base tasks and 46 variants |

Weighting episodes equally yields a mean score of **93.71 / 100** and a success rate of **92.35%** (1,570 of 1,700). In the matched-layout study, task-level RSI raised key insertion success from **3/10 to 10/10** and clothes folding success from **4/10 to 9/10**. That study measures reuse across layouts of the same task.

[See the per-task success rates and evaluation notes](https://upstream001.github.io/Uni-MemRSI-page/#results).

## Demonstrations

- [**Robodojo Demonstrations**](https://upstream001.github.io/Uni-MemRSI-page/#videos) shows ten successful episodes recorded from the robot's head camera.
- [**Depth-Assisted Grasping**](https://upstream001.github.io/Uni-MemRSI-page/#demos) pairs wrist-camera video with reconstructed 3D point clouds for egg placement, desk storage, box packing, and bottle disposal.

## Citation

The technical report is dated December 19, 2026. [View the BibTeX entry](https://upstream001.github.io/Uni-MemRSI-page/#citation).

## Acknowledgments

The website uses the [Academic Project Page Template](https://github.com/eliahuhorwitz/Academic-project-page-template), adapted from the [Nerfies project page](https://nerfies.github.io/). The website template is licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
