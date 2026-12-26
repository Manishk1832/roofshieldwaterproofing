CREATE TABLE IF NOT EXISTS gallery_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  image_url TEXT NOT NULL,
  public_id VARCHAR(255) NOT NULL UNIQUE,
  caption VARCHAR(240) NOT NULL DEFAULT '',
  alt_text VARCHAR(240) NOT NULL DEFAULT '',
  uploaded_by UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS gallery_images_created_idx ON gallery_images(created_at DESC);
