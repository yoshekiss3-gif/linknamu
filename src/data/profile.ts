// 보여 주기용 더미 값입니다. 실제 내용은 나중에 교체하세요.
export const profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  image: "/profile-dummy.svg",
};

export type LinkItem = { id: string; title: string; url: string };

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com" },
  { id: "blog", title: "Blog", url: "https://example.com/blog" },
];
