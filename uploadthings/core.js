//app/api/uploadthing/core.js

import { createUploadthing } from "uploadthing/next";

const f = createUploadthing();

export const ourFileRouter = {
  profileImage: f({ image: { maxFileSize: "4MB" } })
  .onUploadComplete(async ({ file }) => {
      // Returns the URL back to your frontend
      return { url: file.ufsUrl };
    }),
};










