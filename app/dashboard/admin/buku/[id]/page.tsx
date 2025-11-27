import EditBookForm from "./EditBookForm";


export default async function EditBookPage({ params }: any) {
  const { id } = await params;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/buku/${id}`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    return <div className="p-6 text-red-600">Gagal memuat data buku.</div>;
  }

  const data = await res.json();

  return (
    <div className="max-w-xl">
      <EditBookForm book={data.buku} />
    </div>
  );
}
