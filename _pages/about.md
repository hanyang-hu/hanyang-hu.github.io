---
permalink: /
title: "Hu Hanyang"
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

I’m a master’s student in Electrical and Computer Engineering at **UC San Diego**, specializing in Intelligent Systems, Robotics & Control. At the [Advanced Robotics and Controls Lab](https://ucsdarclab.com/), I use endoscopic video to estimate surgical instrument pose and joint angles in real time. I also work on visual servoing, which uses camera feedback to guide instrument motion.

## Research Interests

I’m interested in how robots can learn precise motor skills from human demonstrations and use perception and control to adapt those skills as conditions change. I’d like to explore these ideas in multi-step surgical manipulation, dynamic tasks such as racket sports, and human–robot collaboration.

**I’m actively seeking PhD positions in robot learning, perception, and control**, with a focus on surgical robotics and dynamic, interactive tasks.

## Selected Research

### [Robust Surgical Robotic Instrument Tracking via Sequential Multi-Cue Fusion and Sim-to-Real Self-Training](/publication/robust-surgical-instrument-tracking)

*Hanyang Hu, Zekai Liang, Florian Richter, and Michael C. Yip · arXiv preprint, 2026*

We adapt a feature detector trained on synthetic images to unlabeled endoscopic video. The tracker combines visual cues with robot joint measurements to generate training labels. Self-training improved keypoint detection on real videos, and the resulting tracker was faster and more accurate than prior methods in our tests.

[Preprint](https://arxiv.org/abs/2610.05491) · GitHub release pending

### [Real-time Rendering-based Surgical Instrument Tracking via Evolutionary Optimization](/publication/real-time-surgical-instrument-tracking)

*Hanyang Hu, Zekai Liang, Florian Richter, and Michael C. Yip · IROS 2026*

We use evolutionary optimization and GPU rendering to estimate instrument pose and visible joint angles in real time. The method is faster and more accurate than differentiable-rendering baselines in our tests. It can track instruments without joint readings and handle two instruments at once.

[Paper](https://arxiv.org/abs/2603.11404) · [Project note](/portfolio/rendering-based-surgical-instrument-tracking/)

## Background

I earned a BSc (Honours) in Mathematics at the **National University of Singapore (NUS)**, where I received the [Ho Family Prize](https://www.math.nus.edu.sg/2025/06/30/meet-hu-hanyang/) as the best overall student in applied mathematics. I took part in the [Special Programme in Mathematics](https://www.math.nus.edu.sg/ug/spm/) and worked with Prof. [Jonathan Scarlett](https://www.comp.nus.edu.sg/~scarlett/) on high-dimensional Bayesian optimization and efficient Gaussian processes for model-based planning.

From 2022 to 2024, I led the software team at [NUS Calibur Robotics](https://www.linkedin.com/company/nuscaliburrobotics/posts/?feedView=all), where I coordinated data collection and developed perception, localization, and planning systems.

## Recent Projects

- **[Wasserstein Policy Optimization](/portfolio/wasserstein-policy-optimization/).** A course project reproducing the method’s behavior on Gaussian mixtures and an inverted pendulum.
- **[Forced Variational Integrator Networks with Unit Quaternions](/portfolio/009-S3FVIN/).** An extension of LieFVINs that accounts for the two unit quaternions that represent each rotation.
- **[Efficient Gaussian Processes for Model-Based Planning](/portfolio/008-gp_for_rl/).** My NUS capstone on using scalable Gaussian processes to correct learned dynamics models for planning.

[All publications](/publications/) · [Projects and blog posts](/portfolio/) · [Resume](/files/hanyang_resume.pdf)
