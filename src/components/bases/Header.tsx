import { ToggleTheme } from '../ui/toggleTheme';

export const Header = () => {
    return (
        <header className="h-10 flex items-center justify-between px-4 mt-4 w-full">
            <h1 className="font-bold text-lg">Conversor de Moedas</h1>
            <ToggleTheme />
        </header>
    );
};
