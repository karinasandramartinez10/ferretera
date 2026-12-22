import { QuoteId } from "../../components/quote-detail/QuoteIdPage";

export default async function QuoteHistoryIdPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <QuoteId quoteId={id} />;
}
