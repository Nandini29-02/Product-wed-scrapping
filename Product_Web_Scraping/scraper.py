"""
Product Web Scraping demonstration.

This file contains a small BeautifulSoup parser that can extract product
information from HTML that you are permitted to access.

For the college demo, products.csv is used as the website data source because
Amazon/Flipkart can block automated requests and their page structures change.
Do not bypass anti-bot controls. Use permitted/publicly accessible pages or
sample HTML for demonstrations.
"""

from bs4 import BeautifulSoup
import csv


def parse_product_html(html, platform):
    soup = BeautifulSoup(html, "html.parser")
    products = []

    for card in soup.select(".product-card"):
        name = card.select_one(".product-name")
        price = card.select_one(".product-price")
        rating = card.select_one(".product-rating")
        reviews = card.select_one(".product-reviews")
        image = card.select_one("img")
        link = card.select_one("a")

        products.append({
            "platform": platform,
            "name": name.get_text(strip=True) if name else "Unknown",
            "price": price.get_text(strip=True).replace("₹", "").replace(",", "")
                     if price else "0",
            "rating": rating.get_text(strip=True) if rating else "0",
            "reviews": reviews.get_text(strip=True) if reviews else "0",
            "image": image.get("src", "") if image else "",
            "link": link.get("href", "#") if link else "#"
        })

    return products


def save_products(products, filename="products.csv"):
    fields = ["platform", "name", "category", "price", "rating",
              "reviews", "image", "link"]

    with open(filename, "w", newline="", encoding="utf-8") as file:
        writer = csv.DictWriter(file, fieldnames=fields)
        writer.writeheader()
        writer.writerows(products)


if __name__ == "__main__":
    sample_html = """
    <div class="product-card">
        <a href="https://example.com/product">
            <img src="https://via.placeholder.com/300x220?text=Laptop">
            <h3 class="product-name">Demo Laptop</h3>
            <span class="product-price">₹55,999</span>
            <span class="product-rating">4.4</span>
            <span class="product-reviews">1200</span>
        </a>
    </div>
    """

    products = parse_product_html(sample_html, "Demo Store")

    for product in products:
        print(product)
