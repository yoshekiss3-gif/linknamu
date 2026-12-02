export const profile = {
  name: "최종균",
  bio: "클로드 코딩 초심가 | 요즘에는 AI 개발에 관심이 많아요",
  image: "/profile.jpg",
};

export type LinkItem = { id: string; title: string; url: string };

export const links: LinkItem[] = [
  { id: "github", title: "♠ 깃허브", url: "https://github.com/yoshekiss3-git" },
  { id: "blog", title: "☞ 블로그", url: "https://blog.naver.com/yoshekiss3" },
  { id: "email", title: "☎ 이메일", url: "mailto:yoshekiss3@naver.com" },
];
