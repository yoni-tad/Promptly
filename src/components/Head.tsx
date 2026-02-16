import { HelpCircle, Settings, Zap } from 'lucide-react'

export default function Head() {
    return (
        <div className='flex justify-between items-center p-4 gap-4 border-b border-gray-200'>
            <div className="flex gap-2 items-center">
                <div className="w-7 h-7 flex justify-center items-center text-white rounded bg-orange-500">
                    <Zap className='w-3.5 h-3.5' />
                </div>
                <p className="text-base font-semibold">Promptly</p>
            </div>
            <Settings className='text-gray-400' size={20} />
        </div>
    )
}