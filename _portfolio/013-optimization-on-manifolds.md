---
title: "Optimization on Manifolds for High-Dimensional Bayesian Optimization"
excerpt: "A MATH 273B project on learning low-dimensional subspaces with Gaussian processes and optimization on the Stiefel manifold.<br/><img src='/portfolio/013-optimization-on-manifolds/subspace-alignment.png' alt='Learning curves for recovering a six-dimensional subspace in a 50-dimensional synthetic Ackley problem'>"
collection: portfolio
permalink: /portfolio/optimization-on-manifolds/
---

[GitHub repository](https://github.com/hanyang-hu/automatic_subspace_determination)

I completed this project for UC San Diego’s MATH 273B with Prof. Melvin Leok. An expensive black-box function can have many inputs but vary mainly along a few directions. I wanted to know whether a Gaussian process could learn those directions from the data it collects during Bayesian optimization.

## Learning the subspace

I represented the subspace with a projection matrix whose columns are orthonormal. These matrices form the Stiefel manifold. I implemented an Adam update that projects its search direction into the tangent space and uses a QR retraction to keep the updated matrix orthonormal. The composite Gaussian process kernel combines a kernel in the learned subspace with a weighted full-space term to capture variation outside that subspace.

## What the experiments showed

I compared four Gaussian process models on synthetic Ackley, Lévy, and Rastrigin problems with a six-dimensional subspace embedded in 50 dimensions. The standard full-space GP performed best on all three Bayesian optimization benchmarks. In a separate Ackley experiment, the composite kernel recovered the true subspace with fewer samples than the other embedding models, but reliable alignment generally took more than 1,000 samples. That exceeded the query budget in the optimization experiments.

![Grassmann distance to the true subspace versus dataset size for the composite, unconstrained linear embedding, and projected models.](/portfolio/013-optimization-on-manifolds/subspace-alignment.png)

*Lower Grassmann distance means closer agreement with the true subspace. Figure 5(b) from my course report.*

One follow-up I discussed with Prof. Leok was using Hamiltonian Monte Carlo on the Stiefel manifold to account for uncertainty in the embedding when data are scarce.
