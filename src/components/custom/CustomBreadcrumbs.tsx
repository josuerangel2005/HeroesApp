import React from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "../ui/breadcrumb";

interface CustomBreadcrumbsProps {
  pathname: string;
}

export const CustomBreadcrumbs = ({ pathname }: CustomBreadcrumbsProps) => {
  const segments = pathname.replace("/", "home/").split("/").filter(Boolean);

  if (segments.length === 0) {
    return null;
  }

  return (
    <Breadcrumb className="mb-4">
      <BreadcrumbList>
        {segments.map((seg, idx) => (
          <React.Fragment key={idx}>
            <BreadcrumbItem>
              <BreadcrumbLink href={seg === "home" ? "/" : `/${seg}`}>
                {seg[0].toUpperCase() + seg.slice(1)}
              </BreadcrumbLink>
            </BreadcrumbItem>
            {idx < segments.length - 1 && <BreadcrumbSeparator />}
          </React.Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
};

