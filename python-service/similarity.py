import open_clip
import torch
from PIL import Image
import numpy as np


device = "cuda" if torch.cuda.is_available() else "cpu"

model, _, preprocess = open_clip.create_model_and_transforms(
    model_name="ViT-B-32",
    pretrained="laion2b_s34b_b79k"    
)
model = model.to(device)

def get_image_embedding(path: str):
    img = Image.open(path).convert("RGB")
    img_tensor = preprocess(img).unsqueeze(0).to(device)

    with torch.no_grad():
        embedding = model.encode_image(img_tensor)
    
    embedding = embedding / embedding.norm(dim=-1, keepdim=True)
    return embedding.cpu().numpy()[0]

def consine_similarity(a, b):
    return np.dot(a, b)

def similarity_percent(sim):
    return round(((sim + 1) / 2) * 100, 2)