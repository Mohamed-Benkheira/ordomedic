const Logo = () => {
    return (
        <div className="flex items-center gap-3">
            {/* Medical Logo - Heartbeat + Heart */}
            <div className="">
                <img
                    src="/images/brand-logos/logo.png"
                    alt=""
                    className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-primary shadow-lg"
                />
            </div>
            {/* Brand Name */}
            <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-foreground">Ordomedic</span>
                <span className="-mt-1 text-xs text-muted-foreground">ordonnonse medical</span>
            </div>
        </div>
    );
};

export default Logo;
