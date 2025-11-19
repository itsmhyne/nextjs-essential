export default async function productsDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resultParams = await params;

  return (
    <>
      <h1>Products Detail</h1>
    </>
  );
}
