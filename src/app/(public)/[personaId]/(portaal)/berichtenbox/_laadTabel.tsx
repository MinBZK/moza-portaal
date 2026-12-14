import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
  VisuallyHidden,
} from "@/components/rhc";
import Skeleton from "@/components/Skeleton";

/**
 * De berichtentabel zolang de berichten worden opgehaald: de kolomkoppen met
 * per rij een skelet in de kolommen Afzender, Onderwerp en Datum. Het wachten
 * zelf meldt de tekst erboven; de rijen zijn verborgen voor schermlezers.
 *
 * @param regels Aantal rijen, zoals het aantal rijen dat straks verschijnt.
 * @param acties Met de kolom voor acties, zoals in de inbox.
 */
const LaadTabel = ({
  regels,
  acties = false,
}: {
  regels: number;
  acties?: boolean;
}) => (
  <div className="rhc-mox-table-container">
    <Table aria-busy="true">
      <TableHeader>
        <TableRow>
          <TableHeaderCell scope="col">
            <VisuallyHidden>Gemarkeerd</VisuallyHidden>
          </TableHeaderCell>
          <TableHeaderCell scope="col">Afzender</TableHeaderCell>
          <TableHeaderCell scope="col">Onderwerp</TableHeaderCell>
          <TableHeaderCell scope="col">Datum</TableHeaderCell>
          <TableHeaderCell scope="col">
            <VisuallyHidden>Bijlage</VisuallyHidden>
          </TableHeaderCell>
          {acties && (
            <TableHeaderCell scope="col">
              <VisuallyHidden>Acties</VisuallyHidden>
            </TableHeaderCell>
          )}
        </TableRow>
      </TableHeader>
      <TableBody aria-hidden="true">
        {Array.from({ length: regels }, (_, index) => (
          <TableRow key={index}>
            <TableCell />
            <TableCell>
              <Skeleton lines={1} />
            </TableCell>
            <TableCell>
              <Skeleton lines={1} />
            </TableCell>
            <TableCell>
              <Skeleton lines={1} />
            </TableCell>
            <TableCell />
            {acties && <TableCell />}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </div>
);

export default LaadTabel;
