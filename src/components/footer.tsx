import { Separator } from "@/components/ui/separator";

export const Footer = () => {
    return (
        <footer className="mt-5 mx-3">
            <Separator />
            <div className="my-5 text-center text-sm opacity-50 flex w-full justify-between">
                <div>Repuestos Jeep</div>
                <div>Reactive System 1.2.0</div>
            </div>

        </footer>
    );
};
