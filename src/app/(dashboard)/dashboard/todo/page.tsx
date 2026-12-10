import Pagination from "@/components/common/pagination";
import TodoHeader from "@/features/dashboard/todo/components/todo-header";
import TodoWrapper from "@/features/dashboard/todo/components/todo-wrapper";
import { getPaginatedTodos } from "@/features/dashboard/todo/services/actions";
import { redirect } from "next/navigation";

type TodoProps = {
  searchParams: Promise<{
    page?: string;
  }>;
};

export default async function Todo({ searchParams }: TodoProps) {
  const params = await searchParams;

  const page = Math.max(1, parseInt(params.page || "1", 10) || 1);

  const data = await getPaginatedTodos(page);

  if (page > data.currentPage) {
    redirect(
      data.currentPage === 1
        ? "/dashboard/todo"
        : `/dashboard/todo?page=${data.currentPage}`,
    );
  }

  return (
    <div>
      <TodoHeader />

      <TodoWrapper todos={data.todos} />

      <Pagination
        baseHref="/dashboard/todo"
        currentPage={data.currentPage}
        pageSize={String(data.perPage)}
        totalItemsCount={data.totalCount}
      />
    </div>
  );
}
