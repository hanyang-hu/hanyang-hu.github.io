---
title: "Robust Surgical Robotic Instrument Tracking via Sequential Multi-Cue Fusion and Sim-to-Real Self-Training"
collection: publications
category: preprints
permalink: /publication/robust-surgical-instrument-tracking
project_url: /portfolio/robust-surgical-instrument-tracking/
excerpt: "A method for adapting surgical instrument tracking to unlabeled endoscopic video using visual cues and robot joint measurements. GitHub release pending."
date: 2026-10-04
venue: "arXiv preprint"
paperurl: "https://arxiv.org/abs/2610.05491"
citation: 'Hanyang Hu, Zekai Liang, Florian Richter, and Michael C. Yip. (2026). &quot;Robust Surgical Robotic Instrument Tracking via Sequential Multi-Cue Fusion and Sim-to-Real Self-Training.&quot; <i>arXiv:2610.05491</i>.'
---

Surgical instrument trackers need reliable visual features, but labeling real endoscopic video is time-consuming. We train a feature detector on synthetic images and adapt it to unlabeled real video using the tracker’s own estimates.

An extended Kalman filter combines measured robot joint states with detected keypoints, shaft boundaries, and cues from segmentation masks to refine instrument pose and visible joint angles. We smooth the resulting trajectories offline and project them back into the video to generate training labels. On real videos, self-training improved every keypoint metric we evaluated, and the resulting tracker was faster and more accurate than the methods we compared against.

[Project note](/portfolio/robust-surgical-instrument-tracking/) · GitHub release pending
