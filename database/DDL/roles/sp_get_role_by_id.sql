CREATE OR REPLACE FUNCTION lg_masters.sp_get_role_by_id(
    IN p_id INTEGER
)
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
    FROM lg_masters.lg_roles r
    WHERE r.id = p_id;
END;
$$;
