import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { ProductGetPayload } from "../../../../../generated/prisma/models";
import ProductStockRow from "./product-stock-row";

type ProductStockTableProps = {
  products: ProductGetPayload<{ include: { category: true } }>[];
};

export default function ProductStockTable({
  products,
}: ProductStockTableProps) {
  return (
    <Table className="min-w-[760px]">
      <TableHeader>
        <TableRow>
          <TableHead>Image</TableHead>
          <TableHead>Product Name</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Price</TableHead>
          <TableHead>Stock</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Update Stock</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {products.length === 0 && (
          <TableRow>
            <TableCell
              colSpan={7}
              className="py-10 text-center text-muted-foreground"
            >
              No products found.
            </TableCell>
          </TableRow>
        )}
        {products.map((product) => (
          <ProductStockRow
            key={`${product.id}-${product.stock}`}
            id={product.id}
            name={product.name}
            price={product.price}
            category={product.category.name}
            thumbnail={product.thumbnail}
            stock={product.stock}
          />
        ))}
      </TableBody>
    </Table>
  );
}
