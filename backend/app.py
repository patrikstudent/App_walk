

from flask import Flask, request, jsonify
from flask_cors import CORS
from model import check_objects

app = Flask(__name__)
CORS(app)

@app.route("/check-object", methods=["POST"])
def check_object():
    if "image" not in request.files:
        return jsonify({"error": "No image provided"}), 400

    file = request.files["image"]
    result = check_objects(file)
    return jsonify(result)

if __name__ == "__main__":
    app.run(debug=True)




