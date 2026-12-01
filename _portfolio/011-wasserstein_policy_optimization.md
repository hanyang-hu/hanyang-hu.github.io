---
title: "Wasserstein Policy Optimization"
excerpt: "A MATH 277A course project on transporting stochastic policies through action space.<br/><img src='/portfolio/011-wasserstein_policy_optimization/cover.png' alt='Comparison of policy gradient, natural policy gradient, and Wasserstein policy optimization'>"
collection: portfolio
permalink: /portfolio/wasserstein-policy-optimization/
---

[Report](/portfolio/011-wasserstein_policy_optimization/MATH277A_Wasserstein_Policy_Optimization_Report.pdf) \| [Slides](/portfolio/011-wasserstein_policy_optimization/MATH277A_Wasserstein_Policy_Optimization_Slides.pdf) \| [GitHub repository](https://github.com/hanyang-hu/wpo_exp)

I completed this study project for MATH 277A at UC San Diego, taught by Prof. Xiaochuan Tian. The method is not my own: my goal was to understand [Wasserstein Policy Optimization](https://arxiv.org/abs/2505.00663) (WPO) from the underlying optimal-transport geometry, then reproduce its qualitative behavior in small numerical experiments with a simplified implementation.

## Why transport a policy?

Ordinary policy gradient improves a **stochastic policy** by reweighting the log-likelihood of sampled actions according to scalar value estimates. Deterministic policy gradient instead differentiates the critic with respect to the action, which uses local geometry in action space but requires a deterministic policy and a separate exploration mechanism. WPO retains a stochastic policy while moving its probability mass along directions determined by the **action-value gradient**.

For a fixed state $s$, let $\pi_t(a\mid s)$ be the density of action $a$ at optimization time $t$. The action value $Q^{\pi_t}(s,a)$ is the expected discounted return from taking $a$ in state $s$ and then following $\pi_t$. The **Wasserstein gradient flow** follows a **continuity equation** in action space.

$$
\partial_t\pi_t(a\mid s)
+ \nabla_a\!\cdot\!\left(\pi_t(a\mid s)\,\nabla_a Q^{\pi_t}(s,a)\right)=0.
$$

The divergence term measures the net flow of probability out of a region. To see what the flow does to one action, take a small step of size $\eta>0$ along its velocity.

$$
a_{\mathrm{new}}=a+\eta\,\nabla_a Q^{\pi_t}(s,a).
$$

For example, if the value of a scalar action is $Q(a)=-a^2/2$, this step gives $a_{\mathrm{new}}=(1-\eta)a$. With $0<\eta<1$, the entire action distribution contracts toward the optimum at zero.

For a policy $\pi_\theta$ parameterized by $\theta$, WPO approximates that transport by changing the parameters. At the fixed state $s$, let $g_\theta(a)=\nabla_\theta\log\pi_\theta(a\mid s)$ be the gradient of the log-density with respect to the parameters. Let $J_a g_\theta(a)$ be its Jacobian with respect to the action. The **Fisher information matrix** is $F_\theta=\mathbb{E}[g_\theta(a)g_\theta(a)^\top]$, where the expectation is over actions from the current policy. When $F_\theta$ is invertible, the update uses its inverse to scale the step.

$$
\Delta\theta
=\eta F_\theta^{-1}\,
\mathbb{E}\!\left[J_a g_\theta(a)\,\nabla_a Q^{\pi_\theta}(s,a)\right].
$$

The mixed derivative converts a direction in action space into a direction in parameter space. The Fisher matrix scales the step according to how sensitive the policy distribution is to changes in its parameters. For a diagonal Gaussian policy, the repository uses a simplified analytic scaling that avoids constructing the full neural-network Fisher matrix.

## Experiments

The [repository](https://github.com/hanyang-hu/wpo_exp) contains my small implementation of two experiments based on the WPO paper. These are pedagogical reproductions, not new benchmark results.

1. **Mixture of Gaussians.** In a one-dimensional objective with two optima, I compared policy gradient, natural policy gradient, and WPO. The WPO update transported mass toward both modes in a stable and balanced manner, while the other updates were more susceptible to premature variance shrinkage or mode collapse. This reproduces the qualitative observation in the original paper rather than serving as a broad benchmark.

2. **Inverted pendulum.** I compared policy gradient, deterministic policy gradient, and WPO inside a common DDPG-style actor-critic implementation. A raw critic-weighted likelihood gradient was unstable in this off-policy setting, so I also evaluated a sample-based value baseline. With that correction, WPO achieved learning behavior comparable to deterministic policy gradient and regularized policy gradient without manually specified exploration noise.

The pendulum experiment also exposed an important limitation: without KL or entropy regularization, the stochastic WPO policy quickly became nearly deterministic. This is harmless for a simple task with an almost deterministic optimal controller, but it can cause premature collapse in more difficult problems. My implementation intentionally omits several stabilization techniques from the official implementation, so I interpret the results as a geometric demonstration rather than evidence that WPO should replace established actor-critic algorithms.

## Reflection

The most useful aspect of this reproduction was conceptual. WPO treats policy optimization as motion in a space of probability measures, where the metric reflects the geometry of the action space. Working through the derivation and experiments connected optimal transport, gradient flows, and continuous-control reinforcement learning in a concrete way. It also showed me where the elegant functional picture becomes difficult in practice: one still needs an accurate critic, a tractable projection into the parameterized policy family, and regularization that prevents the transported distribution from collapsing too early.
