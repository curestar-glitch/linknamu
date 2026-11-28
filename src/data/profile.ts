export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 아래 이미지 경로 또는 외부 URL. 비워두면 이름 첫 글자로 표시 */
  imageUrl?: string;
  links: LinkItem[];
};

// TODO: 보여주기용 더미 값입니다. 실제 프로필·링크로 교체하세요.
export const profile: Profile = {
  name: "Jacob Jeon",
  bio: "Disciple of Christ & Master of AI",
  imageUrl: "/jsc-photo.jpg",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com/" },
    { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com/" },
    { id: "notion", title: "Notion", url: "https://www.notion.so/" },
  ],
};
