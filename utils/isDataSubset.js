import { isSubsetOf } from "is-subset-of";

export default function isDataSubset(subset, superSet) {
  return isSubsetOf(subset, superSet);
}
