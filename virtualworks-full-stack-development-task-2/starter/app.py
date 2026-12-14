r"""Profile Card Generator (starter). Complete every TODO, then delete the TODO comments.

Run it:
    Windows:        python -m venv .venv
                    .venv\Scripts\python -m pip install -r requirements.txt
                    .venv\Scripts\python app.py
    macOS / Linux:  python3 -m venv .venv
                    .venv/bin/python -m pip install -r requirements.txt
                    .venv/bin/python app.py
Then open http://127.0.0.1:5000
"""
import os

from flask import Flask, jsonify, request

MAX_NAME = 60
MAX_BIO = 280
MAX_URL = 500

app = Flask(__name__)


@app.get("/")
def home():
    return app.send_static_file("index.html")


def validate(data):
    """Returns (profile, errors). profile has name, bio and image_url; errors maps a field name to a message.
    The server is the real check: the browser can be skipped with curl or a script."""
    if not isinstance(data, dict):
        return None, {"form": "Send the profile as a JSON object."}
    errors = {}
    profile = {}
    # TODO: for each of "name", "bio", "image_url":
    #       - it must be a string (isinstance(value, str)); strip spaces from both ends
    #       - it must not be empty
    # TODO: name at most MAX_NAME characters, bio at most MAX_BIO characters, image_url at most MAX_URL
    # TODO: image_url must start with "https://"
    # TODO: put each clean value in profile, or a message in errors under the field name
    return profile, errors


@app.post("/profile")
def create_profile():
    profile, errors = validate(request.get_json(silent=True))
    if errors:
        return jsonify({"errors": errors}), 400
    # TODO: return the profile as JSON (status 200). Return the text exactly as received after stripping:
    #       escaping is the browser's job (textContent), not the server's.
    return jsonify({"error": "POST /profile is not written yet"}), 501


if __name__ == "__main__":
    app.run(debug=True, port=int(os.environ.get("PORT", "5000")))
