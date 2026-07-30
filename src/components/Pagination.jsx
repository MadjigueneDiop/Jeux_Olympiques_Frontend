export default function Pagination({
  currentPage,
  totalPages,
  setCurrentPage,
}) {
  return (
    <div className="flex justify-center gap-4 mt-8">

      <button
        onClick={() =>
          setCurrentPage(currentPage - 1)
        }
        disabled={currentPage === 1}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Précédent
      </button>

      <span className="font-bold">
        {currentPage} / {totalPages}
      </span>

      <button
        onClick={() =>
          setCurrentPage(currentPage + 1)
        }
        disabled={
          currentPage === totalPages
        }
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Suivant
      </button>

    </div>
  );
}