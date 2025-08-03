import { Logo } from "@/components/logo";
import { ThemeToggle } from "./theme-toggle";
import { CartSidebar } from "@/components/cart/sidebar";
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { MessageSquareMore } from 'lucide-react';
import { useProductContext } from "@/context/ProductContext";


export const Header = () => {

    const { config } = useProductContext();
    return (
        <header className="flex justify-between items-center my-5 mx-3">
            <div className="flex items-center gap-3">
                <Logo />
            </div>
            <div className="flex items-center gap-3">

                <Button asChild className="bg-[#03E14B] hover:bg-[#23bd54]">
                    <Link target="_blank" href={`https://api.whatsapp.com/send?phone=${config?.phone}&text=Hola%2C%20quiero%20informaci%C3%B3n%20de%20un%20repuesto%20%20`}>
                        <MessageSquareMore />
                        <span className="hidden md:block">WhatsApp</span>
                    </Link>
                </Button>

                <CartSidebar />
                <ThemeToggle />
            </div>
        </header>
    );
};
