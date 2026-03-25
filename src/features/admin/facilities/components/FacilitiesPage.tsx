import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Pencil, Trash2, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
import { adminApi } from '@/features/admin/api/adminApi'
import { getErrorMessage } from '@/lib/api/axios'
import { toast } from 'sonner'
import { usePagination } from '@/hooks/usePagination'
import type { Facility } from '@/types'

interface FacilityFormData {
  name: string
}

function AddFacilityDialog() {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState<FacilityFormData>({ name: '' })
  const queryClient = useQueryClient()

  const createFacilityMutation = useMutation({
    mutationFn: adminApi.createFacility,
    onSuccess: () => {
      toast.success('Facility created successfully!')
      queryClient.invalidateQueries({ queryKey: ['admin', 'facilities'] })
      setOpen(false)
      setFormData({ name: '' })
    },
    onError: (error) => {
      toast.error(getErrorMessage(error))
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name.trim()) {
      toast.error('Facility name is required')
      return
    }
    createFacilityMutation.mutate(formData)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-[#4461F2] hover:bg-[#3651E2] text-white shadow-sm">
          <Plus className="h-4 w-4 mr-2" />
          Add New Facility
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden bg-white border-0 shadow-2xl">
        <div className="bg-gradient-to-r from-[#4461F2] to-[#3651E2] px-6 py-4">
          <DialogHeader className="space-y-0">
            <DialogTitle className="text-xl font-semibold text-white flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                <Plus className="h-4 w-4 text-white" />
              </div>
              Add New Facility
            </DialogTitle>
            <p className="text-white/80 text-sm mt-1">Create a new facility for your rooms</p>
          </DialogHeader>
        </div>

        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-3">
              <label className="text-sm font-semibold text-[#152C5B] block">
                Facility Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Enter facility name (e.g., Swimming Pool, Gym, Spa)"
                  className="h-12 bg-[#F8F9FA] border-2 border-[#E9ECEF] rounded-xl px-4 text-[#152C5B] placeholder:text-[#B0B0B0] focus:border-[#4461F2] focus:bg-white transition-all duration-200 shadow-sm"
                  value={formData.name}
                  onChange={(e) => setFormData({ name: e.target.value })}
                  required
                />
              </div>
              <p className="text-xs text-[#B0B0B0] flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-[#B0B0B0]"></span>
                This facility will be available for room assignments
              </p>
            </div>

            <div className="flex gap-3 pt-4 border-t border-gray-100">
              <Button
                type="button"
                variant="outline"
                className="flex-1 h-12 border-2 border-[#E9ECEF] text-[#6C757D] hover:bg-[#F8F9FA] hover:border-[#DEE2E6] rounded-xl font-medium transition-all duration-200"
                onClick={() => setOpen(false)}
                disabled={createFacilityMutation.isPending}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1 h-12 bg-gradient-to-r from-[#4461F2] to-[#3651E2] hover:from-[#3651E2] hover:to-[#2541D2] text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50"
                disabled={createFacilityMutation.isPending}
              >
                {createFacilityMutation.isPending ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Creating...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    Add Facility
                  </div>
                )}
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function EditFacilityDialog({ facility }: { facility: Facility }) {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState<FacilityFormData>({ name: facility.name })
  const queryClient = useQueryClient()

  const updateFacilityMutation = useMutation({
    mutationFn: (data: FacilityFormData) => adminApi.updateFacility(facility._id, data),
    onSuccess: () => {
      toast.success('Facility updated successfully!')
      queryClient.invalidateQueries({ queryKey: ['admin', 'facilities'] })
      setOpen(false)
    },
    onError: (error) => {
      toast.error(getErrorMessage(error))
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name.trim()) {
      toast.error('Facility name is required')
      return
    }
    updateFacilityMutation.mutate(formData)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:bg-blue-50 hover:text-[#4461F2] transition-colors">
          <Pencil className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden bg-white border-0 shadow-2xl">
        <div className="bg-gradient-to-r from-[#4461F2] to-[#3651E2] px-6 py-4">
          <DialogHeader className="space-y-0">
            <DialogTitle className="text-xl font-semibold text-white flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                <Pencil className="h-4 w-4 text-white" />
              </div>
              Edit Facility
            </DialogTitle>
            <p className="text-white/80 text-sm mt-1">Update facility information</p>
          </DialogHeader>
        </div>

        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-3">
              <label className="text-sm font-semibold text-[#152C5B] block">
                Facility Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Enter facility name"
                  className="h-12 bg-[#F8F9FA] border-2 border-[#E9ECEF] rounded-xl px-4 text-[#152C5B] placeholder:text-[#B0B0B0] focus:border-[#4461F2] focus:bg-white transition-all duration-200 shadow-sm"
                  value={formData.name}
                  onChange={(e) => setFormData({ name: e.target.value })}
                  required
                />
              </div>
              <p className="text-xs text-[#B0B0B0] flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-[#B0B0B0]"></span>
                Changes will be applied to all rooms using this facility
              </p>
            </div>

            <div className="flex gap-3 pt-4 border-t border-gray-100">
              <Button
                type="button"
                variant="outline"
                className="flex-1 h-12 border-2 border-[#E9ECEF] text-[#6C757D] hover:bg-[#F8F9FA] hover:border-[#DEE2E6] rounded-xl font-medium transition-all duration-200"
                onClick={() => setOpen(false)}
                disabled={updateFacilityMutation.isPending}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1 h-12 bg-gradient-to-r from-[#4461F2] to-[#3651E2] hover:from-[#3651E2] hover:to-[#2541D2] text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50"
                disabled={updateFacilityMutation.isPending}
              >
                {updateFacilityMutation.isPending ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Updating...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Pencil className="h-4 w-4" />
                    Update Facility
                  </div>
                )}
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function DeleteFacilityDialog({ facility }: { facility: Facility }) {
  const [open, setOpen] = useState(false)
  const queryClient = useQueryClient()

  const deleteFacilityMutation = useMutation({
    mutationFn: () => adminApi.deleteFacility(facility._id),
    onSuccess: () => {
      toast.success('Facility deleted successfully!')
      queryClient.invalidateQueries({ queryKey: ['admin', 'facilities'] })
      setOpen(false)
    },
    onError: (error) => {
      toast.error(getErrorMessage(error))
    },
  })

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50 transition-colors">
          <Trash2 className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden bg-white border-0 shadow-2xl">
        <div className="bg-gradient-to-r from-red-500 to-red-600 px-6 py-4">
          <DialogHeader className="space-y-0">
            <DialogTitle className="text-xl font-semibold text-white flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                <Trash2 className="h-4 w-4 text-white" />
              </div>
              Delete Facility
            </DialogTitle>
            <p className="text-white/80 text-sm mt-1">This action cannot be undone</p>
          </DialogHeader>
        </div>

        <div className="p-6">
          <div className="space-y-6">
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Trash2 className="h-4 w-4 text-red-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-red-800 mb-1">Confirm Deletion</h4>
                  <p className="text-red-700 text-sm leading-relaxed">
                    Are you sure you want to delete the facility <strong>"{facility.name}"</strong>?
                    This will remove it from all rooms and cannot be undone.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-amber-600 text-xs font-bold">!</span>
                </div>
                <div>
                  <p className="text-amber-800 text-sm">
                    <strong>Warning:</strong> Any rooms currently using this facility will have it removed from their amenities list.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-gray-100">
              <Button
                type="button"
                variant="outline"
                className="flex-1 h-12 border-2 border-[#E9ECEF] text-[#6C757D] hover:bg-[#F8F9FA] hover:border-[#DEE2E6] rounded-xl font-medium transition-all duration-200"
                onClick={() => setOpen(false)}
                disabled={deleteFacilityMutation.isPending}
              >
                Cancel
              </Button>
              <Button
                type="button"
                className="flex-1 h-12 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50"
                disabled={deleteFacilityMutation.isPending}
                onClick={() => deleteFacilityMutation.mutate()}
              >
                {deleteFacilityMutation.isPending ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Deleting...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Trash2 className="h-4 w-4" />
                    Delete Facility
                  </div>
                )}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default function FacilitiesPage() {
  const { data: facilitiesData, isLoading } = useQuery({
    queryKey: ['admin', 'facilities'],
    queryFn: () => adminApi.getAllFacilities({ page: 1, size: 1000 }),
  })

  const facilities = facilitiesData?.data?.facilities || []
  const totalFacilities = facilitiesData?.data?.totalCount || 0

  // Pagination hook
  const {
    currentPage,
    totalPages,
    paginatedData,
    setCurrentPage,
    startIndex,
    endIndex,
    totalItems
  } = usePagination({ data: facilities, itemsPerPage: 10 })

  if (isLoading) {
    return (
      <div className="p-8">
        <div className="animate-pulse space-y-6">
          <div className="flex justify-between items-center">
            <div className="h-8 bg-gray-200 rounded w-48" />
            <div className="h-10 bg-gray-200 rounded w-32" />
          </div>
          <div className="bg-gray-200 h-64 rounded-lg" />
        </div>
      </div>
    )
  }

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#152C5B]">Facilities Table Details</h1>
          <p className="text-[#B0B0B0] mt-1">You can check all details</p>
        </div>
        <AddFacilityDialog />
      </div>

      {/* Facilities Table */}
      <div className="bg-white rounded-lg border border-gray-200">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-gray-200">
              <TableHead className="text-[#152C5B] font-semibold">ID</TableHead>
              <TableHead className="text-[#152C5B] font-semibold">Facility Name</TableHead>
              <TableHead className="text-[#152C5B] font-semibold">Status</TableHead>
              <TableHead className="text-[#152C5B] font-semibold">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedData.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-8 text-[#B0B0B0]">
                  No facilities found. Add your first facility to get started.
                </TableCell>
              </TableRow>
            ) : (
              paginatedData.map((facility: Facility, index: number) => (
                <TableRow key={facility._id} className="border-b border-gray-100 hover:bg-gray-50">
                  <TableCell className="font-medium text-[#152C5B]">
                    #{String(startIndex + index + 1).padStart(3, '0')}
                  </TableCell>
                  <TableCell className="font-medium text-[#152C5B]">
                    {facility.name}
                  </TableCell>
                  <TableCell>
                    <Badge className="bg-[#E8F5E9] text-[#1ABC9C] hover:bg-[#E8F5E9]">
                      Active
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <EditFacilityDialog facility={facility} />
                      <DeleteFacilityDialog facility={facility} />
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-4 border-t">
            <div className="text-sm text-[#B0B0B0]">
              Showing {startIndex + 1} to {endIndex} of {totalItems} entries
            </div>
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    onClick={() => setCurrentPage(currentPage - 1)}
                    className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                  />
                </PaginationItem>

                {/* Show page numbers */}
                {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                  let pageNumber: number;
                  if (totalPages <= 5) {
                    pageNumber = i + 1;
                  } else if (currentPage <= 3) {
                    pageNumber = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNumber = totalPages - 4 + i;
                  } else {
                    pageNumber = currentPage - 2 + i;
                  }

                  return (
                    <PaginationItem key={pageNumber}>
                      <PaginationLink
                        onClick={() => setCurrentPage(pageNumber)}
                        isActive={currentPage === pageNumber}
                        className="cursor-pointer"
                      >
                        {pageNumber}
                      </PaginationLink>
                    </PaginationItem>
                  );
                })}

                {totalPages > 5 && currentPage < totalPages - 2 && (
                  <>
                    <PaginationItem>
                      <PaginationEllipsis />
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationLink
                        onClick={() => setCurrentPage(totalPages)}
                        className="cursor-pointer"
                      >
                        {totalPages}
                      </PaginationLink>
                    </PaginationItem>
                  </>
                )}

                <PaginationItem>
                  <PaginationNext
                    onClick={() => setCurrentPage(currentPage + 1)}
                    className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        )}
      </div>

      {/* Statistics */}
      <div className="flex gap-6">
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="text-[#B0B0B0] text-sm">Total Facilities</div>
          <div className="text-2xl font-bold text-[#152C5B]">{totalFacilities}</div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="text-[#B0B0B0] text-sm">Active Facilities</div>
          <div className="text-2xl font-bold text-[#1ABC9C]">{totalFacilities}</div>
        </div>
      </div>
    </div>
  )
}