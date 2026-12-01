---
title: "Real-time Rendering-based Surgical Instrument Tracking via Evolutionary Optimization"
collection: publications
category: conferences
permalink: /publication/real-time-surgical-instrument-tracking
project_url: /portfolio/rendering-based-surgical-instrument-tracking/
excerpt: "A real-time framework for jointly estimating surgical-instrument pose and visible joint configurations using CMA-ES and GPU-batched rendering."
date: 2026-03-12
venue: "IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)"
paperurl: "https://arxiv.org/abs/2603.11404"
citation: 'Hanyang Hu, Zekai Liang, Florian Richter, and Michael C. Yip. (2026). &quot;Real-time Rendering-based Surgical Instrument Tracking via Evolutionary Optimization.&quot; <i>IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)</i>.'
---

Rendering-based tracking is attractive because it directly compares a hypothesized robot configuration with visual observations, but iterative rendering can be slow and sensitive to local minima. We use the covariance matrix adaptation evolution strategy (CMA-ES) together with GPU-batched rendering to evaluate pose candidates in parallel. The resulting framework jointly estimates the six-degree-of-freedom instrument pose and visible joint angles. Its direct render-and-match formulation is also simple to adapt when joint readings are unavailable or two instruments must be tracked together.

Across synthetic and real-world experiments, the method improves both reconstruction accuracy and runtime over differentiable-rendering baselines. In the online comparison reported in the paper, it reaches 43.34 FPS while reducing mask error relative to a particle-filter baseline.

[Paper on arXiv](https://arxiv.org/abs/2603.11404) · [GitHub code](https://github.com/hanyang-hu/online_dvrk_tracking) · [Project note](/portfolio/rendering-based-surgical-instrument-tracking/)

[Download the IROS 2026 poster (PDF)](/files/iros-2026-surgical-instrument-tracking-poster.pdf). The poster includes an expired QR code.
