import type { GiscusProps } from "@giscus/react";

// 댓글이 저장되는 저장소 설정입니다. 저장소를 옮기면 네 값을 함께 바꿔야 합니다.
export const GISCUS_REPOSITORY = {
  repo: "rojae/PackeTracing",
  repoId: "R_kgDOWim_sw",
  category: "Announcements",
  categoryId: "DIC_kwDOWim_s84DObEn",
} satisfies Pick<GiscusProps, "repo" | "repoId" | "category" | "categoryId">;
