---
title: "Unstructured High-Dimensional Bayesian Optimization"
excerpt: "Reflections on my summer undergraduate research project in 2024.<br/><img src='/images/eggholder_2d.png'>"
collection: portfolio
---

[Report](UROPS_REPORT_Hu_Hanyang_Jonathan_Scarlett.pdf) \| [Slides](UROPS_SLIDE_Hu_Hanyang_Jonathan_Scarlett.pdf) \| [GitHub repository](https://github.com/hanyang-hu/unstructured_highdim_bo)

## Motivation

I completed this credit-bearing undergraduate research project (MA3288) with Prof. Jonathan Scarlett in the summer of 2024. The project began with the [dimensionality-scaled lengthscale prior](https://arxiv.org/abs/2402.02229) (DSP) proposed by Hvarfner et al. For two points sampled uniformly from a $D$-dimensional hypercube, the mean Euclidean distance grows on the order of $\sqrt{D}$. A stationary kernel with a fixed lengthscale therefore makes points appear progressively less correlated as dimension increases. DSP scales the prior mean of the Gaussian-process lengthscales by $\sqrt{D}$, imposing a low-complexity prior without assuming locality or a known active subspace.


The following figure from Hvarfner et al. shows the connection between lengthscale and model complexity:
![lengthscales and complexity](./low_complexity_exp.png)
<br />

## Lengthscale evolution

I investigated whether DSP could be improved by addressing unknown hyperparameters. In low-dimensional Bayesian optimization, methods such as [adaptive GP-UCB](https://jmlr.org/papers/v20/18-213.html) gradually shrink lengthscales to avoid persistent underfitting. Since DSP begins with a strong low-complexity assumption, a similar cooldown strategy appears natural.
![underfitting with small lengthscale](./unknown_hyp.png)


The difficulty is that a global cooldown preserves the initial relative ordering of automatic-relevance-determination (ARD) lengthscales. In high dimensions, those early estimates can be unreliable, and distinguishing active from inactive dimensions is itself part of the problem. I therefore tested meta-strategies that evolve either the prior or posterior lengthscale distribution while allowing the relative importance of dimensions to change.
![different in low and high dimensions](./unknown_hyp_high_dim.png)
## Soft Winsorization

I also explored simplifying the objective observations. Multiplying all observations by a constant does not help when BoTorch standardizes them. Instead, I applied a sigmoid transformation after standardization so that extreme observations are compressed toward the center. I called this **soft Winsorization** because it smoothly approximates the clipping used by ordinary Winsorization. In regression experiments, it sometimes made a deliberately low-complexity GP less sensitive to extreme observations.
![soft winsorization](./low_comp_GP_softW.png)
<br />

## What I learned

None of these methods consistently outperformed DSP across the benchmark suite. Initially, I attributed this to insufficient tuning. A later project on [UMAP](https://arxiv.org/abs/1802.03426), however, suggested a more structural concern: although pairwise distance grows like $\sqrt{D}$, its spread grows much more slowly. Dividing distances by $\sqrt{D}$ therefore compresses their relative variation, so that points can become nearly indistinguishable to the kernel.

Why, then, does vanilla Bayesian optimization work surprisingly well with DSP? My interpretation is that numerical stability deserves substantial credit: the prior supplies useful gradients for lengthscale estimation, and larger lengthscales also make acquisition functions easier to optimize. The low-complexity interpretation remains valuable, but it may not be the only—or even the dominant—mechanism. This project was a useful reminder that a method can work for reasons that are subtler than its first theoretical explanation.
