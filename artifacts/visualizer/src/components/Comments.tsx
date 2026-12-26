import Giscus from "@giscus/react";
import { useDocumentTheme } from "@/hooks/use-document-theme";
import { GISCUS_REPOSITORY } from "@/lib/giscus";

export default function Comments({ term }: { term: string }) {
  const theme = useDocumentTheme();

  return (
    <section className="pt-8 border-t border-border space-y-4" data-testid="comments-section" aria-labelledby="comments-title">
      <div className="space-y-1">
        <h2 id="comments-title" className="text-lg font-bold text-foreground">댓글</h2>
        <p className="text-sm text-muted-foreground">GitHub 계정으로 댓글을 남길 수 있으며, 작성한 내용은 GitHub Discussions에 공개됩니다.</p>
      </div>
      {/* 글이 바뀌면 원문 주소와 로그인 복귀 주소도 바뀌도록 위젯을 다시 만듭니다. */}
      <Giscus
        key={term}
        {...GISCUS_REPOSITORY}
        mapping="specific"
        term={term}
        strict="1"
        reactionsEnabled="1"
        emitMetadata="0"
        inputPosition="top"
        theme={theme === "dark" ? "transparent_dark" : "light"}
        lang="ko"
        loading="lazy"
      />
    </section>
  );
}
