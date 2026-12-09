import type { ComponentPropsWithoutRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";

function MdxLink({ href = "", ...props }: ComponentPropsWithoutRef<"a">) {
  if (href.startsWith("/") || href.startsWith("#")) {
    return <Link href={href} {...props} />;
  }
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />;
}

function MdxImage({ src, alt = "", width, height }: ComponentPropsWithoutRef<"img">) {
  if (typeof src !== "string") return null;
  return (
    <Image
      src={src}
      alt={alt}
      width={Number(width) || 1600}
      height={Number(height) || 900}
      sizes="(min-width: 768px) 768px, 100vw"
      className="rounded-xl border border-line"
    />
  );
}

const components = {
  a: MdxLink,
  img: MdxImage,
};

export default function Mdx({ source }: { source: string }) {
  return (
    <div className="prose max-w-none prose-slate prose-headings:font-display prose-headings:text-ink prose-a:text-accent prose-a:underline-offset-2 hover:prose-a:text-ink prose-code:font-normal prose-code:before:content-none prose-code:after:content-none prose-pre:rounded-xl prose-pre:border prose-pre:border-line prose-pre:bg-ink [&_:not(pre)>code]:rounded [&_:not(pre)>code]:bg-surface [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-0.5">
      <MDXRemote source={source} components={components} />
    </div>
  );
}
