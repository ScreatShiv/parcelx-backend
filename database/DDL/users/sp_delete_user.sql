CREATE OR REPLACE PROCEDURE lg_masters.sp_delete_user(
    IN p_id INTEGER
)
LANGUAGE plpgsql
AS $$
BEGIN
    DELETE FROM lg_masters.lg_users
    WHERE id = p_id;
END;
$$;
