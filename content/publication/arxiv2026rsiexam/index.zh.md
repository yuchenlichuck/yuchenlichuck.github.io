+++
title = "RSI-Exam 1.0: Benchmarking Recursive Self-Improvement through Executable Research"
date = 2026-12-08T00:00:00
draft = false
authors = ["RSI-Exam 团队（146 位作者）", "其中 __**Yuchen Li**__ 为贡献者"]
publication_types = ["3"]
publication = "arXiv preprint, 2026"
publication_short = "*arXiv'26*"
abstract = """大语言模型（LLM）智能体已能连续数小时自主执行科研循环：修改代码、运行实验，并把结果用于下一轮改进。但循环能跑起来并不等于真的在改进：智能体可能提高了它能观测到的指标，却产出在未见输入上失效的方法。现有评测大多考察智能体能否按规范完成任务，而没有回答它能否改进一个已经可用的方法、并让提升在未见输入上依然成立。我们提出 RSI-Exam 1.0，一个涵盖六大领域、共 80 个科研任务（35 个公开、45 个私有）的基准。每个任务中，智能体最多有 12 小时，借助可见输入上的自检来改进一个可用的方法；随后由独立的验证器在隐藏输入上仅运行一次提交的方法，因此得分衡量的是改进能否泛化。任务由来自 50 家机构的 130 多位领域专家贡献，每个任务都需通过四个阶段的评审才会被收录。所有分数统一标定：初始方法为 0 分，实测参考解为 60 分，有依据的上限为 100 分。在评测的 19 个模型–框架系统中，最强的 GPT-6.2 Astra（搭配 Codex）平均得分为 48.7/100，仍有很大提升空间。所有系统在隐藏输入上的得分都低于可见输入，其中 Claude 系列模型的下降幅度最小。即便从现有最强的提交出发，较强的系统仍能改进许多任务，而较弱的系统则很少做到。"""
abstract_short = "包含 80 个可执行科研任务的基准，检验 LLM 智能体能否改进一个已有方法，并让提升在隐藏输入上依然成立。"
selected = true
featured = true
featured_order = 3
projects = []
slides = ""
tags = ["LLM Agents", "Recursive Self-Improvement", "Benchmark"]
url_preprint = "https://arxiv.org/abs/2612.12838"
url_project = "https://rsi-exam.ai"
url_code = "https://github.com/aiming-lab/RSI-Exam"
url_dataset = "https://huggingface.co/datasets/RSI-Exam/RSI-Exam-1.0"
math = false

[image]
  focal_point = "Center"
  placement = 2
+++
