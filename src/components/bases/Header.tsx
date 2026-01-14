import { ToggleTheme } from '../ui/toggleTheme';

export const Header = () => {
    return (
        <header className="h-16 flex items-center justify-between px-4  w-full">
            <h1 className="font-black text-xl transition-all duration-500 hover:tracking-widest">Coinfy</h1>
            <ToggleTheme />
        </header>
    );
};
