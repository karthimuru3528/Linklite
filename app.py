
from flask import Flask, render_template, request, redirect, jsonify
import sqlite3
import string
import random
from urllib.parse import urlparse

app = Flask(__name__)

# Database connection
def get_db():
    conn = sqlite3.connect("urls.db")
    conn.row_factory = sqlite3.Row
    return conn

# Create database table
def create_table():
    conn = get_db()
    conn.execute("""
        CREATE TABLE IF NOT EXISTS urls (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            short_code TEXT UNIQUE,
            original_url TEXT
        )
    """)
    conn.commit()
    conn.close()

# Generate unique short code
def generate_code():
    characters = string.ascii_letters + string.digits
    return ''.join(random.choices(characters, k=6))

# Home page
@app.route("/")
def home():
    return render_template("index.html")

# API to shorten URL
@app.route("/shorten", methods=["POST"])
def shorten():
    data = request.get_json()
    original_url = data.get("url", "").strip()

    # Validate URL
    parsed = urlparse(original_url)

    if parsed.scheme not in ("http", "https") or not parsed.netloc:
        return jsonify({"error": "Please enter a valid URL starting with http:// or https://"}), 400

    conn = get_db()

    # Generate unique code
    while True:
        code = generate_code()
        try:
            conn.execute(
                "INSERT INTO urls (short_code, original_url) VALUES (?, ?)",
                (code, original_url)
            )
            conn.commit()
            break
        except sqlite3.IntegrityError:
            continue

    conn.close()

    short_url = request.host_url + code

    return jsonify({
        "short_url": short_url,
        "original_url": original_url
    })

# Redirect short URL
@app.route("/<code>")
def redirect_url(code):
    conn = get_db()

    result = conn.execute(
        "SELECT original_url FROM urls WHERE short_code = ?",
        (code,)
    ).fetchone()

    conn.close()

    if result:
        return redirect(result["original_url"])

    return "Short URL not found!", 404

if __name__ == "__main__":
    create_table()
    app.run(debug=True)