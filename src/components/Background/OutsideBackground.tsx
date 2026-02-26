function OutsideBackground() {
    return (
        <>
            <div className="h-full">
                <img
                    alt="outside_logo"
                    className="w-full h-full object-cover rounded-2xl"
                    src="/static/images/backgrounds/outside_background.png"
                />
            </div>
            <div className="absolute" style={{ left: 60, bottom: 80 }}>
                <img
                    alt="dark_logo"
                    className="object-contain mb-4"
                    height={80}
                    src="/static/images/logos/outside_logo_dark.png"
                />
                <div className="text-[50px] text-white" style={{lineHeight: "66px", fontWeight: 700}}>
                    The Ultimate Growth<br/> Platform Powered by AI
                </div>
            </div>
        </>
    )
}

export default OutsideBackground;