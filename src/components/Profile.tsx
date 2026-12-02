type Props = { name: string; bio: string; image?: string };

export default function Profile({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt={`${name} 프로필 사진`}
          width={150}
          height={150}
          className="h-[150px] w-[150px] rounded-full object-cover shadow-[0_12px_32px_-8px_rgba(160,90,50,0.45)] ring-4 ring-white/70 dark:ring-white/10"
        />
      ) : (
        <div
          aria-label="프로필 사진"
          className="flex h-40 w-40 items-center justify-center rounded-full bg-gray-200 text-5xl dark:bg-gray-800"
        >
          🌳
        </div>
      )}
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 text-sm leading-relaxed text-[color:var(--muted)] text-balance">
        {bio}
      </p>
    </header>
  );
}
