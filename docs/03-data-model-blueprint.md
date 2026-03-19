# 03 - Data Model Blueprint

Implement these tables (or equivalents):

## 1) users

- id (uuid, primary key)
- email (unique, indexed)
- password_hash
- role (customer/admin)
- is_verified (boolean)
- created_at, updated_at

## 2) products

- id (uuid)
- slug (unique)
- name
- description
- category (men/women/children)
- base_price
- currency
- status (draft/published/archived)
- created_at, updated_at

## 3) product_variants

- id (uuid)
- product_id (foreign key)
- color
- size
- sku (unique)
- stock_quantity
- price_override (nullable)

## 4) product_images

- id (uuid)
- product_id
- image_url
- alt_text
- sort_order

## 5) carts

- id (uuid)
- user_id (nullable for guest cart)
- status (active/converted/abandoned)
- created_at, updated_at

## 6) cart_items

- id (uuid)
- cart_id
- product_variant_id
- quantity
- unit_price_snapshot

## 7) orders

- id (uuid)
- user_id
- order_status (pending/paid/failed/shipped/cancelled)
- payment_status
- subtotal, shipping_fee, tax, total
- created_at

## 8) order_items

- id (uuid)
- order_id
- product_variant_id
- quantity
- unit_price_snapshot

## 9) addresses

- id (uuid)
- user_id
- full_name
- phone
- line1, line2, city, state, postal_code, country
- type (shipping/billing)

## 10) auth_tokens

- id
- user_id
- token_hash
- token_type (verify_email/password_reset)
- expires_at
- used_at

## Constraints You Must Add

- Unique: users.email, products.slug, product_variants.sku
- Check constraints: quantity > 0, price >= 0, stock_quantity >= 0
- Foreign keys with explicit cascade/restrict behavior
