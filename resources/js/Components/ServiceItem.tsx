import { Service } from '@/types';
import { FaCode, FaMobileAlt, FaServer } from 'react-icons/fa';

interface ServiceItemProps {
    service: Service;
    isLast: boolean;
}

const serviceIcons: Record<Service['icon'], JSX.Element> = {
    browser: <FaCode className="h-5 w-5 text-[#F5F7FA]" aria-hidden="true" />,
    mobile: <FaMobileAlt className="h-5 w-5 text-[#F5F7FA]" aria-hidden="true" />,
    cloud: <FaServer className="h-5 w-5 text-[#F5F7FA]" aria-hidden="true" />,
};

export default function ServiceItem({ service, isLast }: ServiceItemProps) {
    return (
        <div className="grid grid-cols-[22px_40px_1fr] gap-4">
            <div className="relative flex justify-center pt-1" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#2D63D6]" />
                {!isLast && (
                    <span className="absolute top-4 h-[80px] w-px bg-[#2D63D6]/80" />
                )}
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-white/5">
                {serviceIcons[service.icon]}
            </div>
            <p className="pt-2 text-lg font-semibold text-[#DDE5EE]">{service.title}</p>
        </div>
    );
}
