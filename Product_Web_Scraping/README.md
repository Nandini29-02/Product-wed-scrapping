# Product Web Scraping – Amazon & Flipkart Demo

## Project structure

Product_Web_Scraping/
- app.py
- scraper.py
- products.csv
- requirements.txt
- templates/index.html
- static/style.css
- static/script.js

## Run in VS Code

Open the project folder in VS Code.

### 1. Install packages

Windows:
```bash
python -m pip install -r requirements.txt
```

If `python` does not work, try:
```bash
py -m pip install -r requirements.txt
```

### 2. Start Flask

```bash
python app.py
```

### 3. Open the website

Open:
http://127.0.0.1:5000

## Test searches

Try:
- Laptop
- iPhone
- Headphones
- Boat
- Smartwatch

You can select Amazon, Flipkart, or Both and sort by price/rating.

## Important

The included CSV contains sample/demo data so the project runs reliably.
Amazon and Flipkart use anti-bot protections and can change their HTML
structure. Do not bypass those controls. For a real deployment, use an
official API, permitted/publicly accessible data, or another authorized
source.

`scraper.py` demonstrates how BeautifulSoup parses permitted HTML into
product fields.
