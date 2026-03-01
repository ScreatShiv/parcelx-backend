
CREATE OR REPLACE PROCEDURE lg_masters.sp_update_access_token(
    IN p_id INTEGER,
    IN p_accessToken VARCHAR
)
LANGUAGE plpgsql
AS $$
BEGIN
    UPDATE lg_masters.lg_users
    SET "accessToken" = p_accessToken, "updatedAt" = NOW()
    WHERE id = p_id;
END;
$$;
