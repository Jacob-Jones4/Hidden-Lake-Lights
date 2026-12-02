export async function onRequestGet(context) {
    const { env } = context;

    const requiredSecrets = [
        "RF_ACCESS_TOKEN",
        "RF_SECRET_KEY",
        "JUKEBOX_PASSWORD",
        "SESSION_SECRET",
        "PRIVATE_PAGE_ID"
    ];

    const configured = requiredSecrets.every(
        name => Boolean(env[name])
    );

    return new Response(
        JSON.stringify({
            backend: "online",
            configured: configured
        }),
        {
            status: 200,
            headers: {
                "Content-Type": "application/json",
                "Cache-Control": "no-store",
                "X-Robots-Tag": "noindex, nofollow"
            }
        }
    );
}
