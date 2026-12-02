---
permalink: /
title: "Hu Hanyang"
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

I’m a master’s student in Electrical and Computer Engineering at **UC San Diego**, specializing in Intelligent Systems, Robotics & Control. I conduct research in the [Advanced Robotics and Controls Lab](https://ucsdarclab.com/), led by Prof. Michael C. Yip. I use endoscopic video to estimate surgical instrument pose and joint angles in real time. I also work on visual servoing, which uses camera feedback to guide instrument motion.

## Research Interests

My research interests span robot learning, perception, and control. I’m interested in how robots can learn diverse motor skills and execute them precisely and adaptively in dynamic environments (for example, adapting suture plans to tissue deformation or adjusting racket motions to incoming ball trajectories).

**I’m actively seeking PhD positions in robotics.** [CV (PDF)]({{ '/files/hanyang_hu_cv.pdf' | relative_url }})

## Selected Research

<article class="research-entry">
  <a class="research-entry__thumbnail" href="/portfolio/robust-surgical-instrument-tracking/">
    <img src="/portfolio/012-robust-surgical-instrument-tracking/cover.png" width="250" height="200" alt="Project note for robust surgical instrument tracking. The observation model compares detected and projected keypoints and shaft edges.">
  </a>
  <div class="research-entry__details" markdown="1">

### [Robust Surgical Robotic Instrument Tracking via Sequential Multi-Cue Fusion and Sim-to-Real Self-Training](/portfolio/robust-surgical-instrument-tracking/)

*Hanyang Hu, Zekai Liang, Florian Richter, and Michael C. Yip · arXiv preprint, 2026*

We adapt a feature detector trained on synthetic images to unlabeled endoscopic video. The tracker combines visual cues with robot joint measurements to generate training labels. Self-training improved keypoint detection on real videos, and the resulting tracker was faster and more accurate than prior methods in our tests.

[Preprint](https://arxiv.org/abs/2610.05491) · [Project note](/portfolio/robust-surgical-instrument-tracking/) · GitHub release pending

  </div>
</article>

<article class="research-entry">
  <a class="research-entry__thumbnail" href="/portfolio/rendering-based-surgical-instrument-tracking/">
    <img src="/portfolio/010-rendering-based-surgical-instrument-tracking/thumbnail.jpg" width="350" height="200" alt="Project note for real-time rendering-based tracking. Rendered instrument silhouettes and a plot show how candidate poses are evaluated and ranked.">
  </a>
  <div class="research-entry__details" markdown="1">

### [Real-time Rendering-based Surgical Instrument Tracking via Evolutionary Optimization](/portfolio/rendering-based-surgical-instrument-tracking/)

*Hanyang Hu, Zekai Liang, Florian Richter, and Michael C. Yip · IROS 2026*

We use evolutionary optimization and GPU rendering to estimate instrument pose and visible joint angles in real time. The method is faster and more accurate than differentiable-rendering baselines in our tests. It can track instruments without joint readings and handle two instruments at once.

[Paper](https://arxiv.org/abs/2603.11404) · [GitHub code](https://github.com/hanyang-hu/online_dvrk_tracking) · [Project note](/portfolio/rendering-based-surgical-instrument-tracking/)

  </div>
</article>

## Background

I earned a BSc (Honours) in Mathematics at the **National University of Singapore (NUS)**, where I received the [Ho Family Prize](https://www.math.nus.edu.sg/2025/06/30/meet-hu-hanyang/) as the **best overall student in applied mathematics**. I took part in the [Special Programme in Mathematics](https://www.math.nus.edu.sg/ug/spm/) and worked with Prof. [Jonathan Scarlett](https://www.comp.nus.edu.sg/~scarlett/) on high-dimensional Bayesian optimization and efficient Gaussian processes for model-based planning.

From 2022 to 2024, I led the software team at [NUS Calibur Robotics](https://www.linkedin.com/company/nuscaliburrobotics/posts/?feedView=all), where I coordinated data collection and developed perception, localization, and planning systems.

## Recent Projects

- **[Optimization on Manifolds for Bayesian Optimization](/portfolio/optimization-on-manifolds/).** A MATH 273B project on learning low-dimensional subspaces with Gaussian processes and Stiefel manifold optimization.
- **[Wasserstein Policy Optimization](/portfolio/wasserstein-policy-optimization/).** A course project reproducing the method’s behavior on Gaussian mixtures and an inverted pendulum.
- **[Forced Variational Integrator Networks with Unit Quaternions](/portfolio/009-S3FVIN/).** An extension of LieFVINs that accounts for the two unit quaternions that represent each rotation.
- **[Efficient Gaussian Processes for Model-Based Planning](/portfolio/008-gp_for_rl/).** My NUS capstone on using scalable Gaussian processes to correct learned dynamics models for planning.

[All publications](/publications/) · [Projects and blog posts](/portfolio/)
