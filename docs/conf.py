from crate.theme.rtd.conf.cratedb_grafana_datasource import *  # noqa: F403

# Fallback guards, when parent theme does not introduce them.
if "html_theme_options" not in globals():
    html_theme_options = {}
if "intersphinx_mapping" not in globals():
    intersphinx_mapping = {}

# Re-configure sitemap generation URLs.
# This is a project without versioning.
sitemap_url_scheme = "{link}"

# Disable version chooser.
html_context.update(  # noqa: F405
    {
        "display_version": False,
        "current_version": None,
        "versions": [],
    }
)

# Developer documentation stays in the repository and out of the published tree.
exclude_patterns += [  # noqa: F405
    "architecture.md",
    "agents",
]

# Macro placeholders such as `$__timeFilter` are not valid SQL tokens.
suppress_warnings = ["misc.highlighting_failure"]

linkcheck_anchors = True
