import {
  ExternalLink,
  Globe,
  ArrowUpRight,
} from "lucide-react";

const Message = ({ message, onFollowUp }) => {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[75%] rounded-3xl bg-zinc-100 px-5 py-3 text-sm text-zinc-900">
          {message.content}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">

      {/* ================= ANSWER ================= */}

      <div className="max-w-3xl">

        <div className="whitespace-pre-wrap text-[15px] leading-7 text-zinc-800">
          {message.content}
        </div>

      </div>


      {/* ================= SOURCES ================= */}

      {message.sources?.length > 0 && (
        <div className="mt-6">

          <div className="mb-3 flex items-center gap-2">
            <Globe className="h-4 w-4 text-zinc-500" />

            <h3 className="text-sm font-semibold text-zinc-800">
              Sources
            </h3>

            <span className="text-xs text-zinc-400">
              {message.sources.length}
            </span>
          </div>


          {/* Source cards */}

          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">

            {message.sources.map((source, index) => (
              <a
                key={index}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[90px] flex-col justify-between rounded-xl border border-zinc-200 bg-white p-3 transition hover:border-zinc-300 hover:bg-zinc-50 hover:shadow-sm"
              >

                {/* Top */}

                <div className="flex items-start gap-2">

                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-xs font-semibold text-zinc-600">
                    {index + 1}
                  </div>

                  <p className="line-clamp-2 text-sm font-medium leading-5 text-zinc-800">
                    {source.title}
                  </p>

                </div>


                {/* Bottom */}

                <div className="mt-3 flex items-center justify-between">

                  <span className="max-w-[85%] truncate text-xs text-zinc-400">
                    {getDomain(source.url)}
                  </span>

                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-zinc-400 transition group-hover:text-zinc-700" />

                </div>

              </a>
            ))}

          </div>

        </div>
      )}


      {/* ================= FOLLOW UP QUESTIONS ================= */}

      {message.followUpQuestions?.length > 0 && (
        <div className="mt-7">

          <h3 className="mb-3 text-sm font-semibold text-zinc-800">
            Related questions
          </h3>


          <div className="flex flex-col gap-2">

            {message.followUpQuestions.map(
              (question, index) => (
                <button
                  key={index}
                  type="button"
                  disabled={!onFollowUp}
                  onClick={() => onFollowUp(question)}
                  className="group flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-3 text-left text-sm text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50"
                >

                  <span>
                    {question}
                  </span>

                  <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition group-hover:text-zinc-700" />

                </button>
              )
            )}

          </div>

        </div>
      )}

    </div>
  );
};


// Get domain from URL

const getDomain = (url) => {
  try {
    return new URL(url).hostname.replace(
      "www.",
      ""
    );
  } catch {
    return url;
  }
};

export default Message;