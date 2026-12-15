+++
title = "RSI-Exam 1.0: Benchmarking Recursive Self-Improvement through Executable Research"
date = 2026-12-08T00:00:00
draft = false
authors = ["RSI-Exam Team (146 authors)", "including __**Yuchen Li**__ as a contributor"]
publication_types = ["3"]
publication = "arXiv preprint, 2026"
publication_short = "*arXiv'26*"
abstract = """Large language model (LLM) agents can autonomously perform the research loop for hours, revising code, running experiments, and incorporating the results into the next revision. However, a loop that runs is not a loop that improves: an agent can increase the metric that it observes while producing a method that fails on unseen inputs. Existing evaluations largely assess whether an agent can complete a task from a specification, leaving open whether it can improve a method that already works such that the gain holds on unseen inputs. We introduce RSI-Exam 1.0, a benchmark of 80 research tasks in six domains, with 35 public and 45 private tasks. In each task, an agent has up to 12 hours to improve a working method with a self-check on visible inputs, and a separate verifier then executes the submitted method once on hidden inputs, so that the score measures whether the improvement generalizes. The tasks are contributed by more than 130 domain experts from 50 institutions, and each task passes four stages of review before it is admitted. Scores are reported on a common scale on which the starter scores 0, a measured reference solution scores 60, and a justified ceiling scores 100. Among the 19 model-harness systems that we evaluate, the strongest system, GPT-6.2 Astra with Codex, obtains a mean score of 48.7 out of 100, which leaves substantial room for improvement. Every system scores lower on the hidden inputs than on the visible ones, and the decrease is smallest for the Claude models. Stronger systems still improve many tasks even when starting from the strongest available submission, whereas a weaker system rarely does."""
abstract_short = "A benchmark of 80 executable research tasks that tests whether LLM agents can improve a working method so that the gain holds on hidden inputs."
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
