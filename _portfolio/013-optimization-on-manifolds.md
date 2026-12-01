---
title: "Optimization on Manifolds for High-Dimensional Bayesian Optimization"
excerpt: "A MATH 273B project on learning low-dimensional subspaces with Gaussian processes and optimization on the Stiefel manifold.<br/><img src='/portfolio/013-optimization-on-manifolds/subspace-alignment.png' alt='Learning curves for recovering a six-dimensional subspace in a 50-dimensional synthetic Ackley problem'>"
collection: portfolio
permalink: /portfolio/optimization-on-manifolds/
---

[Course report (PDF)](/portfolio/013-optimization-on-manifolds/MATH273B_report.pdf) · [GitHub repository](https://github.com/hanyang-hu/automatic_subspace_determination)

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

Here $Q$ has orthonormal columns and $R$ is upper triangular with a positive diagonal, which fixes the signs of the columns of $Q$.

## The composite kernel

The **composite Gaussian process kernel** combines similarity in the learned subspace with similarity in the original input space. For two inputs $$x$$ and $$x'$$, the report defines the kernel in Eq. (3.1).

$$
k_{\mathrm{ASD}}(x,x')
=k_\theta(W^\top x,W^\top x')
+\varepsilon\,k_{\theta'}(x,x').
$$

The first term compares the projected coordinates $$W^\top x$$ and $$W^\top x'$$. The second compares the original inputs. Both terms use **radial basis function (RBF) kernels** by default, with separate lengthscales. If two inputs project to the same point, the first term treats them as identical. The second can still distinguish them using the original coordinates.

The positive weight $$\varepsilon$$ controls the contribution of the full-space term. A **half-Cauchy prior** favors small weights while allowing larger values when the data support variation outside the learned subspace.

## What the experiments showed

I compared four Gaussian process models on synthetic Ackley, Lévy, and Rastrigin problems with a six-dimensional subspace embedded in 50 dimensions. The standard full-space GP performed best on all three Bayesian optimization benchmarks. In a separate Ackley experiment, the composite kernel recovered the true subspace with fewer samples than the other embedding models, but reliable alignment generally took more than 1,000 samples. That exceeded the query budget in the optimization experiments.

![Grassmann distance to the true subspace versus dataset size for the composite, unconstrained linear embedding, and projected models.](/portfolio/013-optimization-on-manifolds/subspace-alignment.png)

*Lower Grassmann distance means closer agreement with the true subspace. Figure 5(b) from my course report.*

## Sampling plausible subspaces

With only a few evaluations, two subspaces can explain the observed values equally well and still disagree about which point to try next. One follow-up I discussed with Prof. Leok was using **Hamiltonian Monte Carlo (HMC)** to sample several plausible embeddings and carry that disagreement into the optimizer's decisions.

HMC uses short simulations of motion to propose new embeddings. Each simulation starts at the current embedding matrix with a randomly chosen direction and speed. As the matrix moves, gradients tell the sampler how the probability of an embedding changes. An accept-or-reject check lets the sampler spend more time among embeddings that are better supported by the data and the prior assumptions. Simulating the motion on the **Stiefel manifold** keeps the matrix columns orthonormal, so each proposal still represents a valid embedding.

Each sampled embedding would give a Gaussian process prediction for an untested point. Combining those predictions would account for uncertainty within each model and for disagreement about which directions matter. The optimizer could then use that combined uncertainty, along with the predicted value, to decide where to evaluate next.
