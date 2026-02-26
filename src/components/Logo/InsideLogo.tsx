function InsideLogo({ size = "large" }) {
    return (
        <img
            alt="inside_logo"
            className={ "object-contain " + (size == "large" ? "h-[76px]" : "h-[60px]")}
            src="/static/images/logos/inside_logo.png"
        />
    )
}

export default InsideLogo;