import Main from "../components/main";
import Profile from "../components/leftaside";
import Rightaside from "../components/rightaside";
import Nav from "../components/nav";
import { currentUserProfile } from '../actions/(people)/currentUser';
import { prisma } from "../lib/db";

export default async function HomePage() {
  const users = await currentUserProfile();
  const userId = users?.user?.id;

  // Fetch the current user's posts from Neon via Prisma
  const userPosts = userId 
    ? await prisma.posts.findMany({
        where: { userId: userId },
        orderBy: { createdAt: 'desc' }
      }) 
    : [];

  return (
    <div className="bg-stone-400 w-full h-screen overflow-hidden">
      <Nav user={users.user} />

      <section className="flex gap-5 justify-center w-full h-screen">
        <Profile user={users.user} posts={userPosts} />
        <Main user={users.user} />
        <Rightaside user={users} />
      </section>
    </div>
  );
}