import Image from 'next/image';

export const Footer = () => {
    return (
        <div className="relative w-full shadow-2xl h-10 xs:h-12 flex justify-center items-center">
            <a className="flex items-center gap-0.5 px-3 py-1 rounded-md hover:gap-3 group transition-all duration-300" href="https://github.com/YgorBatista">
                <span>feito por</span>
                <Image
                    src="/github-icon.png"
                    alt="GitHub Icon"
                    width={32}
                    height={32}
                    className="w-3 h-3 opacity-0 scale-75 group-hover:opacity-80 group-hover:scale-[200%] transition-all duration-300 dark:brightness-0 dark:invert"
                />
                <span className="font-bold transition-all duration-300 -ml-3 group-hover:-ml-0  ">Ygor</span>
            </a>
        </div>
    );
};
