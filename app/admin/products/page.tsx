import Link from "next/link";
import Pagination from "@/components/shared/pagination";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { deleteProduct, getAllProducts } from "@/lib/actions/product.actions";
import { formatCurrency, formatId } from "@/lib/utils";
import DeleteDialog from "../../../components/shared/delete-dialog";

const AdminProductsPage = async (props: {
  searchParams: Promise<{
    page: string;
    query: string;
    category: string;
  }>;
}) => {
  const searchParams = await props.searchParams;

  const page = Number(searchParams.page) || 1;
  const searchText = searchParams.query || "";
  const category = searchParams.category || "";

  const products = await getAllProducts({
    query: searchText,
    page,
    category,
  });

  return (
    <div className="space-y-7">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div className="space-y-1.5">
          <p className="text-sm font-medium text-muted-foreground">
            Store management
          </p>

          <h1 className="text-3xl font-bold tracking-tight">Products</h1>

          <p className="text-sm text-muted-foreground">
            Manage your product catalog, pricing and inventory.
          </p>
        </div>

        <Button className="h-10 rounded-lg px-5">
          <Link href="/admin/products/create">
            <span className="mr-2 text-lg leading-none">+</span>
            Add Product
          </Link>
        </Button>
      </div>

      {/* Product List */}
      <section className="overflow-hidden rounded-xl border bg-card">
        {/* Table Header */}
        <div className="flex flex-col gap-1 border-b px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold">Product Catalog</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Products available in your store.
            </p>
          </div>

          <span className="text-xs text-muted-foreground">
            Page {page} of {products.totalPages}
          </span>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-b bg-muted/30 hover:bg-muted/30">
                <TableHead className="h-11 pl-5 text-xs font-semibold uppercase tracking-wide">
                  Product
                </TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wide">
                  Category
                </TableHead>
                <TableHead className="text-right text-xs font-semibold uppercase tracking-wide">
                  Price
                </TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wide">
                  Inventory
                </TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wide">
                  Rating
                </TableHead>
                <TableHead className="pr-5 text-right text-xs font-semibold uppercase tracking-wide">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {products.data.length > 0 ? (
                products.data.map((product) => (
                  <TableRow
                    key={product.id}
                    className="transition-colors hover:bg-muted/30"
                  >
                    {/* Product */}
                    <TableCell className="py-4 pl-5">
                      <div className="flex flex-col gap-1">
                        <span className="max-w-[240px] truncate font-medium">
                          {product.name}
                        </span>
                        <span className="font-mono text-xs text-muted-foreground">
                          ID: {formatId(product.id)}
                        </span>
                      </div>
                    </TableCell>

                    {/* Category */}
                    <TableCell>
                      <span className="inline-flex rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                        {product.category}
                      </span>
                    </TableCell>

                    {/* Price */}
                    <TableCell className="text-right">
                      <span className="font-semibold tabular-nums">
                        {formatCurrency(product.price)}
                      </span>
                    </TableCell>

                    {/* Inventory */}
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span
                          className={`size-2 rounded-full ${
                            product.stock > 10
                              ? "bg-emerald-500"
                              : product.stock > 0
                                ? "bg-amber-500"
                                : "bg-red-500"
                          }`}
                        />
                        <span className="text-sm text-muted-foreground">
                          {product.stock > 0
                            ? `${product.stock} units`
                            : "Out of stock"}
                        </span>
                      </div>
                    </TableCell>

                    {/* Rating */}
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        <span className="text-amber-500">★</span>
                        <span className="text-sm font-medium tabular-nums">
                          {product.rating}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          / 5
                        </span>
                      </div>
                    </TableCell>

                    {/* Actions */}
                    <TableCell className="pr-5">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8 rounded-md px-3"
                        >
                          <Link href={`/admin/products/${product.id}`}>
                            Edit
                          </Link>
                        </Button>

                        <DeleteDialog id={product.id} action={deleteProduct} />
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-52 text-center">
                    <div className="mx-auto max-w-sm space-y-2">
                      <p className="font-semibold">No products found</p>
                      <p className="text-sm text-muted-foreground">
                        Try changing your search or category filter.
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        {products.totalPages > 1 && (
          <div className="flex justify-center border-t px-5 py-4">
            <Pagination page={page} totalPages={products.totalPages} />
          </div>
        )}
      </section>
    </div>
  );
};

export default AdminProductsPage;
