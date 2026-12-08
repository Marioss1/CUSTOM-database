export default function isJsonValid(str) {
  try {
    const obj = JSON.parse(str);
    if (Object.keys(obj)?.length === 0) return false;
    return true;
  } catch (error) {
    return false;
  }
}
