import { MovieRow } from "./MovieRow";
import { TableHead } from "./TableHead";

export function CatalogTable({ rows, onEdit, onOpen, onDelete }) {
  void rows;
  void onEdit;
  void onOpen;
  void MovieRow;

  return (
    <div className="table-wrap">
      <table>
        <TableHead />
        <tbody>
          {rows.map((movie) => (
  <MovieRow
    key={movie.id}
    movie={movie}
    onEdit={onEdit}
    onOpen={onOpen}
    onDelete={onDelete}
  />
))}
        </tbody>
      </table>
    </div>
  );
}
