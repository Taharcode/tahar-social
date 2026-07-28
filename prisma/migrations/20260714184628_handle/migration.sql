/*
  Warnings:

  - You are about to drop the column `username` on the `Users` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[handle]` on the table `Users` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `handle` to the `Users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `name` to the `Users` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Users_username_key";

-- AlterTable
ALTER TABLE "Users" DROP COLUMN "username",
ADD COLUMN     "handle" TEXT NOT NULL,
ADD COLUMN     "name" TEXT NOT NULL,
ALTER COLUMN "profileImg" DROP NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Users_handle_key" ON "Users"("handle");
