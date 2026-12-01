---
title: "Robust Surgical Instrument Tracking with Sim-to-Real Self-Training"
excerpt: "We use a tracker to generate training labels from real endoscopic video and improve a feature detector trained in simulation.<br/><img src='/portfolio/012-robust-surgical-instrument-tracking/workflow.png' width='1573' height='596' alt='Full workflow for adapting a surgical instrument tracker to real video through multi-cue fusion and self-training'>"
collection: portfolio
permalink: /portfolio/robust-surgical-instrument-tracking/
---

[Preprint](https://arxiv.org/abs/2610.05491) · GitHub release pending

Feature-based tracking can estimate surgical instrument pose quickly, but a detector trained in simulation can struggle with unfamiliar backgrounds and partial occlusion. In this work with Zekai Liang, Florian Richter, and Michael C. Yip, we use the tracker’s own estimates to adapt the detector to real endoscopic video without manually labeling that footage.

![A detector predicts keypoints, shaft edges, and masks. A filter and smoother combine those cues with robot kinematics, and the estimated trajectory provides labels for fine-tuning.](/portfolio/012-robust-surgical-instrument-tracking/workflow.png)

*Self-training workflow from Figure 2 of the preprint ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)).*

## How the tracker generates training labels

We first train a detector on rendered images. On unlabeled real video, an **extended Kalman filter** combines detected keypoints, shaft edges, and mask cues with robot joint measurements to estimate the instrument’s pose and visible joint angles.

For one frame, let $x^-$ be the predicted state and $P^-$ its covariance. For each matched cue $i$, $z_i$ is the detection, $h_i(x^-)$ is the feature predicted from the instrument geometry, and $R_i$ is the detection covariance. The filter linearizes the prediction with the Jacobian $H_i$ of $h_i$ at $x^-$ and finds a state correction $\delta$ by **uncertainty-weighted least squares**.

$$
\min_{\delta}\;
\|\delta\|_{(P^-)^{-1}}^2
+\sum_i\|z_i-h_i(x^-)-H_i\delta\|_{R_i^{-1}}^2.
$$

Here $\|v\|_A^2=v^\top A v$ is the squared length weighted by the matrix $A$. The first term keeps the corrected state $x^-+\delta$ close to the prediction. The second moves it toward the detections. A diffuse keypoint heatmap gives a larger covariance, so the corresponding discrepancy has less influence on the update.

An offline **Rauch–Tung–Striebel smoother** uses later frames to refine earlier state estimates. We then project the smoothed instrument geometry back into each image to generate **pseudo-labels** for keypoints, shaft edges, and masks. We use a **confidence weight** $c_t$ to control how much each frame $t$ contributes to fine-tuning.

$$
c_t=\exp\!\left[
-\left(\frac{d_t^{\mathrm{kp}}}{\sigma_{\mathrm{kp}}}\right)^2
-\left(\frac{d_t^{\mathrm{edge}}}{\sigma_{\mathrm{edge}}}\right)^2
\right].
$$

To compute $d_t^{\mathrm{kp}}$ and $d_t^{\mathrm{edge}}$, we measure each cue's distance $\|z_i-h_i(x_t^{\mathrm{sm}})\|_{R_i^{-1}}$ using the smoothed state $x_t^{\mathrm{sm}}$ and average separately over keypoints and shaft edges. The positive scales $\sigma_{\mathrm{kp}}$ and $\sigma_{\mathrm{edge}}$ set how quickly confidence falls as those discrepancies grow. Frames with too few matched keypoints or confidence below a threshold receive zero weight during fine-tuning.

## Tracking results

Self-training improved every keypoint metric we evaluated on real video. On 16 SurgPose test trajectories, the online tracker used keypoints and shaft edges and reached 179 frames per second, compared with 29 for our earlier rendering-based tracker. Mean keypoint reprojection error dropped from 20.5 to 9.2 pixels in the same comparison.
