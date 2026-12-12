---
permalink: /cv/
title: "Curriculum Vitae"
author_profile: true
---

## Education

- **UC San Diego**, M.S. in Electrical and Computer Engineering, September 2025 to present. Expected graduation in March 2027. Specialization in Intelligent Systems, Robotics and Control.
- **National University of Singapore**, B.Sc. (Honours) in Mathematics, August 2021 to July 2025. Highest Distinction, Special Programme in Mathematics, and Operations Research and Data Analytics.

## Research Experience

### Visual State Estimation and Feedback for Autonomous Robotic Surgery

May 2025 to September 2026 · Advanced Robotics and Controls Lab, UC San Diego · PI Michael C. Yip

- [Real-time surgical instrument tracking]({{ '/portfolio/rendering-based-surgical-instrument-tracking/' | relative_url }}). Combined CMA-ES, batched rendering, and temporal filtering to estimate instrument pose and joint angles from monocular video at 43 frames per second, supporting bimanual tracking and tracking without joint measurements.
- [Robust surgical instrument tracking]({{ '/portfolio/robust-surgical-instrument-tracking/' | relative_url }}). Designed a multitask Transformer decoder with a pretrained DINOv3-B backbone to jointly predict keypoints, shaft edges, and instrument masks. Developed uncertainty-aware fusion for robust tracking via keypoint, shaft-edge, and mask-cue fusion, achieving 179 frames per second without mask cues. Adapted the detector pretrained on synthetic images to unlabeled real-world video through tracker-guided self-training, reducing mean and P95 keypoint localization errors by 20% and 22%.

### Probabilistic Learning and Optimization

August 2024 to April 2025 · Department of Mathematics, National University of Singapore · Supervisor Jonathan Scarlett

- [Efficient Gaussian Processes for Model-Based Online Planning]({{ '/portfolio/008-gp_for_rl/' | relative_url }}). Integrated scalable Gaussian process residual models into model-based reinforcement learning to improve sample efficiency, achieving higher returns over the neural network baseline on inverted pendulum swing-up and HalfCheetah locomotion tasks.
- **Unstructured High-Dimensional Bayesian Optimization**, August 2024 to August 2024. Investigated lengthscale adaptation and output warping for high-dimensional Bayesian optimization without assuming low-dimensional structure.

## Publications

- **Real-time rendering-based surgical instrument tracking via evolutionary optimization.** Hanyang Hu, Zekai Liang, Florian Richter, and Michael C. Yip. Proceedings of the IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS), 2026. Accepted. [Paper on arXiv](https://arxiv.org/abs/2603.11404)
- **Robust surgical robotic instrument tracking via sequential multi-cue fusion and sim-to-real self-training.** Hanyang Hu, Zekai Liang, Florian Richter, and Michael C. Yip. arXiv preprint, 2026. Under review. [Preprint on arXiv](https://arxiv.org/abs/2610.05491)

## Selected Course Projects

- **Learning Table Tennis Serve Reception under Uncertain Dynamics**, ECE 276C: Robot Manipulation and Control, September to December 2026. Used physics-based simulation and model-based planning to generate privileged expert demonstrations under known ball dynamics. Learned spin estimation and real-time strike prediction from vision and kinematics via privileged imitation learning, followed by actor-critic reinforcement learning. Achieved a 61.7% legal return rate under unseen dynamics.

- [Forced Variational Integrator Networks on the Unit Quaternion Group]({{ '/portfolio/009-S3FVIN/' | relative_url }}), September to December 2025. Extended LieFVINs for physics-informed learning of robot dynamics using unit quaternions instead of rotation matrices, enforced quaternion sign invariance, and improved training convergence over the rotation-matrix baseline.

## Teaching

- **Reader (Instructional Assistant), UC San Diego**, September to December 2026. Responsibilities include preparing grading rubrics, grading homework and exams, and proctoring exams for ECE 250 (Random Processes), taught by Parinaz Naghizadeh.

## Academic Service

- **Peer reviewer**, 2026. IEEE Robotics and Automation Letters (RA-L) and IEEE International Conference on Robotics and Automation (ICRA 2027).

## Honors and Awards

- **Ho Family Prize**, National University of Singapore, 2025. Awarded to the best overall student in applied mathematics.
- **Dean’s List**, National University of Singapore, 2024–25, Semester 2.
- **Second place, RoboMaster University League North America (3v3)**, 2023. Software team lead for NUS Calibur Robotics.

## Technical Skills

- **Machine learning:** Python, PyTorch, GPyTorch, NumPy, and KeOps.
- **Robotics and computer vision:** MuJoCo, Isaac Sim, OpenCV, PyTorch3D, and NvDiffRast.

## Standardized Tests

- **GRE:** Verbal 160, Quantitative 168, Analytical Writing 4.0.
- **IELTS Academic:** Overall 8.0.
