/**
 * AsyncIterator utilities
 *
 * This module exports the AsyncIterator classes used by LDkit for handling
 * streaming RDF data and SPARQL results.
 * 
 * @module
 */
export {
  ArrayIterator,
  type AsyncIterator,
  MappingIterator,
  TreeIterator,
} from "./library/asynciterator.ts";