---
title: "Learning Robotic Table Tennis Serve Reception"
excerpt: "An ECE 276C project on learning to return spinning serves under uncertain ball dynamics.<br/><img src='/portfolio/014-robotic-table-tennis/match-cover.gif' width='720' height='288' alt='Two simulated FANUC arms exchanging shots across a table tennis net'>"
collection: portfolio
permalink: /portfolio/robotic-table-tennis/
---

[Course report (PDF)](/portfolio/014-robotic-table-tennis/ECE276C_Hanyang_Report.pdf)

For my UC San Diego ECE 276C project, I simulated table tennis with two rail-mounted FANUC arms in MuJoCo. Returning a serve requires choosing where and when to meet the ball, as well as how to orient and move the racket. Spin bends the flight path and changes the bounce, so a small forecasting error can make a planned swing miss.

<figure>
  <video controls playsinline preload="none" width="1120" height="630" style="width: 100%; height: auto" poster="/portfolio/014-robotic-table-tennis/match-poster.jpg" aria-label="Slow-motion table tennis points between two simulated FANUC arms">
    <source src="/portfolio/014-robotic-table-tennis/match-highlights.mp4" type="video/mp4">
    <a href="/portfolio/014-robotic-table-tennis/match-highlights.mp4">Watch the match highlights (MP4)</a>
  </video>
  <figcaption>Slow-motion points between the simulator’s model-based controllers. The amber trail follows the ball, and the cyan arrow shows the spin axis.</figcaption>
</figure>

## From model-based planning to a learned strike

A grid-search planner used the simulator’s true spin and physical parameters to generate feasible strikes that landed legally. I trained a policy to imitate those strikes using ball position and velocity plus fixed-camera RGB observations. Frozen DINOv3 features from a wide view and a ball-centered crop fed a causal temporal encoder that estimated spin and supplied context for strike prediction.

I then refined the policy with **accelerated parameterized reward gradients (APRG)**. A critic estimated swing feasibility, the chance of a legal return, and the quality of that return based on placement, speed, and spin. The final controller forecast the interception point, checked the resulting joint trajectory, and tracked it with computed-torque control.

<figure>
  <video controls playsinline preload="none" width="1280" height="510" style="width: 100%; height: auto" poster="/portfolio/014-robotic-table-tennis/comparison-poster.jpg" aria-label="Side-by-side serve reception comparisons that show the effects of policy refinement and RGB observations">
    <source src="/portfolio/014-robotic-table-tennis/serve-reception-comparison.mp4" type="video/mp4">
    <a href="/portfolio/014-robotic-table-tennis/serve-reception-comparison.mp4">Watch the policy comparisons (MP4)</a>
  </video>
  <figcaption>On a short sidespin serve, the visual policy’s swing passes the checks after refinement. On a long backspin serve, visual APRG makes a legal return while the kinematics-only policy’s swing is rejected.</figcaption>
</figure>

## What the experiments showed

On 120 unseen serves with physics outside the training ranges, visual APRG made **74 legal returns (61.7%)**, compared with 51 (42.5%) for visual imitation learning and 57 (47.5%) for kinematics-only APRG. The model-based baseline made 73 (60.8%) and achieved nearly identical mean return quality. Median strike planning took **38.7 ms** for visual APRG and **5.40 s** for the baseline, about a **140× speedup**. Those timings cover strike planning. Camera rendering and visual encoding were measured separately.

All methods received exact simulated ball position and velocity. The results show how RGB observations and policy refinement helped under changes in ball dynamics with clean tracking. Sensitivity to tracking errors remains an open question.
