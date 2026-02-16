import { Copy } from 'lucide-react'
import React from 'react'
import { FaSquareXTwitter } from 'react-icons/fa6'

export default function ContentCard() {
    return (
        <div className='space-y-4 border border-gray-200 rounded-2xl p-4'>
            <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                    <FaSquareXTwitter className='w-6 h-6' />
                    <p className='text-xs font-semibold text-slate-500'>X</p>
                </div>
                <p className='text-gray-600 font-bold'>2h ago</p>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed line-clamp-3">
                Write a comprehensive technical blog post about the benefits of using Serverless Architecture for real-time data processing...
            </p>
            <div className="flex items-center justify-end -mt-4">
                <button className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-primary hover:bg-primary/90 rounded-lg transition-colors">
                    <Copy className='w-3.5 h-3.5' />
                    Copy
                </button>
            </div>
        </div>
    )
}
