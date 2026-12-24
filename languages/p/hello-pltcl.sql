CREATE EXTENSION IF NOT EXISTS pltcl;

CREATE FUNCTION pg_temp.hello() RETURNS text AS $$
return "Hello, world!"
$$ LANGUAGE pltcl;

SELECT pg_temp.hello();
