from flask import Flask, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    return jsonify({
        "message": "Flask Backend Docker Container",
        "server": "Docker",
        "status": "success"
    })

@app.route("/api/hello")
def hello():
    return jsonify({
        "message": "Hello from Flask Docker Container!",
        "technology": "Python Flask"
    })
