// Validation of a sealed list of program names (schema vedette.names.sealed.v1): the names a box cannot place, encrypted on
// the box for the feed run's public key (core/communityfeed/sealednames.go in the Vedette repository). The relay cannot
// read it and does not try: it checks the shape and the size only, and stores nothing that names the sender.

export const NAMES_SCHEMA = "vedette.names.sealed.v1";

// The sizes a list is padded to before it is sealed, and what sealing adds (an ephemeral public key and the box overhead).
export const SEALED_SIZES = [8 << 10, 32 << 10, 128 << 10].map((n) => n + 48);

const base64RE = /^[A-Za-z0-9+/]+={0,2}$/;

export function validateSealedNames(body) {
  if (body === null || typeof body !== "object" || Array.isArray(body)) return { error: "the body must be an object" };
  const keys = Object.keys(body);
  if (keys.length !== 2 || !keys.includes("schema") || !keys.includes("data")) return { error: "the body must hold schema and data" };
  if (body.schema !== NAMES_SCHEMA) return { error: "unknown schema" };
  const data = body.data;
  if (typeof data !== "string" || data.length % 4 !== 0 || !base64RE.test(data)) return { error: "data must be base64" };
  const size = (data.length / 4) * 3 - (data.endsWith("==") ? 2 : data.endsWith("=") ? 1 : 0);
  if (!SEALED_SIZES.includes(size)) return { error: "data has no size a sealed list has" };
  return { accepted: [data], rejected: [], file: { schema: NAMES_SCHEMA, data } };
}
