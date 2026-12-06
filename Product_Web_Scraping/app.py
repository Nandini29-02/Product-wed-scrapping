from flask import Flask, render_template, request, jsonify
import csv

app = Flask(__name__)


def load_products():
    products = []
    with open("products.csv", newline="", encoding="utf-8") as file:
        products = list(csv.DictReader(file))
    return products


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/products")
def api_products():
    products = load_products()

    query = request.args.get("q", "").strip().lower()
    platform = request.args.get("platform", "Both").strip().lower()
    sort_by = request.args.get("sort", "default").strip().lower()

    if query:
        products = [
            p for p in products
            if query in p["name"].lower()
            or query in p["category"].lower()
        ]

    if platform in ("amazon", "flipkart"):
        products = [p for p in products if p["platform"].lower() == platform]

    if sort_by == "price":
        products.sort(key=lambda p: float(p["price"]))
    elif sort_by == "rating":
        products.sort(key=lambda p: float(p["rating"]), reverse=True)

    return jsonify(products)


@app.route("/compare")
def compare():
    products = load_products()
    return render_template("index.html", compare_mode=True, products=products)


@app.route("/about")
def about():
    return render_template("index.html", about_mode=True)


if __name__ == "__main__":
    app.run(debug=True)
