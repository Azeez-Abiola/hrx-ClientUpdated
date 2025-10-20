import { useEffect, useMemo } from 'react';
import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
  getPaginationRowModel,
} from '@tanstack/react-table';
import { cn } from '@/utils/lib';
import { Table, TableBody, TableCell, TableEmpty, TableHead, TableHeader, TableRow } from './table';
import {
  PaginationContent,
  PaginationPrevious,
  PaginationNext,
  PaginationItem,
  Pagination,
} from './pagination';

export type PaginationMeta = {
  total: number;
  currentPage: number;
  totalPages: number;
  pageSize?: number;
};

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[] | null;
  onRowClick?: (row: TData) => void;
  pagination?: PaginationMeta;
  onPage?: (page: number) => void;
  loading?: boolean;
  tableName?: string;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  onRowClick,
  pagination,
  onPage,
  loading = false,
  tableName,
}: DataTableProps<TData, TValue>) {
  const {
    getHeaderGroups,
    getRowModel,
    nextPage,
    previousPage,
    getCanNextPage,
    getCanPreviousPage,
    // getPageCount,
    setPageIndex,
    // getState,
  } = useReactTable({
    data: data ?? [],
    columns,
    initialState: {
      ...(pagination !== undefined && {
        pagination: {
          pageIndex: pagination?.currentPage - 1,
          pageSize: pagination?.pageSize,
        },
      }),
    },
    manualPagination: !!pagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    pageCount: pagination?.totalPages,
  });

  useEffect(() => {
    setPageIndex(pagination?.currentPage ? pagination.currentPage - 1 : 0);
  }, [pagination?.currentPage, setPageIndex]);

  const pageOptions = useMemo(() => {
    const pageNumbers = [];
    const totalPages = pagination?.totalPages || 1;
    const currentPage = pagination?.currentPage || 1;

    if (totalPages <= 6) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      let startPage = Math.max(1, currentPage - 2);
      const endPage = Math.min(totalPages, startPage + 5);

      if (endPage - startPage < 5) {
        startPage = Math.max(1, endPage - 5);
      }

      for (let i = startPage; i <= endPage; i++) {
        pageNumbers.push(i);
      }
    }

    return pageNumbers;
  }, [pagination?.totalPages, pagination?.currentPage]);

  const isDataEmpty = !data || data?.length === 0;

  const skeletonData = new Array(5).fill(null);

  return (
    <>
      <div
        style={{
          height: '100%',
          width: '100%',
          borderRadius: '10px',
          border: '1px solid #F0F1F4',
        }}
        className='h-full w-full my-10 rounded-md border border-[#CED3DD] py-4 sm:rounded-xl'
      >
        <Table>
          <TableHeader>
            {getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} className='!font-semibold !text-[#475467]'>
                    {!header.isPlaceholder &&
                      flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {loading ? (
              skeletonData.map((_, rowIndex) => (
                <TableRow key={rowIndex}>
                  {columns.map((_, cellIndex) => (
                    <TableCell key={cellIndex}>
                      <div className='flex animate-pulse'>
                        <div className='h-8 w-full bg-[#f5f5f5]'></div>
                      </div>
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <>
                {isDataEmpty ? (
                  <TableEmpty colSpan={columns.length} className=''>
                    <div className='flex flex-col items-center justify-center space-y-6'>
                      <div className='flex items-center justify-center'>
                        <img src='/svgs/empty.svg' alt='empty-data' className='h-full w-full' />
                      </div>

                      <div className='flex flex-col items-center justify-center space-y-2'>
                        <h4 className='text-xl font-bold text-[#070A2C]'>No {tableName}</h4>

                        <p className='text-sm font-medium text-[#6A6C88]'>
                          No {tableName} found at the moment
                        </p>
                      </div>
                    </div>
                  </TableEmpty>
                ) : (
                  getRowModel().rows.map((row) => (
                    <TableRow
                      key={row.id}
                      onClick={() => onRowClick?.(row.original)}
                      data-state={row.getIsSelected() && 'selected'}
                      className={cn(
                        row.index % 2 === 1 ? 'bg-[#F7F7F7]' : 'bg-white',
                        'data-[state=selected]:bg-[#F1FCF6]',
                      )}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id} color='#475467'>
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                )}
              </>
            )}
          </TableBody>
        </Table>

        {data?.length && pagination ? (
          <div className='mt-3 px-4 sm:mt-6'>
            {pagination && (
              <div className='w-full'>
                <Pagination>
                  <PaginationContent className='flex w-full items-center justify-between'>
                    <p className='text-[10px] font-bold text-[#070A2C] sm:text-sm'>
                      Page {pagination.currentPage} of {pagination.totalPages}
                    </p>

                    <div className='flex items-center space-x-1'>
                      {pageOptions.map((number) => (
                        <button
                          key={number}
                          onClick={() => onPage?.(number)}
                          className={cn(
                            'flex h-10 w-10 items-center justify-center rounded-md text-sm font-medium',
                            pagination.currentPage === number
                              ? 'border border-[#2C3ADF] text-black'
                              : 'text-[#98A2B3]',
                          )}
                        >
                          {number}
                        </button>
                      ))}
                    </div>

                    <div className='flex items-center'>
                      <PaginationItem>
                        <PaginationPrevious
                          aria-disabled={!getCanPreviousPage()}
                          disabled={!getCanPreviousPage()}
                          onClick={() => {
                            const newPage = (pagination?.currentPage || 1) - 1;
                            previousPage();
                            onPage?.(newPage);
                          }}
                        />
                      </PaginationItem>

                      <PaginationItem>
                        <PaginationNext
                          aria-disabled={!getCanNextPage()}
                          disabled={!getCanNextPage()}
                          onClick={() => {
                            nextPage();
                            onPage?.(pagination?.currentPage + 1);
                          }}
                        />
                      </PaginationItem>
                    </div>
                  </PaginationContent>
                </Pagination>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </>
  );
}
