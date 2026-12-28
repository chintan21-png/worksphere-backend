-- This is an empty migration.
CREATE UNIQUE INDEX "Membership_one_owner_per_workspace"
ON "Membership" ("workspaceId")
WHERE "role" = 'OWNER';