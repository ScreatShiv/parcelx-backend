CREATE OR REPLACE PROCEDURE lg_masters.sp_update_role(
    IN p_id INTEGER,
    IN p_name VARCHAR,
    IN p_description VARCHAR
)
LANGUAGE plpgsql
AS $$
BEGIN
    UPDATE lg_masters.lg_roles
    SET name = p_name,
        description = p_description
    WHERE id = p_id;
END;
$$;
