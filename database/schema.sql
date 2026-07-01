CREATE TABLE IF NOT EXISTS services (
  id bigint generated always as identity primary key,
  name text not null,
  duration text not null,
  price text not null,
  description text
);

CREATE TABLE IF NOT EXISTS bookings (
  id bigint generated always as identity primary key,
  customer_name text not null,
  service_id bigint references services(id),
  booking_time timestamptz not null,
  created_at timestamptz default now()
);