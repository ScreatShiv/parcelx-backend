CREATE OR REPLACE PROCEDURE lg_masters.sp_update_user(
    IN p_id INTEGER,
    IN p_firstName VARCHAR,
    IN p_lastName VARCHAR,
    IN p_email VARCHAR,
    IN p_isActive BOOLEAN,
    IN p_roleId INTEGER
)
LANGUAGE plpgsql
AS $$
BEGIN
    UPDATE lg_masters.lg_users
    SET "firstName" = p_firstName,
        "lastName" = p_lastName,
        "email" = p_email,
        "isActive" = p_isActive,
        "roleId" = p_roleId,
        "updatedAt" = NOW()
    WHERE id = p_id;
END;
$$;
