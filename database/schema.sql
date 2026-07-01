CREATE TABLE IF NOT EXISTS bookings (
  id bigint generated always as identity primary key,
  customer_name text not null,
  service_name text not null,
  booking_date timestamptz not null,
  created_at timestamptz default now()
);

INSERT INTO bookings (customer_name, service_name, booking_date) 
VALUES ('Ahmet Yılmaz', 'Consultation', now() + interval '1 day');