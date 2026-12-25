import type { MDXComponents } from "mdx/types";

/** How Markdown elements look in blog posts. */
const components: MDXComponents = {
  h2: (props) => (
    <h2 className="mt-12 text-3xl font-bold text-balance" {...props} />
  ),
  h3: (props) => <h3 className="mt-9 text-2xl font-bold" {...props} />,
  p: (props) => (
    <p className="mt-5 text-xl/relaxed text-pretty first:mt-0" {...props} />
  ),
  a: (props) => (
    <a
      className="text-brand underline underline-offset-4 transition-colors hover:text-ink"
      {...props}
    />
  ),
  ul: (props) => (
    <ul className="mt-5 list-disc space-y-2 pl-6 text-xl/relaxed" {...props} />
  ),
  ol: (props) => (
    <ol
      className="mt-5 list-decimal space-y-2 pl-6 text-xl/relaxed"
      {...props}
    />
  ),
  blockquote: (props) => (
    <blockquote className="my-8 font-hand text-2xl font-bold" {...props} />
  ),
  code: (props) => (
    <code
      className="rounded bg-sun-soft px-1.5 py-0.5 text-[0.9em]"
      {...props}
    />
  ),
  pre: (props) => (
    <pre
      className="mt-6 overflow-x-auto rounded-lg bg-night p-5 text-base text-white [&_code]:bg-transparent [&_code]:p-0"
      {...props}
    />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
