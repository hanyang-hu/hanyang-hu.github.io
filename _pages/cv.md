---
permalink: /cv/
title: "Curriculum Vitae"
author_profile: true
---

## Education

- **UC San Diego**, M.S. in Electrical and Computer Engineering, September 2025 to March 2027 (expected). Specialization in Intelligent Systems, Robotics and Control.
- **National University of Singapore**, B.Sc. (Honours) in Mathematics, August 2021 to July 2025. Highest Distinction, Special Programme in Mathematics, and Operations Research and Data Analytics.

## Research Experience

### Advanced Robotics and Controls Lab, UC San Diego

May 2025 to present · Advisor Michael C. Yip

- [Real-time surgical instrument tracking]({{ '/portfolio/rendering-based-surgical-instrument-tracking/' | relative_url }}). Combined evolutionary optimization, batched rendering, and temporal filtering to estimate instrument pose and joint angles from monocular video at 43.34 frames per second. The method supports two instruments and can operate without joint measurements.
- [Robust surgical instrument tracking]({{ '/portfolio/robust-surgical-instrument-tracking/' | relative_url }}). Adapted a synthetic-trained feature detector to unlabeled endoscopic video using tracker-generated labels. On SurgPose, fusing video cues with robot kinematics reduced mean reprojection error from 20.53 to 9.23 pixels and ran 6.2 times as fast as the rendering baseline.

### Undergraduate Research, National University of Singapore

May 2024 to April 2025 · Advisor Jonathan Scarlett

- [Efficient Gaussian Processes for Model-Based Planning]({{ '/portfolio/008-gp_for_rl/' | relative_url }}). Used scalable Gaussian processes to correct predictions from learned dynamics models for online planning.
- [Unstructured High-Dimensional Bayesian Optimization]({{ '/portfolio/004-unstructured_highdim_bo/' | relative_url }}). Evaluated methods for adapting Gaussian process length scales during Bayesian optimization.

## Publications

- **Real-time Rendering-based Surgical Instrument Tracking via Evolutionary Optimization.** Hanyang Hu, Zekai Liang, Florian Richter, and Michael C. Yip. IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS), 2026. [Paper on arXiv](https://arxiv.org/abs/2603.11404)
- **Robust Surgical Robotic Instrument Tracking via Sequential Multi-Cue Fusion and Sim-to-Real Self-Training.** Hanyang Hu, Zekai Liang, Florian Richter, and Michael C. Yip. arXiv preprint, 2026. [Preprint on arXiv](https://arxiv.org/abs/2610.05491)

## Selected Project

- [Forced Variational Integrator Networks with Unit Quaternions]({{ '/portfolio/009-S3FVIN/' | relative_url }}), September to December 2025. Extended LieFVINs to unit quaternions and enforced equivalent predictions for the two quaternions that represent the same rotation.

## Teaching

- **Reader (Instructional Assistant), UC San Diego**, September to December 2026. Prepared grading rubrics, graded assignments and exams, and proctored exams for ECE 250 (Random Processes), taught by Parinaz Naghizadeh.

## Academic Service

- **Reviewer**, IEEE Robotics and Automation Letters (RA-L) and the 2027 IEEE International Conference on Robotics and Automation (ICRA).

## Honors and Awards

- **Ho Family Prize**, National University of Singapore, 2025. Awarded to the best overall student in applied mathematics.
- **Dean’s List**, National University of Singapore, 2024–25, Semester 2.
- **Second place, RoboMaster University League North America (3v3)**, 2023. Software team lead for NUS Calibur Robotics.

## Technical Skills

- **Machine learning and numerical computing:** Python, PyTorch, GPyTorch, NumPy, and KeOps.
- **Robotics and computer vision:** MuJoCo, Isaac Sim, OpenCV, PyTorch3D, and NvDiffRast.
