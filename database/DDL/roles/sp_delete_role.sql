CREATE OR REPLACE PROCEDURE lg_masters.sp_delete_role(
    IN p_id INTEGER
)
LANGUAGE plpgsql
AS $$
BEGIN
    DELETE FROM lg_masters.lg_roles
    WHERE id = p_id;
END;
$$;
