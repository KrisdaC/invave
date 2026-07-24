import PostForm from "@/components/admin/PostForm";

export default function NewPostPage() {
  return (
    <section className="border border-white/10 p-6">
      <h2 className="mb-6 text-xs font-bold tracking-[0.25em] text-white">
        NEW POST
      </h2>
      <PostForm />
    </section>
  );
}
