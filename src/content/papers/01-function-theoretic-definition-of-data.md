---
title: "The Nature of Data"
abstract: "This paper studies data, representation, and interpretation across three registers: the history and meaning of the word datum, a formal definition of data as a function from an index set to a value set, and the data–information–knowledge hierarchy. It derives consequences for schema drift, type confusion, equality, and serialization, and distinguishes data from its contingent representation."
keywords: ['data', 'representation', 'interpretation', 'formal definition', 'data-information-knowledge hierarchy', 'type safety', 'schema drift', 'serialization']
style: "academic"
status: "published"
repository: "https://github.com/papyrxis/papers/tree/main/papers/01-the-nature-of-data"
date: "2026"
---

# The Nature of Data

The paper asks what structural properties make data addressable, comparable, and processable by a machine. It treats the word *data* not merely as an informal synonym for “raw facts,” but as a concept whose structure matters to software and systems engineering.

The work proceeds through three connected questions:

1. **What do we mean by data?** It traces the term *datum* from its Latin root through contemporary technical usage.
2. **How can data be defined formally?** It models data as a function from an index set to a value set, with explicit totality, functionality, and codomain-consistency conditions. Sequences, tuples, and multisets can then be understood as special cases.
3. **How does data become meaningful?** It examines the data–information–knowledge hierarchy and the interpretive work required to move from machine-level data to outcomes meaningful to people.

The formal account is connected to practical failure modes: schema drift, type confusion, unsound equality checks, and serialization ambiguity. The paper closes by distinguishing data from its representation: a representation is a contingent choice and is not identical to the data itself.

## Contents

- Introduction
- What is data?
- A formal definition
- Data, information, and knowledge

## Source

The LaTeX source, references, and paper structure are maintained in Papyrxis.

- [Read the paper source](https://github.com/papyrxis/papers/tree/main/papers/01-the-nature-of-data)
- [Browse the full papers workspace](https://github.com/papyrxis/papers)
