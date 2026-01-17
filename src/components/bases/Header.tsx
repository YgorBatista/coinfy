import { ToggleTheme } from '../ui/toggleTheme';

export const Header = () => {
    return (
        <header className="h-16 w-full flex items-center justify-between px-4 border-b shadow-sm border-gray-300 dark:border-gray-700">
            <h1 className="font-black text-xl transition-all duration-500 hover:tracking-widest">Coinfy</h1>
            <ToggleTheme />
        </header>
    );
};
