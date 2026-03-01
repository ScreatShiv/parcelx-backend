CREATE OR REPLACE PROCEDURE lg_masters.sp_create_user(
    IN p_firstName VARCHAR,
    IN p_lastName VARCHAR,
    IN p_email VARCHAR,
    IN p_isActive BOOLEAN,
    IN p_roleId INTEGER,
    IN p_password VARCHAR
)
LANGUAGE plpgsql
AS $$
BEGIN
    INSERT INTO lg_masters.lg_users("firstName", "lastName", "email", "isActive", "roleId", "password", "createdAt", "updatedAt")
    VALUES (p_firstName, p_lastName, p_email, p_isActive, p_roleId, p_password, NOW(), NOW());
END;
$$;
