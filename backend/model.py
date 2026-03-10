# from transformers import T5Tokenizer, T5ForConditionalGeneration

# model_name = "google/flan-t5-base"

# tokenizer = T5Tokenizer.from_pretrained(model_name)
# model = T5ForConditionalGeneration.from_pretrained(model_name)

# def generate_text(prompt):
#     print("Generating text with prompt:", prompt)
#     inputs = tokenizer(prompt, return_tensors="pt", truncation=True)

#     outputs = model.generate(
#         **inputs,
#         max_length=512,
#         temperature=0.7,
#         top_p=0.9
#     )

#     return tokenizer.decode(outputs[0], skip_special_tokens=True)

from transformers import T5Tokenizer, T5ForConditionalGeneration

model_name = "google/flan-t5-base"

tokenizer = T5Tokenizer.from_pretrained(model_name)
model = T5ForConditionalGeneration.from_pretrained(model_name)

def generate_text(prompt):
    print("Generating text with prompt:", prompt)

    inputs = tokenizer(prompt, return_tensors="pt", truncation=True)

    outputs = model.generate(
        **inputs,
        max_length=512,
        do_sample=True,      # IMPORTANT
        temperature=0.7,
        top_p=0.9
    )

    result = tokenizer.decode(outputs[0], skip_special_tokens=True)

    print("Generated Output:", result)

    return result