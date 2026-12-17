(index)=
# CrateDB data source for Grafana

The CrateDB data source for Grafana queries and visualizes
[CrateDB](https://cratedb.com) over the PostgreSQL wire protocol: time-series
panels, cluster monitoring from the `sys` schema, logs in Explore, alerting,
annotations, and dashboard variables.

Pick a table and the visual query builder completes the time-series query
CrateDB wants, `DATE_BIN` bucketing and partition-pruning time filter included.

```{note}
Version 0.1.0 is the plugin's first public version. It is exercised by an
automated test suite against several CrateDB and Grafana versions, but it has
not yet seen wide production use. Bug reports and feedback are especially
welcome.
```

```{toctree}
:maxdepth: 2

installation
getting-started
macros
variables
annotations
provisioning
why-not-postgresql
```
