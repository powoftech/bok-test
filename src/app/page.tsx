"use client"

import useSWR from "swr"

const fetcher = (url: string | URL | Request) =>
  fetch(url, {
    next: { revalidate: 3600 },
    credentials: "omit",
  }).then((r) => r.json())

export default function HomePage() {
  const { data, error, isLoading } = useSWR(
    "/api/proxy/search?include_facets=false&formats=book&languages=en&query=*&limit=10&fields=title",
    fetcher,
  )

  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error: {error.message}</div>

  return <div>{JSON.stringify(data)}</div>
}
