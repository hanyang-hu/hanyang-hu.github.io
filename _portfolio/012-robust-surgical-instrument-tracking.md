---
title: "Robust Surgical Instrument Tracking with Sim-to-Real Self-Training"
excerpt: "We use a tracker to generate training labels from real endoscopic video and improve a feature detector trained in simulation.<br/><img src='/portfolio/012-robust-surgical-instrument-tracking/workflow.png' width='1573' height='596' alt='Full workflow for adapting a surgical instrument tracker to real video through multi-cue fusion and self-training'>"
collection: portfolio
featured: true
permalink: /portfolio/robust-surgical-instrument-tracking/
---

[Preprint](https://arxiv.org/abs/2610.05491) · GitHub release pending

Feature-based tracking can estimate surgical instrument pose quickly, but a detector trained in simulation can struggle with unfamiliar backgrounds and partial occlusion. In this work with Zekai Liang, Florian Richter, and Michael C. Yip, we use the tracker’s own estimates to adapt the detector to real endoscopic video without manually labeling that footage.

![A detector predicts keypoints, shaft edges, and masks. A filter and smoother combine those cues with robot kinematics, and the estimated trajectory provides labels for fine-tuning.](/portfolio/012-robust-surgical-instrument-tracking/workflow.png)

*Self-training workflow from Figure 2 of the preprint ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)).*

## How the tracker generates training labels

We first train a detector on rendered images. On unlabeled real video, an **extended Kalman filter (EKF)** combines detected keypoints, shaft edges, and mask cues with robot joint measurements to estimate the instrument’s pose and visible joint angles. Algorithm 1 of the preprint gives the update in **information form**, where each accepted cue contributes according to its measurement uncertainty.

**Intuition for the multi-cue EKF update.** With the cue matches fixed, one linearized correction can be understood as an uncertainty-weighted least-squares problem. Let $$x^-$$ be the predicted state and $$P^-$$ its covariance. For each accepted cue $$i$$, $$z_i$$ is the detection, $$h_i(x^-)$$ is the predicted feature, $$R_i$$ is the detection covariance, and $$H_i$$ is the Jacobian of $$h_i$$ at $$x^-$$. The equivalent objective for the state correction $$\delta$$ is

$$
\min_{\delta}\;
\lVert\delta\rVert_{(P^-)^{-1}}^2
+\sum_i\lVert z_i-h_i(x^-)-H_i\delta\rVert_{R_i^{-1}}^2.
$$

Here $$\lVert v\rVert_A^2=v^\top A v$$ is the squared length weighted by the matrix $$A$$. The first term penalizes departures from the predicted state, and the second penalizes disagreement with the detections. A diffuse keypoint heatmap gives a larger covariance, so the corresponding discrepancy has less influence on the correction.

An offline **Rauch–Tung–Striebel smoother** uses later frames to refine earlier state estimates. We then project the smoothed instrument geometry back into each image to generate **pseudo-labels** for keypoints, shaft edges, and masks. We use a **confidence weight** $$c_t$$ to control how much each frame $$t$$ contributes to fine-tuning.

$$
c_t=\exp\!\left[
-\left(\frac{d_t^{\mathrm{kp}}}{\sigma_{\mathrm{kp}}}\right)^2
-\left(\frac{d_t^{\mathrm{edge}}}{\sigma_{\mathrm{edge}}}\right)^2
\right].
$$

To compute $$d_t^{\mathrm{kp}}$$ and $$d_t^{\mathrm{edge}}$$, we compare detections with features projected from the smoothed state $$x_t^{\mathrm{sm}}$$. For each matched cue, the covariance-normalized distance $$d_i$$ is

$$
d_i=\sqrt{r_i^\top R_i^{-1}r_i},
\qquad r_i=z_i-h_i(x_t^{\mathrm{sm}}).
$$

We average these distances separately over keypoints and shaft edges. The positive scales $$\sigma_{\mathrm{kp}}$$ and $$\sigma_{\mathrm{edge}}$$ set how quickly confidence falls as those discrepancies grow. Frames with too few matched keypoints or confidence below a threshold receive zero weight during fine-tuning.

## Tracking results

Self-training improved every keypoint metric we evaluated on real video. On 16 SurgPose test trajectories, the online tracker used keypoints and shaft edges and reached 179 frames per second, compared with 29 for our earlier rendering-based tracker. Mean keypoint reprojection error dropped from 20.5 to 9.2 pixels in the same comparison.
