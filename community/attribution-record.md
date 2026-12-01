# Result attribution record

Required for new curated written, computational and formal results under the [authorship policy](reuse-and-credit.md#authorship-and-contribution-credit). Attach this record to the existing canonical claim or source-linked external result, not to a new person database or competing claim registry.

## Maintained result view

Display **By [original author byline]** immediately below the title, followed by the result-specific citation and source link. Preserve order and spelling, including any genuine group byline. Use agreed public names, handles or pseudonyms; do not infer private identities. Show formalization, computation, review and other scoped credits separately. A generalization has its own agreed authorship and cites its predecessors; formalizing an existing theorem does not replace its original authors.

## Separate formalization credit

A written or formal-first mathematical result can be connected to many formal artifacts, and one formal declaration can support several results. Preserve the mathematical authors and original source; separately record formalization authors (or the documented credit, with unknown individual attribution left explicit), declaration version, and the contributor who found or assessed the relationship. An existing formalization may be referenced without claiming to have written or reproduced it. Use the [formalization-link model](../library/formalization-links.md); do not copy the mathematical byline into the formalization credit field by default.

## Copyable record

Use these fields in the curated result page or linked record and retain them in research-state exports. This is an editorial field contract, not a machine-enforced schema. Placeholders are not valid curated records.

| Field | Required content |
| --- | --- |
| Result | Title and existing claim ID or source-linked reference |
| Original authors | Ordered published or agreed public byline |
| Authorship basis | Published source byline or public confirmation of new agreed byline |
| Citation | Authors, title, date if available, exact version and stable source or version DOI |
| Source | Repository, commit, file/declaration or publication version and section |
| Contribution credits | Public credit name, role, precise scope and source for each distinct contribution |
| AI assistance | Material assistance and actual human checks; unknown historical details stay unknown |
| Reuse | Original and adapted material terms and notices |
| Integration | Requested listing, review, integration or collaboration scope and relevant consent |
| Attribution review | Review link and date, separate from mathematical evidence and independent human review |

Optional: an ORCID or public profile supplied or confirmed by a contributor. Roles include discovery, proof development, formalization, computation, review, literature, synthesis and editing; roles alone do not determine authorship. Ask before adding optional personal reviewer credit.

## Illustrative display

> **Example lemma**  
> By Researcher A and Researcher B.  
> Original citation: Researcher A; Researcher B. *Example lemma*. Source version and section.  
> Formalization: Researcher C, exact declaration and pinned source.  
> Review: named only with consent and a scoped review record.  
> Integrated into Open Collatz as a source-linked result.

This is synthetic, not a real theorem or attribution. For legacy collective work such as [REL-21](../library/results/REL-21.md), retain the actual documented collective credit and exact source; do not infer individual authors from commit history.

## Curation checklist

- [ ] Original byline and order checked; no invented or placeholder author.
- [ ] Exact citation, immutable source/version, adaptations and earlier work credited.
- [ ] Submitter, authors, contributor roles, AI assistance and human review distinguished.
- [ ] Reuse terms, source notices, and requested integration/consent checked where applicable.
- [ ] Public result view displays the byline and citation; exports preserve scoped credits.
- [ ] Attribution disputes and corrections documented without silently changing source history or evidence status.

Unresolved new authorship blocks curated inclusion, not a public inquiry. Accurately citing already-public work does not require contacting the authors. No retroactive reattribution of existing results is implied.
