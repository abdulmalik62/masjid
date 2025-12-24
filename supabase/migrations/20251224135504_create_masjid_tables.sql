/*
  # Masjith-E-Bina Database Schema

  1. New Tables
    - `donations`
      - `id` (uuid, primary key)
      - `donor_name` (text, optional)
      - `donor_email` (text, optional)
      - `amount` (numeric, required)
      - `donation_type` (text, required) - 'one-time', 'monthly', 'zakat'
      - `intention` (text, optional)
      - `created_at` (timestamptz)
    
    - `events`
      - `id` (uuid, primary key)
      - `title` (text, required)
      - `description` (text)
      - `event_date` (timestamptz, required)
      - `event_type` (text) - 'prayer', 'lecture', 'program', 'special'
      - `location` (text)
      - `created_at` (timestamptz)
    
    - `announcements`
      - `id` (uuid, primary key)
      - `title` (text, required)
      - `content` (text, required)
      - `priority` (text) - 'high', 'medium', 'low'
      - `active` (boolean)
      - `created_at` (timestamptz)
      - `expires_at` (timestamptz, optional)

  2. Security
    - Enable RLS on all tables
    - Allow public read access for all tables (masjid information is public)
    - Restrict write access (would be handled by admin interface later)
*/

-- Create donations table
CREATE TABLE IF NOT EXISTS donations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  donor_name text,
  donor_email text,
  amount numeric NOT NULL CHECK (amount > 0),
  donation_type text NOT NULL CHECK (donation_type IN ('one-time', 'monthly', 'zakat')),
  intention text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE donations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert donations"
  ON donations
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can view donation statistics"
  ON donations
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Create events table
CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  event_date timestamptz NOT NULL,
  event_type text DEFAULT 'program' CHECK (event_type IN ('prayer', 'lecture', 'program', 'special')),
  location text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view events"
  ON events
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Create announcements table
CREATE TABLE IF NOT EXISTS announcements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text NOT NULL,
  priority text DEFAULT 'medium' CHECK (priority IN ('high', 'medium', 'low')),
  active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  expires_at timestamptz
);

ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active announcements"
  ON announcements
  FOR SELECT
  TO anon, authenticated
  USING (active = true AND (expires_at IS NULL OR expires_at > now()));

-- Insert sample data
INSERT INTO events (title, description, event_date, event_type, location)
VALUES 
  ('Jummah Prayer', 'Weekly Friday congregational prayer', now() + interval '5 days', 'prayer', 'Main Prayer Hall'),
  ('Tafseer Class', 'Explanation of Surah Al-Baqarah', now() + interval '7 days', 'lecture', 'Community Room'),
  ('Youth Program', 'Islamic studies for youth ages 13-18', now() + interval '10 days', 'program', 'Youth Center');

INSERT INTO announcements (title, content, priority)
VALUES 
  ('Ramadan Schedule Coming Soon', 'Insha Allah, Ramadan prayer schedules will be announced next week.', 'high'),
  ('Volunteer Opportunity', 'We are looking for volunteers to help with weekend Islamic school.', 'medium');