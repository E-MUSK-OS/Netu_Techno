import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { blogsData } from "@/config/blogs";
import { BlogArticleClient } from "@/components/blog/BlogArticleClient";

export const instant = false;

export async function generateStaticParams() {
  return blogsData.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogsData.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Article Not Found | Netu Techno",
    };
  }

  return {
    title: `${post.title} — Netu Techno (Netutechno) Engineering Insights`,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} | Netu Techno Insights`,
      description: post.excerpt,
      url: `${siteConfig.url}/blog/${post.slug}`,
      siteName: `${siteConfig.name} (Netutechno)`,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author.name],
      tags: post.tags,
      images: [
        {
          url: "/images/netu-techno-clean.png",
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: ["/images/netu-techno-clean.png"],
    },
  };
}

function BlogSkeleton() {
  return (
    <div className="min-h-screen bg-[#FAF8F4] pt-14 pb-20">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 space-y-8 animate-pulse">
        <div className="h-3 w-40 bg-[#E4DFD3]" />
        <div className="h-14 w-4/5 bg-[#E4DFD3]" />
        <div className="h-6 w-2/3 bg-[#E4DFD3]" />
        <div className="h-64 w-full border border-[#E4DFD3] bg-[#FFFFFF]" />
      </div>
    </div>
  );
}

async function BlogArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = blogsData.findIndex((p) => p.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const post = blogsData[currentIndex];
  const nextPost =
    currentIndex < blogsData.length - 1
      ? blogsData[currentIndex + 1]
      : blogsData[0];

  const articleStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: `${siteConfig.url}/blog`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: `${siteConfig.url}/blog/${post.slug}`,
          },
        ],
      },
      {
        "@type": "BlogPosting",
        "@id": `${siteConfig.url}/blog/${post.slug}#article`,
        headline: post.title,
        description: post.excerpt,
        url: `${siteConfig.url}/blog/${post.slug}`,
        datePublished: post.publishedAt,
        author: {
          "@type": "Organization",
          name: post.author.name,
        },
        publisher: {
          "@type": "Organization",
          name: siteConfig.name,
          url: siteConfig.url,
          logo: {
            "@type": "ImageObject",
            url: `${siteConfig.url}/images/netu-techno-clean.png`,
          },
        },
        articleSection: post.category,
        keywords: post.tags.join(", "),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleStructuredData),
        }}
      />
      <BlogArticleClient post={post} nextPost={nextPost} />
    </>
  );
}

export default function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<BlogSkeleton />}>
      <BlogArticleContent params={params} />
    </Suspense>
  );
}
