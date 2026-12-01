---
title: "Real-time Surgical Instrument Tracking with Evolutionary Optimization"
excerpt: "A brief note on our IROS 2026 paper about CMA-ES, batched rendering, and online surgical-instrument tracking.<br/><img src='/portfolio/010-rendering-based-surgical-instrument-tracking/cover.png' alt='Overview of the rendering-based surgical instrument tracking framework'>"
collection: portfolio
permalink: /portfolio/rendering-based-surgical-instrument-tracking/
---

[Paper](https://arxiv.org/abs/2603.11404) · [GitHub code](https://github.com/hanyang-hu/online_dvrk_tracking) · [IROS 2026 poster (PDF)](/files/iros-2026-surgical-instrument-tracking-poster.pdf)

Reliable pose estimation for surgical instruments is difficult for a rather geometric reason: only part of a long articulated tool is visible through the endoscopic camera, while cable-driven joints introduce kinematic offsets that are not well represented by the robot's raw joint readings. Keypoint-based methods can fail under blur, occlusion, and limited training data. Rendering-based methods use stronger geometric information, but conventional gradient-based optimization is often slow and sensitive to initialization.

In our IROS 2026 paper, with Zekai Liang, Florian Richter, and Michael C. Yip, we replace the gradient-based inner loop with the **covariance matrix adaptation evolution strategy (CMA-ES)**. A GPU renderer evaluates candidate silhouettes in one batch. Each candidate state $$\Theta$$ contains the six-degree-of-freedom instrument pose and the visible wrist and jaw angles.

At iteration $$k$$, CMA-ES draws candidates from a **Gaussian search distribution** with mean $$\mu_k$$ and covariance $$\Sigma_k$$. It ranks them by loss and moves the mean toward the best $$m$$ candidates.

$$
\mu_{k+1}
=\mu_k+c_m\sum_{i=1}^{m}w_i(\Theta_{i,k}-\mu_k).
$$

Here $$\Theta_{i,k}$$ is the candidate at rank $$i$$, $$w_i$$ is its rank weight, and $$c_m$$ controls the size of the mean update. CMA-ES also adapts $$\Sigma_k$$ using the successful steps, changing which combinations of pose and joint angles it explores next.

For each candidate, $$S_\Theta(u)$$ is the rendered silhouette at pixel $$u$$ and $$M(u)$$ is the reference mask from image segmentation. The paper’s objective combines a **silhouette rendering loss** and a weighted **tool-tip reprojection loss** (Eqs. 5–6).

$$
\mathcal{L}(\Theta)
=\mathcal{L}_{\mathrm{mask}}(\Theta)
+\lambda_{\mathrm{kpt}}\mathcal{L}_{\mathrm{kpt}}(\Theta).
$$

$$
\begin{aligned}
\mathcal{L}_{\mathrm{mask}}(\Theta)
&=\sum_u\big(S_\Theta(u)-M(u)\big)^2 \\
&\quad+\lambda_{\mathrm{area}}
\left|\sum_u\big(S_\Theta(u)-M(u)\big)\right|.
\end{aligned}
$$

The first mask term measures pixelwise disagreement. The second penalizes a mismatch in the total foreground area, weighted by $$\lambda_{\mathrm{area}}$$. When two distinct tips are detected, $$\mathcal{L}_{\mathrm{kpt}}$$ compares their positions and midpoint with the projected tips, allowing either tip ordering and a pixel tolerance. The weight $$\lambda_{\mathrm{kpt}}$$ controls how much that alignment matters in the total loss.

A **constant-velocity Kalman filter** smooths the estimates and initializes the search distribution for the next frame. CMA-ES removes the need to differentiate through the renderer. Joint readings can be omitted from the state initialization, and the state can be extended to two instruments without designing a new set of intermediate features. This is what enables joint angle-free and bi-manual tracking within the same framework.

The most satisfying result is that the computationally simpler black-box formulation is also faster in practice. With three optimization iterations per frame, our method requires about 37% of the runtime of the differentiable-rendering baseline while improving pose reconstruction. In the fully online comparison, including segmentation, it reaches 43.34 FPS with a mask error of 0.1177, compared with 19.22 FPS and 0.2476 for the particle-filter baseline.

There are still clear limitations. Rendering-based estimation depends on accurate segmentation, and segmentation errors propagate directly into the recovered pose. The real-world dataset also does not contain frequent instrument-instrument occlusion, so the most difficult bi-manual cases remain insufficiently tested. Nevertheless, the project convinced me that evolutionary optimization is a practical tool for real-time inverse graphics when candidate evaluations can be parallelized efficiently.
