import type { PackageSummary } from "../api/types/packageSummary";
import { Link } from "react-router-dom";

interface PackageListItemProps {
  _package: PackageSummary;
}

// package is a reserved word so _package is used instead
function PackageListItem({ _package }: PackageListItemProps) {
  const uniqueKeywords = [...(new Set(_package.keywords) || [])];

  const renderedKeywords = uniqueKeywords.map((keyword) => {
    return (
      <div
        key={keyword}
        className="border border-gray-300 py-0.5 my-0.5 mx-0.5 px-1 text-xs bg-slate-200 rounded"
      >
        {keyword}
      </div>
    );
  }); // map over keywords or (if undefined) an empty array

  return (
    <div className="border p-4 rounded flex justify-between items-center">
      <div className="flex flex-col gap-3 mr-5">
        <Link to={`/packages/${_package.name}`} className="text-xl font-bold">
          {_package.name}
        </Link>
        <p className="text-sm text-gray-500">{_package.description}</p>
        <div className="flex gap-1 flex-wrap">{renderedKeywords}</div>
      </div>
      <div className="mr-8">
        <Link
          to={`/packages/${_package.name}`}
          className="py-2 px-3 rounded bg-black text-white text-lg"
        >
          View
        </Link>
      </div>
    </div>
  );
}

export default PackageListItem;
