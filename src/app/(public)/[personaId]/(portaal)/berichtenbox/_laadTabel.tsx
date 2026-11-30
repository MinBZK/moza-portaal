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
 * een skelet eronder. Het wachten zelf meldt OphaalVoortgang erboven.
 *
 * @param regels Aantal balken, zoals het aantal rijen dat straks verschijnt.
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
      <TableBody>
        <TableRow>
          <TableCell colSpan={acties ? 6 : 5}>
            <Skeleton lines={regels} />
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  </div>
);

export default LaadTabel;
