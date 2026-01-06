'use client'

export default function SkeletonCard(){
	return (
		<div className="card overflow-hidden animate-pulse">
			<div className="bg-gray-200 h-40 sm:h-48 w-full"/>
			<div className="p-4 md:p-6 space-y-3">
				<div className="h-4 bg-gray-200 rounded w-2/3"/>
				<div className="h-3 bg-gray-200 rounded w-1/2"/>
				<div className="flex space-x-3">
					<div className="h-3 bg-gray-200 rounded w-16"/>
					<div className="h-3 bg-gray-200 rounded w-16"/>
					<div className="h-3 bg-gray-200 rounded w-16"/>
				</div>
				<div className="h-8 bg-gray-200 rounded w-28 ml-auto"/>
			</div>
		</div>
	)
}
