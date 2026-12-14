# Practice access

Practice and the PYQ library open directly for every visitor. The same flow handles lesson launches and saved sessions. The built-in question bank remains usable when the hosted archive is unavailable.

The public GET endpoint at `/api/practice-papers` serves the catalog, yearly question sets and individual source pages. Only store material meant to be shared publicly in the hosted paper tables. Database credentials stay on the server. The API does not receive or modify study profiles, personal progress, annotations or local imports.
