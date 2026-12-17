(installation)=
# Installation

(requirements)=
## Requirements

- **Grafana 12.3 or later.** The frontend uses the host's React through the
  shared `react/jsx-runtime` external (React 18 on Grafana 12.x, 19 on 13.x)
  rather than bundling its own; 12.3 is the first version to provide it.
- **CrateDB 4.7 or later**, with 6.3 and later covered by CI. `$__timeGroup`
  expands to `DATE_BIN`, which CrateDB added in 4.7; on an older cluster, bucket
  by hand with `FLOOR(EXTRACT(EPOCH FROM ts)/N)*N`, which yields epoch seconds
  rather than a timestamp. Nothing else in the plugin sets a floor:
  introspection reads `information_schema` directly. (Grafana's built-in
  PostgreSQL data source needs `parse_ident()` and therefore CrateDB 6.3 or
  later; this plugin does not.)

## Install on self-hosted Grafana

The plugin is not yet listed in the Grafana plugin catalog, so it installs from
a release archive and Grafana has to be told to load it unsigned. That works on
**self-hosted Grafana (OSS or Enterprise)**; **Grafana Cloud does not run
unsigned plugins**, and offers no override.

1. Download the archive from
   [Releases](https://github.com/crate/cratedb-grafana-datasource/releases)
   and extract it into Grafana's plugin directory (default
   `/var/lib/grafana/plugins`).

2. Allow the plugin id, in `grafana.ini`:

   ```ini
   [plugins]
   allow_loading_unsigned_plugins = cratedb-cratedb-datasource
   ```

   or, for the Docker image:

   ```
   GF_PLUGINS_ALLOW_LOADING_UNSIGNED_PLUGINS=cratedb-cratedb-datasource
   ```

3. Restart Grafana.

The plugin page carries an *unsigned* badge, and updates do not arrive through
the Grafana UI. Watch the repository's releases. Grafana's
[plugin signatures](https://grafana.com/docs/grafana/latest/administration/plugin-management/plugin-sign/)
documentation covers the mechanics.

## Why unsigned, and what about Grafana Cloud?

Grafana's [plugin policy](https://grafana.com/legal/plugins/) places a plugin
offered by a for-profit business at the *Commercial* signature level, which
requires a paid Commercial Plugin Subscription with Grafana Labs. That isn't in
place yet. Until it is, there are no signed builds, and so no Grafana Cloud
support either.

[Private signing](https://grafana.com/developers/plugin-tools/publish-a-plugin/sign-a-plugin)
is tied to a single instance's `root_url` and accepts no wildcards, so no build
can be pre-signed for everyone. Where a security policy demands a signature,
sign the plugin against your own instance with a free Grafana Cloud token.

If Grafana Cloud support matters to you, say so in an
[issue](https://github.com/crate/cratedb-grafana-datasource/issues). Demand is
what would justify a signed, catalog-listed release.
