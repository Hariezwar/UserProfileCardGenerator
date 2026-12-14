"""Profile Card Generator."""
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

    rules = [
        ("name", "Name", MAX_NAME),
        ("bio", "Bio", MAX_BIO),
        ("image_url", "Image URL", MAX_URL),
    ]
    errors = {}
    profile = {}

    for field, label, max_len in rules:
        value = data.get(field)
        if not isinstance(value, str):
            errors[field] = f"{label} must be text."
            continue
        cleaned = value.strip()
        if not cleaned:
            errors[field] = f"{label} is required."
            continue
        if len(cleaned) > max_len:
            errors[field] = f"{label} must be at most {max_len} characters."
            continue
        if field == "image_url" and not cleaned.startswith("https://"):
            errors[field] = "Image URL must start with https://."
            continue
        profile[field] = cleaned

    return profile, errors


@app.post("/profile")
def create_profile():
    profile, errors = validate(request.get_json(silent=True))
    if errors:
        return jsonify({"errors": errors}), 400
    return jsonify(profile), 200


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=int(os.environ.get("PORT", "5000")),
        debug=os.environ.get("FLASK_DEBUG", "false").lower() == "true",
    )
