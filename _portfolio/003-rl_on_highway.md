---
title: "Reinforcement Learning in the HighwayEnv"
excerpt: "A personal project to implement RL methods and test on the HighwayEnv.<br/><img src='/images/highway_env.gif'>"
collection: portfolio
---

Links to the code: [social attention](https://github.com/hanyang-hu/social-attention-exp) \| [behavioral cloning & implicit Q learning](https://github.com/hanyang-hu/imitation-learning-exp) \| [state space models](https://github.com/hanyang-hu/ssm-planning-exp).

I started these experiments because many robotics observations are naturally sets rather than fixed feature vectors. A detector, for example, returns a variable collection of object boxes for which the ordering is arbitrary. This motivates permutation-invariant encoders such as [Deep Sets](https://arxiv.org/abs/1703.06114) and [Social Attention](https://arxiv.org/abs/1911.12250). I implemented both in [HighwayEnv](https://github.com/Farama-Foundation/HighwayEnv); in my behavioral-cloning experiments, the social-attention encoder produced the better driving policy, although the comparison was small and not exhaustively tuned.

## From online RL to imitation learning

My initial DQN and SAC experiments were unstable. The continuous-action SAC agent behaved erratically, while the discrete-action experiments exhibited high variance and occasional catastrophic forgetting. A latent state-space model with cross-entropy-method planning was also unsuccessful; the repository records an average planning return of 11.99 and correctly treats it as a negative result rather than a competitive method.

I therefore shifted to behavioral cloning and [Implicit Q-Learning](https://arxiv.org/abs/2110.06169). I collected demonstrations manually and found that the learned policy reproduced recognizable habits in the data, such as staying in the rightmost lane when possible and accelerating until blocked. In a 50-episode evaluation, the revised, more safety-aware demonstration set yielded a mean behavioral-cloning return of 25.69. The IQL implementation reached 27.10, but I do not regard that number as conclusive because the original reward distribution was heavily concentrated near one and required filtering.

<img src='/images/highway_env.gif' alt="A behavioral-cloning policy driving in HighwayEnv">

## Lessons from the dataset

The most useful outcome was understanding the data problems. Rewards were almost always close to one, with crashes forming a very small fraction of the transitions. The demonstration data were also imbalanced because the ego vehicle selected `IDLE` most of the time. I used [focal loss](https://arxiv.org/abs/1708.02002) for the latter issue and recollected demonstrations after discovering that the first input-recording hook stored incorrect actions. These details mattered more than changing the RL algorithm.

## Potential-based shaping for robot navigation

I also used the same implementation of IQL, combined with [reward shaping](https://people.eecs.berkeley.edu/~russell/papers/icml99-shaping.pdf), to explore the potential for learning-based navigation using an OpenCV-based simulator (for the [RoboMaster University League](https://www.robomaster.com/en-US/robo/college-league?djifrom=nav) robotics competition) wrapped as a [Gym environment](https://gymnasium.farama.org/). The observation is based on the localization result from a particle filter (also implemented by the team I lead). While the code isn't publicly available, you can view how it performs below:
<br/><img src='./screen_recording_iql.gif' alt="IQL GIF"><br/>

The shaded robot represents the state estimated by a particle filter. I used the potential-based shaping term

$$
F(s,a,s') = \gamma\Phi(s') - \Phi(s),
$$

with

$$
\Phi(s) = -\left(\alpha\,\operatorname{dist}(s,g) + \beta\,\operatorname{repulsion}(s)\right),
\qquad
\operatorname{repulsion}(s)=c^{-d(s)/\ell},
$$

where $\alpha,\beta>0$, $c,\ell>0$, and $d(s)$ is the minimum distance from the current state to an obstacle. This second experiment reinforced the same conclusion: the structure and quality of the training signal can dominate the choice of learning algorithm.
