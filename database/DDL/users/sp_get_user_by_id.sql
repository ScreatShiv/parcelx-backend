CREATE OR REPLACE FUNCTION lg_masters.sp_get_user_by_id(
    IN p_id INTEGER
)
RETURNS TABLE (
    "id" INTEGER,
    "firstName" VARCHAR,
    "lastName" VARCHAR,
    "email" VARCHAR,
    "isActive" BOOLEAN,
    "roleId" INTEGER,
    "createdAt" TIMESTAMP,
    "updatedAt" TIMESTAMP,
    "password" VARCHAR,
    "accessToken" VARCHAR,
    "roleName" VARCHAR
)
LANGUAGE plpgsql
AS $$
BEGIN
    RETURN QUERY
    SELECT u.id, u."firstName", u."lastName", u."email", u."isActive", u."roleId", u."createdAt", u."updatedAt", u."password", u."accessToken", r.name as "roleName"
    FROM lg_masters.lg_users u
    LEFT JOIN lg_masters.lg_roles r ON u."roleId" = r.id
    WHERE u.id = p_id;
END;
$$;
