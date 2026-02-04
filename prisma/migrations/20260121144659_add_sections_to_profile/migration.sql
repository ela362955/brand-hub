-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_LecturerProfile" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "userId" INTEGER NOT NULL,
    "displayName" TEXT,
    "title" TEXT,
    "bio" TEXT,
    "avatarUrl" TEXT,
    "themeColor" TEXT DEFAULT 'slate',
    "sections" TEXT NOT NULL DEFAULT '[]',
    "isPublished" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "LecturerProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_LecturerProfile" ("avatarUrl", "bio", "createdAt", "displayName", "id", "isPublished", "themeColor", "title", "updatedAt", "userId") SELECT "avatarUrl", "bio", "createdAt", "displayName", "id", "isPublished", "themeColor", "title", "updatedAt", "userId" FROM "LecturerProfile";
DROP TABLE "LecturerProfile";
ALTER TABLE "new_LecturerProfile" RENAME TO "LecturerProfile";
CREATE UNIQUE INDEX "LecturerProfile_userId_key" ON "LecturerProfile"("userId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
