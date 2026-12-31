# Security policy

## Supported versions

The latest release receives security fixes.

## Reporting a vulnerability

Please report suspected vulnerabilities privately through [GitHub Security Advisories](https://github.com/singhsamjot/fairweir/security/advisories/new), not in a public issue. Include the version, a configuration without real keys, and what you observed.

## What fairweir does

- **The provider key stays in the gateway.** Tenants use their own keys, which are never sent upstream.
- **Tenant keys** must have at least 16 characters. They are compared as SHA-256 digests in constant time and never logged. `check` and the startup summary leave out all keys.
- **Only known paths are forwarded:** chat completions, responses, completions, embeddings and the model list. Account and file endpoints are out of reach for tenants.
- **Only listed headers are forwarded.** Organization headers and cookies from the provider are withheld from tenants.
- **Prompts and responses are not stored or logged.**
- **Sizes are bounded:** request bodies, queue lengths and waiting times all have limits.

## What you need to do

- **Add TLS.** fairweir speaks plain HTTP. Keep it on a private network or behind a proxy that terminates TLS.
- **Protect the admin port.** `/metrics` and `/status` have no authentication and show tenant names and usage. They listen on loopback by default. The Docker image opens the port inside the container, so publish it with care.
- **Protect the share board.** Copies that join a board can spend the shared quota. The board listens on loopback unless you change it. Set `share.key` whenever it is reachable from another machine.
- **Keep keys in the environment.** Use `${NAME}` in the configuration rather than the key itself.
- **Limit who can connect.** There is no protection against a flood of connections or of wrong keys.

The browser lab runs entirely in the page. It loads nothing from other sites and sends nothing anywhere.
