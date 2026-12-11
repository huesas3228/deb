function FindProxyForURL(url, host) {
    if (host === "example.com") {
        return "PROXY 127.0.0.1:9; DIRECT";
    }
    return "DIRECT";
}
