from flask import Flask, request, jsonify
from similarity import get_image_embedding, cosine_similarity, similarity_percent

app = Flask(__name__)

@app.route("/", methods=["GET"])
def home():
    return

@app.route("/similarity", methods=["POST"])
def similarity():
    if "image" not in request.files:
        return jsonify({"error": "image is null"}), 400
    
    user_img_path = request.files["image"]
    base_img_path = "./images/base_image.png"

    user_emb = get_image_embedding(user_img_path)
    base_emb = get_image_embedding(base_img_path)

    sim = cosine_similarity(user_emb, base_emb)
    percent = similarity_percent(sim)

    return jsonify({
        "cosine_similarity": float(sim),
        "similarity_percent": float(percent)
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=True)