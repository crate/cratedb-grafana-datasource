(getting-started)=
# Getting started

**1. [Install the plugin](installation.md)** and restart Grafana.

**2. Add the data source** at *Connections → Data sources → Add data source →
CrateDB*.

| Option | Default | Notes |
|---|---|---|
| Host URL | — | CrateDB node or load balancer as `host:port`. Use the **PostgreSQL wire port, usually 5432**; the HTTP port 4200 speaks a different protocol |
| Default schema | `doc` | Applied as `search_path`. `doc` is where CrateDB puts tables created without a schema, but tables can live anywhere |
| Username | `crate` | |
| Password | empty | Optional — CrateDB's Docker default is trust authentication |
| TLS/SSL Mode | `disable` | `disable`, `require`, `verify-ca`, `verify-full` |
| TLS/SSL Method | certificate content | Paste PEM content (stored encrypted), or give paths to certificate files readable by the Grafana server |

Under *Additional settings*: connection limits, timeouts, autocomplete cache
TTL, secure SOCKS proxy, and a row limit. The row limit caps how much of a
result set reaches Grafana; it does not stop CrateDB from executing an
expensive scan or aggregation server-side.

A panel can run any SQL the connected user is allowed to, including writes and
DDL. Connect with a read-only user: `GRANT DQL ON SCHEMA doc TO grafana;`.

The data source can also be configured from a file; see
[Provisioning](provisioning.md).

**3. Build a query.** New panels open in the builder. Choosing a table is enough
to produce the recommended aggregation; the time column is inferred from the
table's metadata:

```sql
SELECT
  $__timeGroupAlias("ts", $__interval),
  count(*) AS "value"
FROM "doc"."demo_metrics"
WHERE $__timeFilter("ts")
GROUP BY 1
ORDER BY 1
```

Bucketing by `$__interval` server-side keeps the result set proportional to
panel width rather than to row count, which is what makes panels over large
tables viable. `$__timeFilter` is what lets CrateDB prune partitions. The
[macros](macros.md) page lists every macro.

The result format follows the builder flavor you pick. In the SQL editor it
defaults to **Auto**: a time series when the first column is aliased `time` (or
uses `$__timeGroupAlias`) and more columns follow, a table otherwise. Override
with *Time series*, *Table* or *Logs* at any time.

**4. Browse logs** in Explore with the builder's *Logs* flavor, which offers
time, message and severity column pickers, or in SQL by aliasing columns to
`time`, `body` and optionally `level`.

**5. Open the bundled dashboards.** *CrateDB Cluster Health* and *CrateDB
Getting Started* ship with the plugin and appear under the data source's
*Dashboards* tab.

To see all of it running against seeded demo data without installing anything
but Docker, follow
[Try it locally](https://github.com/crate/cratedb-grafana-datasource/blob/main/DEVELOPMENT.md#try-it-locally).
