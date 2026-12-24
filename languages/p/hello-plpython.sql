CREATE EXTENSION IF NOT EXISTS plpython3u;

DO $$
plpy.notice("Hello, world!")
$$ LANGUAGE plpython3u;
