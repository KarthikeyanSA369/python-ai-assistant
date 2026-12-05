# 🐍 Python AI Assistant

### Your Personal Python Programming Companion

An experimental fine-tuned Large Language Model (LLM) designed to help learners understand Python programming through English and Tanglish explanations.

<p align="center">
  <a href="https://huggingface.co/KarthikeyanSA/qwen-python-assistant-lora">
    <img src="https://img.shields.io/badge/🤗-Hugging%20Face%20Model-yellow" alt="Hugging Face Model"/>
  </a>
  <img src="https://img.shields.io/badge/Model-Qwen%202.5-blue" alt="Qwen"/>
  <img src="https://img.shields.io/badge/Fine--Tuning-LoRA-green" alt="LoRA"/>
  <img src="https://img.shields.io/badge/Framework-Unsloth-orange" alt="Unsloth"/>
  <img src="https://img.shields.io/badge/License-Apache%202.0-purple" alt="License"/>
</p>

---

## 📌 Project Overview

Python AI Assistant is a fine-tuned AI language model built on top of Qwen 2.5 1.5B Instruct.

The main objective is to provide beginner-friendly Python programming assistance through simple explanations, practical code examples, and bilingual responses.

The model was fine-tuned using a custom dataset containing 500 conversational examples with LoRA and Unsloth.

## ✨ Features

- 🐍 Python programming explanations
- 💡 Beginner-friendly code examples
- 🌐 English and Tanglish responses
- 📚 Programming concept assistance
- ⚡ Parameter-efficient fine-tuning using LoRA
- 🤖 Built on Qwen 2.5 1.5B Instruct

## 🧠 Model Information

| Parameter | Details |
|---|---|
| Project | Python AI Assistant |
| Base Model | Qwen 2.5 1.5B Instruct |
| Fine-tuning | LoRA |
| Framework | Unsloth |
| Training Dataset | 500 conversational examples |
| Training Steps | 100 |
| GPU | NVIDIA Tesla T4 |
| Quantization | 4-bit loading |
| Adapter Format | Safetensors |
| License | Apache 2.0 |

## 🏗️ Model Architecture

```text
             User Question
                   |
                   v
          Chat Prompt Template
                   |
                   v
        Qwen 2.5 1.5B Instruct
                   |
                   v
             LoRA Adapter
                   |
                   v
          Fine-tuned AI Model
                   |
                   v
        Generated AI Response
                   |
                   v
            User Output
```

## 🔬 Training Workflow

1. Selected Qwen 2.5 1.5B Instruct as the base model.
2. Configured Google Colab with NVIDIA Tesla T4 GPU.
3. Installed Unsloth and required libraries.
4. Prepared a custom dataset of 500 examples.
5. Applied the Qwen chat template.
6. Configured LoRA parameters.
7. Fine-tuned the model for 100 training steps.
8. Tested model responses.
9. Saved the LoRA adapter.
10. Uploaded the adapter to Hugging Face.

## 💬 Example

**Question:**

Explain Python list comprehension with an example.

**AI Response:**

A list comprehension creates a new list from an iterable using a single expression.

```python
numbers = [x**2 for x in range(5)]
print(numbers)

# Output: [0, 1, 4, 9, 16]
```

## 🛠️ Technologies Used

- Python
- PyTorch
- Hugging Face Transformers
- Hugging Face PEFT
- Unsloth
- TRL
- Google Colab
- Qwen 2.5

## 🚀 Access the Model

**Hugging Face Repository:**

https://huggingface.co/KarthikeyanSA/qwen-python-assistant-lora

The repository contains the fine-tuned LoRA adapter. The compatible Qwen base model is also required for inference.

## ⚠️ Limitations

- Experimental educational model.
- Responses may contain inaccurate explanations or code.
- Not comprehensively evaluated across unseen Python programming problems.
- English and Tanglish response quality may vary.

## 👨‍💻 Developer

**Karthikeyan S A**

Artificial Intelligence and Data Science

GitHub: https://github.com/KarthikeyanSA369

---

⭐ If you find this project interesting, consider starring the repository!

**Built with Python, Qwen 2.5 and Unsloth.**
