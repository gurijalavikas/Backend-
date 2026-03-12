from flask import Flask

app = Flask(__name__)

@app.route("/")
def home():
    return "Server working"

if __name__ == "__main__":
    print("Starting test server...")
    app.run(debug=True, port=5001)
