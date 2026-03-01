CREATE OR REPLACE PROCEDURE lg_masters.sp_create_role(
    IN p_name VARCHAR,
    IN p_description VARCHAR
)
LANGUAGE plpgsql
AS $$
BEGIN
    INSERT INTO lg_masters.lg_roles(name, description)
    VALUES (p_name, p_description);
END;
$$;
