let browser = "Edge";
switch (browser) {
    case "Chrome":
    case "Edge":
    case "Brave":
    case "Opera":
        console.log("Chrmium Project!")
        break;
    case "Firefox":
        console.log("Mozilla Project!")
        break;
    case "Safari":
        console.log("Apple browser - uses JavaScriptCore Engine")
        break;
    default:
        console.log("Unknown browser - Manual testing needed")
        break;
}