/*
  # Create orders table

  1. New Tables
    - `orders`
      - `id` (uuid, primary key)
      - `user_id` (uuid, nullable) - optional reference to auth.users
      - `name` (text) - customer name
      - `phone` (text) - contact phone
      - `address` (text) - installation address
      - `city` (text) - city
      - `service_category` (text) - selected service category
      - `ac_brand` (text, nullable) - selected AC brand
      - `ac_model` (text, nullable) - selected AC model
      - `ac_price` (numeric, nullable) - price of selected unit
      - `message` (text) - customer inquiry / message
      - `status` (text) - order status, defaults to 'Na čekanju'
      - `created_at` (timestamptz) - timestamp of submission

  2. Security
    - Enable RLS on `orders` table
    - Anyone (anon and authenticated) can insert an order (from contact / booking form)
    - Only authenticated users can read, update, or delete orders (admin dashboard)
*/

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL DEFAULT NULL,
  name text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  address text NOT NULL DEFAULT '',
  city text NOT NULL DEFAULT '',
  service_category text NOT NULL DEFAULT '',
  ac_brand text DEFAULT NULL,
  ac_model text DEFAULT NULL,
  ac_price numeric DEFAULT NULL,
  message text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'Na čekanju',
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Allow public users (and authenticated) to submit orders
CREATE POLICY "Anyone can submit an order"
  ON orders FOR INSERT
  TO anon, authenticated
  WITH CHECK (name <> '' AND phone <> '');

-- Allow authenticated users (admin) to view all orders
CREATE POLICY "Authenticated users can read orders"
  ON orders FOR SELECT
  TO authenticated
  USING (true);

-- Allow authenticated users (admin) to update orders (e.g. status)
CREATE POLICY "Authenticated users can update orders"
  ON orders FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Allow authenticated users (admin) to delete orders
CREATE POLICY "Authenticated users can delete orders"
  ON orders FOR DELETE
  TO authenticated
  USING (true);

-- Index on created_at for fast ordering in the admin panel
CREATE INDEX IF NOT EXISTS orders_created_at_idx ON orders (created_at DESC);
