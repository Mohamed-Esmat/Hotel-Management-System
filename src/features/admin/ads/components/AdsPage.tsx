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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { adminApi } from '@/features/admin/api/adminApi'
import { getErrorMessage } from '@/lib/api/axios'
import { toast } from 'sonner'
import type { Ad, Room } from '@/types'

interface AdFormData {
  roomId: string
  discount: number
  isActive: boolean
}

function AddAdDialog() {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState<AdFormData>({
    roomId: '',
    discount: 0,
    isActive: true,
  })
  const queryClient = useQueryClient()

  // Fetch rooms for the dropdown
  const { data: roomsData } = useQuery({
    queryKey: ['admin', 'rooms'],
    queryFn: () => adminApi.getAllRooms({ page: 1, size: 100 }),
  })

  const rooms: Room[] = roomsData?.data?.rooms || []

  const createAdMutation = useMutation({
    mutationFn: adminApi.createAd,
    onSuccess: () => {
      toast.success('Ad created successfully!')
      queryClient.invalidateQueries({ queryKey: ['admin', 'ads'] })
      setOpen(false)
      setFormData({ roomId: '', discount: 0, isActive: true })
    },
    onError: (error) => {
      toast.error(getErrorMessage(error))
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.roomId) {
      toast.error('Please select a room')
      return
    }
    if (formData.discount <= 0 || formData.discount > 100) {
      toast.error('Discount must be between 1 and 100')
      return
    }
    createAdMutation.mutate(formData)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-[#4461F2] hover:bg-[#3651E2] text-white shadow-sm">
          <Plus className="h-4 w-4 mr-2" />
          Add New Ad
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[550px] p-0 overflow-hidden bg-white border-0 shadow-2xl">
        <div className="bg-gradient-to-r from-[#4461F2] to-[#3651E2] px-6 py-4">
          <DialogHeader className="space-y-0">
            <DialogTitle className="text-xl font-semibold text-white flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                <Plus className="h-4 w-4 text-white" />
              </div>
              Add New Ad
            </DialogTitle>
            <p className="text-white/80 text-sm mt-1">Create a promotional ad for a room</p>
          </DialogHeader>
        </div>

        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-3">
              <label className="text-sm font-semibold text-[#152C5B] block">
                Select Room <span className="text-red-500">*</span>
              </label>
              <Select value={formData.roomId} onValueChange={(value) => setFormData(prev => ({ ...prev, roomId: value }))}>
                <SelectTrigger className="h-12 bg-[#F8F9FA] border-2 border-[#E9ECEF] rounded-xl px-4 text-[#152C5B] focus:border-[#4461F2] focus:bg-white transition-all duration-200 shadow-sm">
                  <SelectValue placeholder="Choose a room for this ad" />
                </SelectTrigger>
                <SelectContent className="max-h-60">
                  {rooms.map((room) => (
                    <SelectItem key={room._id} value={room._id} className="py-3">
                      <div className="flex items-center justify-between w-full">
                        <span className="font-medium">Room {room.roomNumber}</span>
                        <span className="text-sm text-[#B0B0B0] ml-2">${room.price}/night</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-semibold text-[#152C5B] block">
                Discount Percentage <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Input
                  type="number"
                  min="1"
                  max="100"
                  placeholder="e.g., 25"
                  className="h-12 bg-[#F8F9FA] border-2 border-[#E9ECEF] rounded-xl px-4 pr-12 text-[#152C5B] placeholder:text-[#B0B0B0] focus:border-[#4461F2] focus:bg-white transition-all duration-200 shadow-sm"
                  value={formData.discount || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, discount: parseInt(e.target.value) || 0 }))}
                  required
                />
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#B0B0B0] font-medium">
                  %
                </div>
              </div>
              <p className="text-xs text-[#B0B0B0] flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-[#B0B0B0]"></span>
                Enter a value between 1-100%
              </p>
            </div>

            <div className="bg-[#F8F9FA] rounded-xl p-4 border-2 border-[#E9ECEF]">
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-semibold text-[#152C5B] block">Active Status</label>
                  <p className="text-xs text-[#B0B0B0] mt-1">Enable this ad to show on the website</p>
                </div>
                <Switch
                  checked={formData.isActive}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isActive: checked }))}
                />
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-gray-100">
              <Button
                type="button"
                variant="outline"
                className="flex-1 h-12 border-2 border-[#E9ECEF] text-[#6C757D] hover:bg-[#F8F9FA] hover:border-[#DEE2E6] rounded-xl font-medium transition-all duration-200"
                onClick={() => setOpen(false)}
                disabled={createAdMutation.isPending}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1 h-12 bg-gradient-to-r from-[#4461F2] to-[#3651E2] hover:from-[#3651E2] hover:to-[#2541D2] text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50"
                disabled={createAdMutation.isPending}
              >
                {createAdMutation.isPending ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Creating...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    Create Ad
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

function EditAdDialog({ ad }: { ad: Ad }) {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState<AdFormData>({
    roomId: ad.room._id,
    discount: ad.discount,
    isActive: ad.isActive,
  })
  const queryClient = useQueryClient()

  // Fetch rooms for the dropdown
  const { data: roomsData } = useQuery({
    queryKey: ['admin', 'rooms'],
    queryFn: () => adminApi.getAllRooms({ page: 1, size: 100 }),
  })

  const rooms: Room[] = roomsData?.data?.rooms || []

  const updateAdMutation = useMutation({
    mutationFn: (data: Partial<Ad>) => adminApi.updateAd(ad._id, data),
    onSuccess: () => {
      toast.success('Ad updated successfully!')
      queryClient.invalidateQueries({ queryKey: ['admin', 'ads'] })
      setOpen(false)
    },
    onError: (error) => {
      toast.error(getErrorMessage(error))
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.roomId) {
      toast.error('Please select a room')
      return
    }
    if (formData.discount <= 0 || formData.discount > 100) {
      toast.error('Discount must be between 1 and 100')
      return
    }
    updateAdMutation.mutate(formData)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
          <Pencil className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-[#152C5B] font-semibold">Edit Ad</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#152C5B]">Select Room</label>
            <Select value={formData.roomId} onValueChange={(value) => setFormData(prev => ({ ...prev, roomId: value }))}>
              <SelectTrigger className="h-12 bg-[#F7F7F7] border-none rounded-lg">
                <SelectValue placeholder="Select a room" />
              </SelectTrigger>
              <SelectContent>
                {rooms.map((room) => (
                  <SelectItem key={room._id} value={room._id}>
                    Room {room.roomNumber} - ${room.price}/night
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#152C5B]">Discount (%)</label>
            <Input
              type="number"
              min="1"
              max="100"
              placeholder="Enter discount percentage"
              className="h-12 bg-[#F7F7F7] border-none rounded-lg"
              value={formData.discount || ''}
              onChange={(e) => setFormData(prev => ({ ...prev, discount: parseInt(e.target.value) || 0 }))}
              required
            />
          </div>
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-[#152C5B]">Active Status</label>
            <Switch
              checked={formData.isActive}
              onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isActive: checked }))}
            />
          </div>
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-[#4461F2] hover:bg-[#3651E2] text-white"
              disabled={updateAdMutation.isPending}
            >
              {updateAdMutation.isPending ? 'Updating...' : 'Update Ad'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

function DeleteAdDialog({ ad }: { ad: Ad }) {
  const [open, setOpen] = useState(false)
  const queryClient = useQueryClient()

  const deleteAdMutation = useMutation({
    mutationFn: () => adminApi.deleteAd(ad._id),
    onSuccess: () => {
      toast.success('Ad deleted successfully!')
      queryClient.invalidateQueries({ queryKey: ['admin', 'ads'] })
      setOpen(false)
    },
    onError: (error) => {
      toast.error(getErrorMessage(error))
    },
  })

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-red-600 hover:text-red-700">
          <Trash2 className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-[#152C5B] font-semibold">Delete Ad</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <p className="text-[#B0B0B0]">
            Are you sure you want to delete this ad for Room {ad.room.roomNumber}? This action cannot be undone.
          </p>
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              className="flex-1 bg-red-600 hover:bg-red-700 text-white"
              disabled={deleteAdMutation.isPending}
              onClick={() => deleteAdMutation.mutate()}
            >
              {deleteAdMutation.isPending ? 'Deleting...' : 'Delete'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default function AdsPage() {
  const { data: adsData, isLoading } = useQuery({
    queryKey: ['admin', 'ads'],
    queryFn: () => adminApi.getAllAds({ page: 1, size: 100 }),
  })

  const ads: Ad[] = adsData?.data?.ads || []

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

  const activeAds = ads.filter(ad => ad.isActive).length
  const inactiveAds = ads.length - activeAds

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#152C5B]">Ads Table Details</h1>
          <p className="text-[#B0B0B0] mt-1">You can check all details</p>
        </div>
        <AddAdDialog />
      </div>

      {/* Ads Table */}
      <div className="bg-white rounded-lg border border-gray-200">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-gray-200">
              <TableHead className="text-[#152C5B] font-semibold">ID</TableHead>
              <TableHead className="text-[#152C5B] font-semibold">Room</TableHead>
              <TableHead className="text-[#152C5B] font-semibold">Price</TableHead>
              <TableHead className="text-[#152C5B] font-semibold">Discount</TableHead>
              <TableHead className="text-[#152C5B] font-semibold">Status</TableHead>
              <TableHead className="text-[#152C5B] font-semibold">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ads.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-[#B0B0B0]">
                  No ads found. Create your first ad to get started.
                </TableCell>
              </TableRow>
            ) : (
              ads.map((ad, index) => (
                <TableRow key={ad._id} className="border-b border-gray-100 hover:bg-gray-50">
                  <TableCell className="font-medium text-[#152C5B]">
                    #{String(index + 1).padStart(3, '0')}
                  </TableCell>
                  <TableCell className="font-medium text-[#152C5B]">
                    Room {ad.room.roomNumber}
                  </TableCell>
                  <TableCell className="text-[#152C5B]">
                    ${ad.room.price}/night
                  </TableCell>
                  <TableCell>
                    <Badge className="bg-[#FFE8E8] text-[#FF385C] hover:bg-[#FFE8E8]">
                      {ad.discount}% OFF
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={ad.isActive
                        ? "bg-[#E8F5E9] text-[#1ABC9C] hover:bg-[#E8F5E9]"
                        : "bg-[#F5F5F5] text-[#B0B0B0] hover:bg-[#F5F5F5]"
                      }
                    >
                      {ad.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <EditAdDialog ad={ad} />
                      <DeleteAdDialog ad={ad} />
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="text-[#B0B0B0] text-sm">Total Ads</div>
          <div className="text-2xl font-bold text-[#152C5B]">{ads.length}</div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="text-[#B0B0B0] text-sm">Active Ads</div>
          <div className="text-2xl font-bold text-[#1ABC9C]">{activeAds}</div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="text-[#B0B0B0] text-sm">Inactive Ads</div>
          <div className="text-2xl font-bold text-[#B0B0B0]">{inactiveAds}</div>
        </div>
      </div>
    </div>
  )
}