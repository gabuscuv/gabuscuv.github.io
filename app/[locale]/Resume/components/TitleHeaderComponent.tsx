'use client';
export function TitleHeader(talk: {Title: string; url: string | undefined}) {
  return (
    <h3 className="text-xl font-semibold">
      {talk.url ? (
        <a
          href={talk.url}
          className="text-blue-600 underline underline-offset-4 decoration-blue-300 hover:text-blue-800 hover:decoration-blue-600 transition-colors"
          target="_blank"
          rel="noopener noreferrer"
        >
          {talk.Title}
        </a>
      ) : (
        talk.Title
      )}
    </h3>
  );
}
