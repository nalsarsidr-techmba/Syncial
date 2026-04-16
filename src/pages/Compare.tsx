import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { agencies } from "@/data/agencies";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const compareSet = agencies.slice(0, 3);

const Compare = () => {
  const exportPdf = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="container mx-auto space-y-8 px-4 py-10">
        <section className="border border-border p-6">
          <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Comparison tool</p>
          <h1 className="mt-2 font-display text-5xl">Compare agencies side by side</h1>
          <button onClick={exportPdf} className="mt-5 h-11 border border-foreground bg-foreground px-5 text-xs uppercase tracking-[0.2em] text-background">Export to PDF</button>
        </section>

        <section className="border border-border p-2 md:p-5">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Agency</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Services</TableHead>
                <TableHead>Reviews</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {compareSet.map((agency) => (
                <TableRow key={agency.id}>
                  <TableCell className="font-medium">{agency.name}</TableCell>
                  <TableCell>{agency.rating}</TableCell>
                  <TableCell>{agency.hourlyRate}</TableCell>
                  <TableCell>{agency.services.join(", ")}</TableCell>
                  <TableCell>{agency.reviews}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Compare;
