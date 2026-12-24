CREATE EXTENSION IF NOT EXISTS plperl;

DO $$
elog(NOTICE, "Hello, world!");
$$ LANGUAGE plperl;
