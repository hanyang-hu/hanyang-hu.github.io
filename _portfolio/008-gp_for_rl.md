---
title: "Efficient Gaussian Processes for Model-based Planning"
excerpt: "A brief summary of my final-year project at NUS.<br/><img src='/images/rl_env_overview.png'>"
collection: portfolio
---

[Report](FYP_REPORT_Hu_Hanyang_Jonathan_Scarlett.pdf) \| [Slides](FYP_PRESENTATION_Hu_Hanyang_Jonathan_Scarlett.pdf) \| [GitHub repository](https://github.com/hanyang-hu/gp-mbrl)

## Summary

**How can a planning agent learn useful dynamics from limited interaction without making online inference prohibitively expensive?** This was the central question of my final-year study project at NUS, supervised by Prof. Jonathan Scarlett. The work was exploratory: I reproduced and combined ideas from scalable Gaussian-process inference and TD-MPC-style planning, then evaluated several small modifications rather than presenting a finished new algorithm.

Model-based reinforcement learning (MBRL) learns a dynamics model and uses it to evaluate candidate actions before execution. Gaussian processes (GPs) offer a flexible way to learn from limited data, but exact training and inference scale poorly. The project tested whether scalable GP corrections to neural dynamics and reward models could improve sample efficiency at a practical runtime.

## Key Ideas and Tricks

1. **TD-MPC-style planning in observation space.** I used the encoder-free variant of TD-MPC. The planner starts from the observed environment state and predicts the next state and reward directly in those coordinates. It ranks candidate action sequences using predicted rewards over a short horizon plus a learned terminal action value.

2. **GP correction of MLP predictions.** A multilayer perceptron (MLP) supplies the base predictions. Independent GPs learn residuals for each next-state coordinate and for the reward. The planner adds the GP posterior means to the MLP predictions during rollouts.

3. **Decoupled training and inference.** I fit kernel hyperparameters on subsampled minibatches and used variational conditioning to construct an inducing-point posterior. For a fixed inducing set, per-query prediction cost stays independent of the size of the replay dataset.

4. **Deep kernel learning (DKL).** A learned feature map transforms state–action pairs inside the GP kernel. The dynamics model still predicts the next environment state for planning.

For a rollout of $H$ model steps, the planner scores the sequence by

$$
G=\sum_{t=0}^{H-1}\gamma^t\hat r_t+\gamma^H Q(s_H,a_H),
$$

where $\hat r_t$ is the predicted reward, $\gamma$ is the discount factor, and $Q(s_H,a_H)$ estimates the return beyond the rollout using the final predicted state $s_H$ and an action $a_H$ from the learned policy. The main experiments used $H=5$, so the terminal estimate lets the planner account for longer-term rewards with five dynamics predictions per candidate.

## Some Findings

1. GP-corrected models matched or outperformed the encoder-free TD-MPC baseline on most tasks. On Swimmer, the baseline performed best. Total runtime was typically about $1.5\times$ the baseline on smaller tasks and about $2$–$3\times$ for most HalfCheetah variants. The implementation evaluated the base model and GP correction sequentially.

2. Matérn kernels were often more effective in environments with abrupt, contact-driven dynamics. A plausible explanation is that their weaker smoothness assumptions better match these transitions; I regard this as an empirical observation rather than a definitive causal conclusion.

3. DKL generally required fewer inducing points to reach a target approximation error, but sometimes introduced extra runtime and reduced sample efficiency.

4. Higher-dimensional environments still required many inducing points. I explored local kernel interpolation and a preliminary “dynamical local projection” method, but neither was mature enough to resolve this limitation.

## Reflections

By the end of the project, Gaussian processes had lost some of their mystique. They are not a universally superior alternative to neural networks; they offer a different collection of inductive biases and computational tradeoffs. The experiments suggest that hybrid models are most useful when uncertainty and sample efficiency matter, the effective dimension remains manageable, and the implementation can exploit parallelism. Modern numerical methods make these classical models worth revisiting, but they do not remove the need to choose them judiciously.

