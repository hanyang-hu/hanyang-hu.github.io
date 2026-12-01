---
title: "Neural ODE and Optimal Control"
excerpt: "Course project for MA5232 Modeling and Numerical Simulations.<br/><img src='/images/neural_ode_init.png'>"
collection: portfolio
---

**Reference.** Prof. Li Qianxiao's [lecture notes on optimal control](https://bpb-us-w2.wpmucdn.com/blog.nus.edu.sg/dist/5/11890/files/2021/10/LectureNotes_MA5232_2021.pdf).

Links to the materials: [GitHub repository](https://github.com/hanyang-hu/neural-ode-exp).

## Formulation of Optimal Control Problems

Consider the ODE $\dot{x}(t) = f(t, x(t), u(t))$ for $t \in [t_0, t_1]$, with $x(t_0) = x_0$.

The Bolza problem with a Lagrangian $L(t, x(t), u(t))$ and a terminal cost function $\Phi(t_1, x(t_1))$ is stated below

$$
\displaylines{
    \inf_{u} J[u] = \int_{t_0}^{t_1} L(t, x(t), u(t))dt + \Phi(t_1, x(t_1)) \\\
    \text{ s.t. } \quad \dot{x}(t) = f(t, x(t), u(t)) \quad \text{ and } \quad x(t_0) = x_0.
}
$$

## Pontryagin’s Maximum Principle

By the **Pontryagin’s maximum principle (PMP)**, the optimal control $u^\ast$ and the corresponding state trajectory $x^\ast$ and co-state trajectory $p^\ast$ must satisfy

$$
\displaylines{
    \dot{x}^\ast(t) = \nabla_p H(t, x^\ast(t), p^\ast(t), u^\ast(t)), \qquad x^\ast(0)=x_0 \\\
    \dot{p}^\ast(t) =-\nabla_x H(t, x^\ast(t), p^\ast(t), u^\ast(t)), \qquad p^\ast(T)=-\nabla_x\Phi(x^\ast(T)) \\\
    H(t, x^\ast(t), p^\ast(t), u^\ast(t)) \geq H(t, x^\ast(t), p^\ast(t), u)
    \qquad \text{for all }u \in \mathbb{R}^m\text{ and a.e. }t \in [0,T].
}
$$

where the Hamiltonian $H(t,x, p, u) = p^\top f(t, x, u) - L(t, x, u)$.

The **method of successive approximations (MSA)** is based on the PMP.
<p align="center">
<img src='msa.png' alt='MSA Algorithm'>
</p>
**Remark.** We use $u(\cdot)$ to denote the control instead of $\theta(\cdot)$ as in the above algorithm. We will use $u(\cdot)$ unless otherwise mentioned.

Moreover, the update step
\\[
    u(t) \gets \text{argmax}_u H(t, x(t), p(t), u)
\\]
could be replaced by some gradient update rule
\\[
    u_t \gets u_t + \eta \cdot \nabla_u H(t, x_t, p_t, u_t)
\\]
according to the following improvement guarantee (subject to some mild assumptions)

$$
\displaylines{
    J[u^\prime] - J[u] \leq -(S[u^\prime] - S[u]) + C \int_{t_0}^{t_1} \|u_t^\prime - u_t\|^2 dt
}
$$

Here $x_t$ and $p_t$ are computed from the current control $u$. For a candidate control $v$, define $S[v]=\int_{t_0}^{t_1}H(t,x_t,p_t,v(t))\,dt$. The bound guarantees improvement when the increase in $S$ exceeds the quadratic penalty.

## Neural ODE

We attempt to interpret the **adjoint sensitivities algorithm** used in [Neural ODEs](https://arxiv.org/abs/1806.07366) in the context of optimal control. In particular, consider the Mayer problem for simplicity

$$
\displaylines{
    \inf_u J[u] = \Phi(x(t_1)) \\\
    \text{ s.t. } \qquad \dot{x}(t) = f(t, x(t), u(t)), \qquad t \in [t_0, t_1], \qquad x(t_0) = x_0.
}
$$

Assume that the control $u_\theta(\cdot)$ is parameterized by $\theta \in \Theta$ (for example, by an MLP). We can then reformulate the original problem as

$$
\displaylines{
    \inf_{\theta \in \Theta} J(\theta) = \Phi(x(t_1)) \\\
    \text{ s.t. } \qquad \dot{x}(t) = g(t, x(t), \theta(t)), \qquad t \in [t_0, t_1], \qquad x(t_0) = x_0.
}
$$

where $\theta(t) \equiv \theta$ is a constant and $g(t, x(t), \theta(t)) = f(t, x(t), u_\theta(t))$. By the adjoint sensitivities algorithm, the following gradient update rule with learning rate $\eta$ should be applied

$$
\displaylines{
    \theta_{\text{next}} \gets \theta - \eta \nabla_\theta J(\theta)
}
$$

where

$$
\displaylines{
    \nabla_\theta J(\theta) = -\int_{t_0}^{t_1}p(t)^\top \nabla_\theta g(t, x(t), \theta)dt \\\
    \text{ s.t.} \qquad \dot{x}(t) = \nabla_p H(t, x(t), p(t), \theta), \qquad x(0)=x_0 \\\
    \qquad \qquad \dot{p}(t) =-\nabla_x H(t, x(t), p(t), \theta), \qquad p(T)=-\nabla_x\Phi(x(T))
}
$$

Here $H(t,x,p,\theta)=p^\top g(t,x,\theta)$. The same parameter vector $\theta$ controls the entire trajectory, so each update sums the contributions from all time steps. An interior optimum makes that integrated gradient zero.

Holding the current state and co-state trajectories fixed, we can write the update as ascent on the integrated Hamiltonian.

$$
\displaylines{
    \theta_{\text{next}} \gets \theta + \eta\nabla_\theta \int_{t_0}^{t_1}H(t, x(t), p(t), \theta)dt.
}
$$

In the Bolza problem, the running cost contributes to the Hamiltonian and its gradient.

## Hamilton-Jacobi-Bellman Equation

The **Hamilton-Jacobi-Bellman (HJB) equation** characterizes the value function. It is the continuous-time counterpart of the Bellman equation in reinforcement learning.

$$
\displaylines{
V(s, z) = \inf_{u} \left\{\int_{s}^{t_1} L(t, x(t), u(t))dt + \Phi(x(t_1))\right\} \\\
\text{ s.t. } \quad \dot{x}(t) = f(t, x(t), u(t)) \quad \text{ and } \quad x(s) = z.
}
$$

The value function $V(s,z)$ is the minimum cost attainable from state $z$ at time $s$.

The HJB equation is given by
\\[
\partial_t V(t, x) + \inf_{u}\{L(t, x, u) + [\nabla_x V(t, x)]^\top f(t, x, u)\}=0,\qquad V(t_1, x) = \Phi(x).
\\]
The PMP and HJB formulations are closely related. Along an optimal trajectory, the co-state can be identified with $p=-\nabla_x V(t,x)$; this is the **adjoint** appearing in the [Neural ODE](https://arxiv.org/abs/1806.07366) paper under the sign convention used here.

## Linear Quadratic Regulator (LQR)

Consider the following controlled linear dynamical system
\\[
    \dot{x}_t = A(t)x_t + B(t)u_t \qquad A(t) \in \mathbb{R}^{d\times d}, \quad B(t) \in \mathbb{R}^{d \times m}, \quad u_t \in \mathbb{R}^m, \quad t \in [0, T]
\\]
with the cost functional
\\[
    J[u] = x_T^\top M x_T + \int_0^T x_t^\top Q(t) x_t + u_t^\top R(t) u_t dt
\\]
where $M\in\mathbb{R}^{d\times d}$ is symmetric positive semidefinite and $Q(t)$ and $R(t)$ are symmetric positive definite.

The quadratic value function $V(t,x)=x^\top P(t)x$ satisfies the HJB equation when $P(t)$ solves the following Riccati differential equation:
\\[
    \dot{P}(t) = -P(t)A(t)-A^\top(t)P(t)-Q(t)+P(t)B(t)R^{-1}(t)B^\top(t)P(t), \quad P(T)=M.
\\]
The optimal control is then
\\[
    u^\ast(t) = -R^{-1}(t)B^\top(t)P(t)x^\ast(t).
\\]
This provides a baseline obtained by numerically solving the RDE.

## A Simple Application

Consider the following controlled system (say, of a vehicle)

$$
\displaylines{
    \dot{x}_t = v_t, \\\
    \dot{v}_t = -\alpha(t)v_t + u_t
}
$$

where $\alpha(t)$ is the resistance at time $t$. Starting from $(x_0,v_0)=(1,0)$, we seek to bring $x_1$ close to the origin while penalizing control effort by $\lambda u_t^2$. This gives the optimal-control problem

$$
\displaylines{
    \inf_{u} x_1^2 + \lambda \int_0^1 u_t^2 dt \\\
    \text{ s.t. } \qquad \dot{x}_t = v_t, \dot{v}_t = -\alpha(t)v_t + u_t, \text{ and } (x_0, v_0) = (1, 0).
 }
$$

We could solve this LQR problem based on the RDE method (which should be more reliable in this simple problem) and the Neural ODE. The results are plotted below

<p align="center">
<img src='neural_ode_no_init.png'>
</p>

<p align="center">
<img src='neural_ode_no_init_x_traj.png'>
</p>

The control trajectories from the RDE and Neural ODE differ noticeably, although the resulting position trajectories remain similar. I hypothesized that the Neural ODE had reached a poor local optimum. To test this, I pretrained the MLP control $u_\theta$ to fit the RDE solution and then randomly perturbed the learned parameters before optimization.

<p align="center">
<img src='neural_ode_init.png'>
</p>

<p align="center">
<img src='neural_ode_init_x_traj.png'>
</p>

The solutions of the Neural ODE are indeed closer to those of the RDE method. Perhaps, if you zoom in very closely, the position trajectory from the Neural ODE solution is closer to the RDE solution (compared to the case without a learned initialization).

## Some Discussions

In this simple example, the RDE solution is both more reliable and more efficient: it requires one forward and one backward pass through the numerical solver, whereas each of the 1000 Neural ODE optimization steps requires both. The Neural ODE applies to more general dynamics, while the Riccati method is restricted to structured problems such as LQR. The adjoint method can also use constant memory, whereas a directly discretized MSA must retain $\{u(t^{(0)}),\ldots,u(t^{(n)})\}$ across time steps.

We should notice that Neural ODE is essentially based on a relaxed version of the PMP, which does not necessarily guarantee optimality. This suggests that we may want to use better optimizers (e.g., **momentum method** or **Nesterov accelerated gradient**) or **better initializations** when applying Neural ODE to avoid sticking in local optima. For example, we may want to use a simple control trajectory that is sufficiently close to the optimal trajectory (albeit potentially non-optimal) to learn the initialization parameters, then use Neural ODE to fine-tune the result.

Additionally, **physics-informed neural networks (PINNs)** could be another deep learning approach for solving optimal control problems. In this framework, one can train a PINN to learn a value function that satisfies the HJB equation and subsequently extract the optimal control $u^\ast(\cdot)$. However, the term

$$
\displaylines{
    \inf_{u \in \mathbb{R}^m}\left\{L(t, x, u) + \left[\nabla_x V(t, x)\right]^\top f(t, x, u)\right\}
}
$$

may be intractable for automatic differentiation. One can instead learn a parameterized control $u_\theta$ that approximates $u^\ast$, and replace the infimum by

$$
\displaylines{
    L(t, x, u_\theta(t)) + \left[\nabla_x V(t, x)\right]^\top f(t, x, u_\theta(t))
}
$$

similar to the treatments in deep reinforcement learning.
