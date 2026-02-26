function Logo({ size = "large" }) {
    return (
        <img
            alt="outside_logo"
            className={ "object-contain " + (size == "large" ? "h-[76px]" : "h-[60px]")}
            src="/static/images/logos/outside_logo.png"
        />
    )
}

export default Logo;