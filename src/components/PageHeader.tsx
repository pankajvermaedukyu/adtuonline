import React from "react";

export function PageHeader({
  title,
  subtitle,
}: {
  breadcrumb?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="bg-hero-wash border-b border-[#e6e3f1] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold text-[#192335] sm:text-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-2 max-w-3xl text-base text-[#6b7385]">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
