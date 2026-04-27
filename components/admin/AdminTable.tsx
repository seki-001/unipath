'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Trash2, Pencil, ExternalLink } from 'lucide-react'
import clsx from 'clsx'

export interface Column<T> {
  key: string
  label: string
  render?: (row: T) => React.ReactNode
  className?: string
}

interface AdminTableProps<T extends { id: string }> {
  data: T[]
  columns: Column<T>[]
  editHref: (row: T) => string
  viewHref?: (row: T) => string
  onDelete: (id: string) => Promise<void>
  emptyMessage?: string
}

export default function AdminTable<T extends { id: string }>({
  data,
  columns,
  editHref,
  viewHref,
  onDelete,
  emptyMessage = 'No records found.',
}: AdminTableProps<T>) {
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [confirmId, setConfirmId] = useState<string | null>(null)
  const [rows, setRows] = useState(data)

  async function handleDelete(id: string) {
    if (confirmId !== id) {
      setConfirmId(id)
      return
    }
    setDeletingId(id)
    try {
      await onDelete(id)
      setRows((prev) => prev.filter((r) => r.id !== id))
    } catch {
      alert('Failed to delete. Please try again.')
    } finally {
      setDeletingId(null)
      setConfirmId(null)
    }
  }

  if (rows.length === 0) {
    return (
      <div className="text-center py-16 text-sm text-[#9CA3AF]">
        {emptyMessage}
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-100 bg-white shadow-card">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-100 bg-gray-50">
            {columns.map((col) => (
              <th
                key={col.key}
                className={clsx('text-left px-4 py-3 text-xs font-semibold text-[#9CA3AF] uppercase tracking-wide', col.className)}
              >
                {col.label}
              </th>
            ))}
            <th className="text-right px-4 py-3 text-xs font-semibold text-[#9CA3AF] uppercase tracking-wide">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {rows.map((row) => (
            <tr key={row.id} className="hover:bg-gray-50 transition-colors">
              {columns.map((col) => (
                <td key={col.key} className={clsx('px-4 py-3 text-[#4B5563]', col.className)}>
                  {col.render ? col.render(row) : String((row as Record<string, unknown>)[col.key] ?? '—')}
                </td>
              ))}
              <td className="px-4 py-3">
                <div className="flex items-center justify-end gap-2">
                  {viewHref && (
                    <Link
                      href={viewHref(row)}
                      target="_blank"
                      className="p-1.5 text-[#9CA3AF] hover:text-[#1E3A5F] hover:bg-blue-50 rounded-lg transition-colors"
                      title="View live page"
                    >
                      <ExternalLink size={14} />
                    </Link>
                  )}
                  <Link
                    href={editHref(row)}
                    className="p-1.5 text-[#9CA3AF] hover:text-[#1E3A5F] hover:bg-blue-50 rounded-lg transition-colors"
                    title="Edit"
                  >
                    <Pencil size={14} />
                  </Link>
                  <button
                    onClick={() => handleDelete(row.id)}
                    disabled={deletingId === row.id}
                    className={clsx(
                      'p-1.5 rounded-lg transition-colors text-xs',
                      confirmId === row.id
                        ? 'bg-red-600 text-white px-2'
                        : 'text-[#9CA3AF] hover:text-red-600 hover:bg-red-50'
                    )}
                    title="Delete"
                  >
                    {confirmId === row.id
                      ? (deletingId === row.id ? '...' : 'Sure?')
                      : <Trash2 size={14} />}
                  </button>
                  {confirmId === row.id && deletingId !== row.id && (
                    <button
                      onClick={() => setConfirmId(null)}
                      className="p-1.5 text-[#9CA3AF] hover:text-[#4B5563] rounded-lg text-xs"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
