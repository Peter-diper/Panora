import { auth } from "@/auth";
import { getAllOrders, deleteOrder } from "../../../lib/actions/order.actions";
import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Pagination from "@/components/shared/pagination";
import { formatCurrency, formatDateTime, formatId } from "@/lib/utils";
import DeleteDialog from "@/components/shared/delete-dialog";

export const metadata: Metadata = {
  title: "Admin Orders",
};

const OrdersPage = async (props: {
  searchParams: Promise<{ page: string }>;
}) => {
  const { page = "1" } = await props.searchParams;

  const session = await auth();

  if (session?.user.role !== "admin") {
    throw new Error("admin permission required");
  }

  const orders = await getAllOrders({
    page: Number(page),
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Orders</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage and track all customer orders.
          </p>
        </div>

        <div className="rounded-lg border bg-card px-4 py-2">
          <p className="text-xs text-muted-foreground">Current page</p>
          <p className="text-lg font-semibold tabular-nums">{page}</p>
        </div>
      </div>

      {/* Orders Table */}
      <div className="overflow-hidden rounded-xl border bg-card">
        <div className="border-b px-5 py-4">
          <h2 className="font-semibold">All Orders</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Overview of your recent transactions.
          </p>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/40 hover:bg-muted/40">
                <TableHead className="pl-5">Order ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead>Delivery</TableHead>
                <TableHead className="pr-5 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {orders.data.length > 0 ? (
                orders.data.map((order) => (
                  <TableRow key={order.id} className="group">
                    <TableCell className="pl-5 font-medium">
                      <span className="font-mono text-sm">
                        #{formatId(order.id)}
                      </span>
                    </TableCell>

                    <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                      {formatDateTime(order.createdAt).dateTime}
                    </TableCell>

                    <TableCell className="font-semibold tabular-nums">
                      {formatCurrency(order.totalPrice)}
                    </TableCell>

                    <TableCell>
                      {order.isPaid && order.paidAt ? (
                        <div className="space-y-1">
                          <span className="inline-flex rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                            Paid
                          </span>
                          <p className="text-xs text-muted-foreground">
                            {formatDateTime(order.paidAt).dateOnly}
                          </p>
                        </div>
                      ) : (
                        <span className="inline-flex rounded-full bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-600 dark:text-amber-400">
                          Not Paid
                        </span>
                      )}
                    </TableCell>

                    <TableCell>
                      {order.isDeliverd && order.deliveredAt ? (
                        <div className="space-y-1">
                          <span className="inline-flex rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                            Delivered
                          </span>
                          <p className="text-xs text-muted-foreground">
                            {formatDateTime(order.deliveredAt).dateOnly}
                          </p>
                        </div>
                      ) : (
                        <span className="inline-flex rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                          Not Delivered
                        </span>
                      )}
                    </TableCell>

                    <TableCell className="pr-5">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="outline" size="sm">
                          <Link href={`/order/${order.id}`}>Details</Link>
                        </Button>

                        <DeleteDialog id={order.id} action={deleteOrder} />
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-40 text-center">
                    <div className="space-y-2">
                      <p className="font-medium">No orders found</p>
                      <p className="text-sm text-muted-foreground">
                        Orders will appear here when customers make purchases.
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        {orders.totalPages > 1 && (
          <div className="border-t px-5 py-4">
            <Pagination
              page={Number(page) || 1}
              totalPages={orders.totalPages}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersPage;
