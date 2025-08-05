import React from 'react'
import { Skeleton } from './ui/skeleton'

const SkeletonGrid = () => {
  return (
    <div className="columns-2 sm:columns-3 md:columns-4 gap-4 space-y-4">
      <Skeleton className="h-[400px] w-[350px] rounded-xl" />
    </div>
  )
}

export default SkeletonGrid