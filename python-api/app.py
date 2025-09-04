from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow requests from http://localhost:8080

@app.get("/api/square")
def square():
    try:
        x = float(request.args.get("x", "0"))
    except ValueError:
        return jsonify({"error": "x must be a number"}), 400
    return jsonify({"x": x, "square": x * x})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
