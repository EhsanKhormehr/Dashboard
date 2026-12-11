import Pagination from "@/components/common/pagination";
import React from "react";

type OrdersPaginationProps = {
  currentPage: number;
  pageSize: string;
  totalItemsCount: number;
};

const OrdersPagination = ({
  currentPage,
  pageSize,
  totalItemsCount,
}: OrdersPaginationProps) => {
  return (
    <Pagination
      baseHref="/account/orders"
      currentPage={currentPage}
      pageSize={pageSize}
      totalItemsCount={totalItemsCount}
    />
  );
};

export default OrdersPagination;
