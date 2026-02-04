CREATE TABLE services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  freelancer_id UUID NOT NULL REFERENCES users(id),
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  category VARCHAR(100) NOT NULL,
  pricing_type VARCHAR(50) NOT NULL CHECK (pricing_type IN ('fixed', 'hourly')),
  price DECIMAL(10,2) NOT NULL,
  delivery_days INTEGER NOT NULL,
  rating DECIMAL(2,1) DEFAULT 0.0,
  total_reviews INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
