import {
  QueryClient,
  dehydrate,
  HydrationBoundary,
} from "@tanstack/react-query";
import NotesClient from "./Notes.client";
import { fetchNotes } from "../../../../lib/api";

type Props = {
  params: Promise<{ tag?: string[] }>;
};

export default async function NotesPage({ params }: Props) {
  const resolvedParams = await params;
  const firstTag = resolvedParams.tag?.[0];

  const page = 1;
  const perPage = 12;
  const search = "";

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["notes", { page, perPage, search, tag: firstTag }],
    queryFn: () => fetchNotes(page, perPage, search, firstTag),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient tag={firstTag} />
    </HydrationBoundary>
  );
}
