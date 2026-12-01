---
title: "Optimization on Manifolds for High-Dimensional Bayesian Optimization"
excerpt: "A MATH 273B project on learning low-dimensional subspaces with Gaussian processes and optimization on the Stiefel manifold.<br/><img src='/portfolio/013-optimization-on-manifolds/subspace-alignment.png' alt='Learning curves for recovering a six-dimensional subspace in a 50-dimensional synthetic Ackley problem'>"
collection: portfolio
permalink: /portfolio/optimization-on-manifolds/
---

[GitHub repository](https://github.com/hanyang-hu/automatic_subspace_determination)

I completed this project for UC San Diego’s MATH 273B with Prof. Melvin Leok. An expensive black-box function can have many inputs but vary mainly along a few directions. I wanted to know whether a Gaussian process could learn those directions from the data it collects during Bayesian optimization.

## Learning the subspace

I represented the subspace with a matrix $W\in\mathbb{R}^{D\times d}$, where $D$ is the input dimension and $d$ is the subspace dimension. Its columns form an orthonormal basis, so $W^\top W=I_d$ and $W^\top x$ gives the low-dimensional coordinates of an input $x$. The set of these matrices is the **Stiefel manifold**.

Given the current matrix $W_t$, Adam computes the direction $A_t=\hat m_t/(\sqrt{\hat v_t}+\epsilon)$ elementwise. Here $\hat m_t$ and $\hat v_t$ are bias-corrected running averages of the gradient and its square, and $\epsilon>0$ keeps the denominator away from zero. I use a **tangent-space projection** to obtain a direction $Z_t$ that preserves orthonormality to first order.

$$
Z_t=A_t-W_t\operatorname{sym}(W_t^\top A_t),
\qquad \operatorname{sym}(B)=\tfrac12(B+B^\top).
$$

The projected direction satisfies $W_t^\top Z_t+Z_t^\top W_t=0$, so the linear change in $W_t^\top W_t$ vanishes. For a step size $\eta>0$, the **QR retraction** restores exact orthonormality after the step.

$$
W_t-\eta Z_t=QR,\qquad W_{t+1}=Q.
$$

Here $Q$ has orthonormal columns and $R$ is upper triangular with a positive diagonal, which fixes the signs of the columns of $Q$. The **composite Gaussian process kernel** combines a kernel in the learned subspace with a weighted full-space term to capture variation outside that subspace.

## What the experiments showed

I compared four Gaussian process models on synthetic Ackley, Lévy, and Rastrigin problems with a six-dimensional subspace embedded in 50 dimensions. The standard full-space GP performed best on all three Bayesian optimization benchmarks. In a separate Ackley experiment, the composite kernel recovered the true subspace with fewer samples than the other embedding models, but reliable alignment generally took more than 1,000 samples. That exceeded the query budget in the optimization experiments.

![Grassmann distance to the true subspace versus dataset size for the composite, unconstrained linear embedding, and projected models.](/portfolio/013-optimization-on-manifolds/subspace-alignment.png)

*Lower Grassmann distance means closer agreement with the true subspace. Figure 5(b) from my course report.*

One follow-up I discussed with Prof. Leok was using **Hamiltonian Monte Carlo** on the Stiefel manifold to account for uncertainty in the embedding when data are scarce. With only a few objective evaluations, several different subspaces can explain the observed values while giving different predictions at untested points. Sampling projection matrices from their posterior on the Stiefel manifold would keep their columns orthonormal. Averaging the Gaussian process predictions over those samples would carry uncertainty about which directions matter into the choice of where to evaluate next.
