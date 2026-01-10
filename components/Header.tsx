import { UiButtonVariants  } from '@/components/ui/CustomButton'
import { cn } from '@/lib/utils'

import Image from 'next/image'
import Link from 'next/link'
const Header = () => {
  return (
    <div>
        <div className="w-full bg-white border-b border-gray-200">
            <div className="mx-auto max-w-7xl py-2 md:py-4 px-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link
                    href="/" className="inline-block">
                        <div className="relative w-34 sm:w-48 md:w-63.5 transition-all ">
                            <Image
                                src="/images/logo.svg"
                                alt="Storytime Logo"
                                width={254}
                                height={59}
                                className="h-auto w-full transition-all "
                                priority
                            />
                        </div>
                    </Link>
                    {/* Actions */}
                    <div className="flex items-center gap-3">
                        <Link  className={cn(UiButtonVariants({ variant: "outlinePrimary", className:'custom-class' }))} href={'/register'}>Register</Link>
                        <Link  className={cn(UiButtonVariants({  className:'custom-class' }))} href={'/about'}>Login</Link>
                    </div>
                </div>
            </div>
        </div>
    </div>

  )
}

export default Header