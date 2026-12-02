type Props = { title: string; url: string };

export default function LinkCard({ title, url }: Props) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full rounded-2xl border border-white/60 bg-white/40 px-6 py-4 text-center font-medium shadow-[0_8px_24px_-12px_rgba(180,100,60,0.25)] backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:bg-white/60 dark:border-white/10 dark:bg-white/5 dark:shadow-black/30 dark:hover:bg-white/10"
    >
      {title}
    </a>
  );
}
