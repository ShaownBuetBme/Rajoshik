# 06 - Placeholder Product Data (Open Source)

Since you currently have no products, start with placeholder data.

## Recommended Open Data Sources

Use one of these public sources for learning:

- DummyJSON products API: https://dummyjson.com/products
- Fake Store API: https://fakestoreapi.com/products

Notes:

- DummyJSON and Fake Store are great for development/testing.
- Their category labels may not exactly match Men/Women/Children.
- For children category, create temporary placeholders and replace later with your own catalog data.

## Placeholder Product Schema (JSON)

```json
{
  "id": "uuid",
  "name": "Classic Cotton Tee",
  "category": "men",
  "price": 24.99,
  "currency": "USD",
  "colors": ["Black", "White", "Navy"],
  "sizes": ["S", "M", "L", "XL"],
  "stock": 120,
  "description": "Soft breathable cotton t-shirt.",
  "imageUrl": "https://example.com/placeholder.jpg",
  "isPlaceholder": true,
  "source": "dummyjson"
}
```

## Starter Placeholder List

Use these as seed records while learning:

| Name | Category | Price | Colors | Sizes |
|---|---|---:|---|---|
| Classic Cotton Tee | men | 24.99 | Black, White, Navy | S, M, L, XL |
| Slim Fit Chinos | men | 39.99 | Khaki, Olive | M, L, XL |
| Zip Hoodie | men | 49.99 | Gray, Black | S, M, L |
| Summer Floral Dress | women | 44.99 | Blue, Red | XS, S, M, L |
| High-Rise Jeans | women | 54.99 | Indigo, Black | S, M, L |
| Knit Cardigan | women | 42.50 | Beige, Charcoal | S, M, L |
| Kids Graphic Tee | children | 18.99 | Yellow, White | 4Y, 6Y, 8Y |
| Kids Jogger Pants | children | 22.99 | Navy, Gray | 4Y, 6Y, 8Y |
| Kids Puffer Jacket | children | 59.99 | Red, Blue | 6Y, 8Y, 10Y |

## Data Migration Strategy (Later)

1. Keep `isPlaceholder=true` for seeded sample items.
2. When real catalog arrives, insert with `isPlaceholder=false`.
3. Hide placeholder items from production with an admin toggle.
