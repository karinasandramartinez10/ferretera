import UserQuoteIdPage from "./UserQuoteIdPage";

export default async function UserQuoteDetailPage({ params }) {
  const { id } = await params;
  return <UserQuoteIdPage quoteId={id} />;
} 