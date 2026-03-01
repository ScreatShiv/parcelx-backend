CREATE OR REPLACE FUNCTION lg_masters.sp_get_all_roles()
RETURNS TABLE (
    id INTEGER,
    name VARCHAR,
    description VARCHAR
)
LANGUAGE plpgsql
AS $$
BEGIN
    RETURN QUERY
    SELECT r.id, r.name, r.description
    FROM lg_masters.lg_roles r;
END;
$$;
