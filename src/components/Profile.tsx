type Props = { name: string; bio: string; image?: string };

export default function Profile({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt={`${name} 프로필 사진`}
          className="h-40 w-40 rounded-full object-cover"
        />
      ) : (
        <div
          aria-label="프로필 사진"
          className="flex h-40 w-40 items-center justify-center rounded-full bg-gray-200 text-5xl dark:bg-gray-800"
        >
          🌳
        </div>
      )}
      <h1 className="mt-4 text-xl font-bold">{name}</h1>
      <p className="mt-1 text-gray-600 dark:text-gray-400">{bio}</p>
    </header>
  );
}
