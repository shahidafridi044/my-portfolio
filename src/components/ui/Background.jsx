export function Background() {
    return (
        <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
            {/* Top Left Blob */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDuration: '8s' }} />

            {/* Bottom Right Blob */}
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDuration: '10s' }} />

            {/* Middle Right Blob */}
            <div className="absolute top-[40%] right-[-5%] w-[30%] h-[30%] bg-primary/5 rounded-full blur-3xl opacity-30" />

            {/* Bottom Left Blob */}
            <div className="absolute bottom-[20%] left-[-5%] w-[25%] h-[25%] bg-secondary/5 rounded-full blur-3xl opacity-30" />
        </div>
    )
}
