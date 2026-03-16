-- RENTNOWPK INITIAL SCHEMA MIGRATION
-- Based on Phase 5 Technical Implementation Guide

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. ENUMS
DO $$ BEGIN
    CREATE TYPE registration_status AS ENUM ('NOT_REGISTERED', 'FORM_SUBMITTED', 'ACCOUNT_CREATED', 'EMAIL_SENT', 'ACTIVE', 'SUSPENDED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE vendor_verification_status AS ENUM ('PENDING', 'VERIFIED', 'REJECTED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE booking_status AS ENUM ('pending', 'confirmed', 'in_progress', 'completed', 'cancelled', 'declined');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE vehicle_status AS ENUM ('pending', 'active', 'paused', 'rejected');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE transmission_type AS ENUM ('automatic', 'manual');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE driver_option_type AS ENUM ('with_driver', 'self_drive', 'both');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- 3. TABLES

-- CITIES
CREATE TABLE IF NOT EXISTS cities (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name          TEXT NOT NULL,
  slug          TEXT NOT NULL UNIQUE,
  province      TEXT NOT NULL,
  is_active     BOOLEAN DEFAULT true,
  has_seo_page  BOOLEAN DEFAULT false,
  vehicle_count INT DEFAULT 0,
  created_at    TIMESTAMPTZ DEFAULT now()
);

-- AGENCIES
CREATE TABLE IF NOT EXISTS agencies (
  id             UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id        UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name           TEXT NOT NULL,
  slug           TEXT NOT NULL UNIQUE,
  city_id        UUID REFERENCES cities(id),
  city_name      TEXT NOT NULL,
  area           TEXT,
  phone          TEXT NOT NULL,
  whatsapp       TEXT NOT NULL,
  cnic_or_ntn    TEXT NOT NULL,
  description    TEXT,
  logo_url       TEXT,
  status         TEXT NOT NULL DEFAULT 'pending',
  is_verified    BOOLEAN DEFAULT false,
  vehicle_count  INT DEFAULT 0,
  total_bookings INT DEFAULT 0,
  created_at     TIMESTAMPTZ DEFAULT now(),
  updated_at     TIMESTAMPTZ DEFAULT now()
);

-- VEHICLES
CREATE TABLE IF NOT EXISTS vehicles (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  agency_id     UUID REFERENCES agencies(id) ON DELETE CASCADE,
  slug          TEXT NOT NULL UNIQUE,
  brand         TEXT NOT NULL,
  model         TEXT NOT NULL,
  year          INT NOT NULL,
  vehicle_type  TEXT NOT NULL,
  seats         INT NOT NULL,
  transmission  TEXT NOT NULL DEFAULT 'automatic',
  driver_option TEXT NOT NULL DEFAULT 'with_driver',
  city_id       UUID REFERENCES cities(id),
  city_name     TEXT NOT NULL,
  area          TEXT,
  daily_rate    INT NOT NULL,
  monthly_rate  INT,
  features      TEXT[] DEFAULT '{}',
  description   TEXT,
  thumbnail_url TEXT,
  status        TEXT NOT NULL DEFAULT 'pending',
  view_count    INT DEFAULT 0,
  booking_count INT DEFAULT 0,
  created_at    TIMESTAMPTZ DEFAULT now(),
  updated_at    TIMESTAMPTZ DEFAULT now()
);

-- VEHICLE IMAGES
CREATE TABLE IF NOT EXISTS vehicle_images (
  id         UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  vehicle_id UUID REFERENCES vehicles(id) ON DELETE CASCADE,
  url        TEXT NOT NULL,
  public_id  TEXT NOT NULL,
  position   INT DEFAULT 0,
  is_primary BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- CUSTOMERS
CREATE TABLE IF NOT EXISTS customers (
  id         UUID REFERENCES auth.users(id) PRIMARY KEY,
  first_name TEXT,
  last_name  TEXT,
  phone      TEXT,
  email      TEXT,
  city       TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- BOOKINGS
CREATE SEQUENCE IF NOT EXISTS booking_seq START 1000;

CREATE OR REPLACE FUNCTION generate_booking_ref()
RETURNS TEXT AS $$
BEGIN
  RETURN 'RNP-' || EXTRACT(YEAR FROM now())::TEXT
       || '-' || LPAD(nextval('booking_seq')::TEXT, 4, '0');
END;
$$ LANGUAGE plpgsql;

CREATE TABLE IF NOT EXISTS bookings (
  id               UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  ref_number       TEXT NOT NULL UNIQUE DEFAULT generate_booking_ref(),
  customer_id      UUID REFERENCES customers(id),
  vehicle_id       UUID REFERENCES vehicles(id),
  agency_id        UUID REFERENCES agencies(id),
  vehicle_name     TEXT NOT NULL,
  agency_name      TEXT NOT NULL,
  city_name        TEXT NOT NULL,
  start_date       DATE NOT NULL,
  end_date         DATE NOT NULL,
  days             INT NOT NULL,
  rental_type      TEXT NOT NULL DEFAULT 'daily',
  driver_option    TEXT NOT NULL,
  daily_rate       INT NOT NULL,
  base_total       INT NOT NULL,
  platform_fee     INT NOT NULL,
  grand_total      INT NOT NULL,
  customer_name    TEXT NOT NULL,
  customer_phone   TEXT NOT NULL,
  customer_cnic    TEXT,
  special_requests TEXT,
  status           TEXT NOT NULL DEFAULT 'pending',
  cancelled_by     TEXT,
  cancel_reason    TEXT,
  confirmed_at     TIMESTAMPTZ,
  expires_at       TIMESTAMPTZ GENERATED ALWAYS AS (created_at + INTERVAL '2 hours') STORED,
  created_at       TIMESTAMPTZ DEFAULT now()
);

-- AVAILABILITY BLOCKS
CREATE TABLE IF NOT EXISTS availability_blocks (
  id         UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  vehicle_id UUID REFERENCES vehicles(id) ON DELETE CASCADE,
  agency_id  UUID REFERENCES agencies(id) ON DELETE CASCADE,
  date       DATE NOT NULL,
  reason     TEXT DEFAULT 'blocked',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- SAVED VEHICLES
CREATE TABLE IF NOT EXISTS saved_vehicles (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
  vehicle_id  UUID REFERENCES vehicles(id) ON DELETE CASCADE,
  created_at  TIMESTAMPTZ DEFAULT now()
);

-- 4. INDEXES
CREATE INDEX IF NOT EXISTS idx_v_city    ON vehicles(city_id, status);
CREATE INDEX IF NOT EXISTS idx_v_type    ON vehicles(vehicle_type, status);
CREATE INDEX IF NOT EXISTS idx_v_agency  ON vehicles(agency_id);
CREATE INDEX IF NOT EXISTS idx_v_rate    ON vehicles(daily_rate);
CREATE INDEX IF NOT EXISTS idx_v_feat    ON vehicles USING gin(features);

CREATE INDEX IF NOT EXISTS idx_b_customer ON bookings(customer_id, status);
CREATE INDEX IF NOT EXISTS idx_b_agency   ON bookings(agency_id, status);
CREATE INDEX IF NOT EXISTS idx_b_vehicle  ON bookings(vehicle_id);

CREATE UNIQUE INDEX IF NOT EXISTS idx_avail_uniq ON availability_blocks(vehicle_id, date);
CREATE UNIQUE INDEX IF NOT EXISTS idx_saved_uniq ON saved_vehicles(customer_id, vehicle_id);

-- 5. FUNCTIONS & TRIGGERS

-- Auto-create customer profile row on Supabase Auth signup
CREATE OR REPLACE FUNCTION handle_new_customer()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.customers (id, phone, email)
  VALUES (NEW.id, NEW.phone, NEW.email)
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  WHEN (NEW.raw_user_meta_data->>'role' = 'customer')
  EXECUTE FUNCTION handle_new_customer();

-- Update agency updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_agencies_updated_at BEFORE UPDATE ON agencies FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_vehicles_updated_at BEFORE UPDATE ON vehicles FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- 6. RLS POLICIES

-- Enable RLS
ALTER TABLE agencies           ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicles           ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicle_images     ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings           ENABLE ROW LEVEL SECURITY;
ALTER TABLE availability_blocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_vehicles     ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers          ENABLE ROW LEVEL SECURITY;

-- VEHICLES
CREATE POLICY "vehicles_public_read" ON vehicles
  FOR SELECT USING (status = 'active');

CREATE POLICY "vehicles_agency_all" ON vehicles
  FOR ALL USING (
    agency_id IN (SELECT id FROM agencies WHERE user_id = auth.uid())
  );

-- AGENCIES
CREATE POLICY "agencies_public_read" ON agencies
  FOR SELECT USING (status = 'active');

CREATE POLICY "agencies_self_all" ON agencies
  FOR ALL USING (user_id = auth.uid());

-- BOOKINGS
CREATE POLICY "bookings_customer_read" ON bookings
  FOR SELECT USING (customer_id = auth.uid());

CREATE POLICY "bookings_customer_insert" ON bookings
  FOR INSERT WITH CHECK (customer_id = auth.uid());

CREATE POLICY "bookings_customer_cancel" ON bookings
  FOR UPDATE USING (customer_id = auth.uid() AND status = 'pending');

CREATE POLICY "bookings_agency_all" ON bookings
  FOR ALL USING (
    agency_id IN (SELECT id FROM agencies WHERE user_id = auth.uid())
  );

-- VEHICLE IMAGES
CREATE POLICY "images_public_read" ON vehicle_images
  FOR SELECT USING (true);

CREATE POLICY "images_agency_manage" ON vehicle_images
  FOR ALL USING (
    vehicle_id IN (
      SELECT v.id FROM vehicles v
      JOIN agencies a ON a.id = v.agency_id
      WHERE a.user_id = auth.uid()
    )
  );

-- SAVED VEHICLES
CREATE POLICY "saved_customer_own" ON saved_vehicles
  FOR ALL USING (customer_id = auth.uid());

-- AVAILABILITY BLOCKS
CREATE POLICY "avail_public_read" ON availability_blocks
  FOR SELECT USING (true);

CREATE POLICY "avail_agency_manage" ON availability_blocks
  FOR ALL USING (
    agency_id IN (SELECT id FROM agencies WHERE user_id = auth.uid())
  );

-- CUSTOMERS
CREATE POLICY "customers_self_all" ON customers
  FOR ALL USING (id = auth.uid());
