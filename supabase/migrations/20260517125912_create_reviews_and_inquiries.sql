/*
  # Create reviews and contact inquiries tables

  1. New Tables
    - `reviews`
      - `id` (uuid, primary key)
      - `name` (text) - reviewer name
      - `rating` (int) - 1 to 5 stars
      - `comment` (text) - review body
      - `created_at` (timestamptz)
    - `inquiries`
      - `id` (uuid, primary key)
      - `name` (text)
      - `phone` (text)
      - `service_category` (text)
      - `message` (text)
      - `ac_brand` (text, nullable) - pre-selected brand from product card
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Reviews: anyone can insert and read (public testimonials)
    - Inquiries: anyone can insert; only authenticated users can read
*/

CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL DEFAULT '',
  rating int NOT NULL DEFAULT 5,
  comment text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read reviews"
  ON reviews FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can insert a review"
  ON reviews FOR INSERT
  TO anon, authenticated
  WITH CHECK (rating >= 1 AND rating <= 5 AND name <> '' AND comment <> '');

CREATE TABLE IF NOT EXISTS inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  service_category text NOT NULL DEFAULT '',
  message text NOT NULL DEFAULT '',
  ac_brand text DEFAULT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit an inquiry"
  ON inquiries FOR INSERT
  TO anon, authenticated
  WITH CHECK (name <> '' AND phone <> '');

CREATE POLICY "Authenticated users can read inquiries"
  ON inquiries FOR SELECT
  TO authenticated
  USING (true);
