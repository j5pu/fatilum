import { headers } from 'next/headers';

export const domain = "mnopi.com"

// Passed to client components, so everything here is serialized into the public HTML.
// Never add request headers: on Vercel they carry credentials (OIDC token, proxy signature).
export type HostProps = {
    domain: string;
    host: string;
    name: string;
    url: string;
};

export async function getHost(): Promise<HostProps> {
    const headersList = await headers();
    const headerHost = headersList.get('host');
    const hostname = headerHost === null ? domain : headerHost;
    const host = hostname.includes("localhost") ? domain : hostname;
    const nameVercel = host.substring(0, host.lastIndexOf("."))
    const split = nameVercel.includes("-") ? "-" : "."
    const name = nameVercel.includes("vercel") ? nameVercel.split(split)[0]: nameVercel

    return {
        domain: domain,
        host: hostname,
        name: name,
        url: "https://" + hostname,
    }
}
