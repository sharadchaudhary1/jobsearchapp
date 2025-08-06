
 //@ts-nocheck


import prismaClient from "@/services/prisma";
import Link from "next/link";

export default async function Company() {
  const companies = await prismaClient.company.findMany({
    include: {
      owner: true,
    },
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-blue-700 mb-6">All Companies</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {companies.map((company) => (
          <div
            key={company.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 p-6"
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              {company.name}
            </h2>
            <p className="text-gray-600 line-clamp-3">{company.description}</p>
            <p className="text-sm text-gray-500 mt-3">
              <span className="font-medium">Owner:</span> {company.owner.email}
            </p>

            <Link
              href={`/company/${company.id}`}
              className="inline-block mt-4 text-blue-600 hover:underline text-sm font-medium"
            >
              View Details →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
