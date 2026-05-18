// Minimal ASN.1/DER parser for X.509 certificates and CSRs

export interface ASN1Node {
  tag: number;
  tagClass: number;
  constructed: boolean;
  length: number;
  value: Uint8Array;
  children?: ASN1Node[];
  offset: number;
}

export function parseASN1(data: Uint8Array, offset = 0): ASN1Node[] {
  const nodes: ASN1Node[] = [];
  let pos = offset;

  while (pos < data.length) {
    const startOffset = pos;
    const tag = data[pos++];
    const tagClass = (tag >> 6) & 0x03;
    const constructed = !!(tag & 0x20);
    const tagNumber = tag & 0x1f;

    if (pos >= data.length) break;

    let length = data[pos++];
    if (length & 0x80) {
      const numBytes = length & 0x7f;
      if (numBytes === 0) break; // indefinite length, not supported
      length = 0;
      for (let i = 0; i < numBytes; i++) {
        length = (length << 8) | data[pos++];
      }
    }

    if (pos + length > data.length) break;

    const value = data.slice(pos, pos + length);
    const node: ASN1Node = {
      tag: tagNumber,
      tagClass,
      constructed,
      length,
      value,
      offset: startOffset,
    };

    if (constructed) {
      node.children = parseASN1(value);
    }

    nodes.push(node);
    pos += length;
  }

  return nodes;
}

// Well-known OIDs
const OID_MAP: Record<string, string> = {
  "2.5.4.3": "CN",
  "2.5.4.4": "SN",
  "2.5.4.5": "serialNumber",
  "2.5.4.6": "C",
  "2.5.4.7": "L",
  "2.5.4.8": "ST",
  "2.5.4.9": "street",
  "2.5.4.10": "O",
  "2.5.4.11": "OU",
  "2.5.4.12": "title",
  "2.5.4.42": "GN",
  "2.5.4.97": "organizationIdentifier",
  "1.2.840.113549.1.1.1": "rsaEncryption",
  "1.2.840.113549.1.1.5": "sha1WithRSAEncryption",
  "1.2.840.113549.1.1.11": "sha256WithRSAEncryption",
  "1.2.840.113549.1.1.12": "sha384WithRSAEncryption",
  "1.2.840.113549.1.1.13": "sha512WithRSAEncryption",
  "1.2.840.10045.2.1": "ecPublicKey",
  "1.2.840.10045.3.1.7": "prime256v1",
  "1.3.132.0.34": "secp384r1",
  "1.3.132.0.35": "secp521r1",
  "1.2.840.10045.4.3.2": "ecdsa-with-SHA256",
  "1.2.840.10045.4.3.3": "ecdsa-with-SHA384",
  "1.2.840.10045.4.3.4": "ecdsa-with-SHA512",
  "1.3.6.1.5.5.7.3.1": "serverAuth",
  "1.3.6.1.5.5.7.3.2": "clientAuth",
  "1.3.6.1.5.5.7.3.3": "codeSigning",
  "1.3.6.1.5.5.7.3.4": "emailProtection",
  "2.5.29.14": "subjectKeyIdentifier",
  "2.5.29.15": "keyUsage",
  "2.5.29.17": "subjectAltName",
  "2.5.29.19": "basicConstraints",
  "2.5.29.31": "cRLDistributionPoints",
  "2.5.29.32": "certificatePolicies",
  "2.5.29.35": "authorityKeyIdentifier",
  "2.5.29.37": "extKeyUsage",
  "1.3.6.1.4.1.11129.2.4.2": "SCT",
  "1.2.840.113549.1.9.14": "extensionRequest",
  "1.2.840.113549.1.9.1": "emailAddress",
};

export function decodeOID(bytes: Uint8Array): string {
  const components: number[] = [];
  components.push(Math.floor(bytes[0] / 40));
  components.push(bytes[0] % 40);

  let value = 0;
  for (let i = 1; i < bytes.length; i++) {
    value = (value << 7) | (bytes[i] & 0x7f);
    if (!(bytes[i] & 0x80)) {
      components.push(value);
      value = 0;
    }
  }

  return components.join(".");
}

export function oidToName(oid: string): string {
  return OID_MAP[oid] || oid;
}

export function decodeUTF8String(bytes: Uint8Array): string {
  return new TextDecoder().decode(bytes);
}

export function decodeBitString(bytes: Uint8Array): Uint8Array {
  // First byte is the number of unused bits
  return bytes.slice(1);
}

export function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join(":");
}

export function getKeyBitLength(node: ASN1Node): number | null {
  // For RSA: the modulus is in the subjectPublicKey BIT STRING
  if (!node.children || node.children.length < 2) return null;
  const bitString = node.children[1];
  if (bitString.tag !== 3) return null;
  const keyData = decodeBitString(bitString.value);
  const keyNodes = parseASN1(keyData);
  if (keyNodes.length > 0 && keyNodes[0].children && keyNodes[0].children.length > 0) {
    // RSA: first INTEGER is the modulus
    const modulus = keyNodes[0].children[0];
    if (modulus.tag === 2) {
      // INTEGER
      let len = modulus.value.length;
      if (modulus.value[0] === 0) len--; // remove leading zero
      return len * 8;
    }
  }
  // EC: bit length from the curve
  return (keyData.length - 1) * 4; // approximate
}

export interface SubjectField {
  oid: string;
  name: string;
  value: string;
}

export function parseSubject(node: ASN1Node): SubjectField[] {
  const fields: SubjectField[] = [];
  if (!node.children) return fields;

  for (const rdnSet of node.children) {
    if (!rdnSet.children) continue;
    for (const attrTypeAndValue of rdnSet.children) {
      if (!attrTypeAndValue.children || attrTypeAndValue.children.length < 2) continue;
      const oidNode = attrTypeAndValue.children[0];
      const valueNode = attrTypeAndValue.children[1];
      const oid = decodeOID(oidNode.value);
      fields.push({
        oid,
        name: oidToName(oid),
        value: decodeUTF8String(valueNode.value),
      });
    }
  }
  return fields;
}

export function parseAlgorithm(node: ASN1Node): string {
  if (!node.children || node.children.length === 0) return "Unknown";
  const oid = decodeOID(node.children[0].value);
  let name = oidToName(oid);
  if (node.children.length > 1 && node.children[1].tag === 6) {
    const curveOid = decodeOID(node.children[1].value);
    name += ` (${oidToName(curveOid)})`;
  }
  return name;
}

export function parseSANs(extValue: Uint8Array): string[] {
  const sans: string[] = [];
  const nodes = parseASN1(extValue);
  if (nodes.length === 0) return sans;

  const seq = nodes[0].children || nodes;
  for (const child of seq) {
    // context-specific tags for GeneralName
    if (child.tagClass === 2) {
      if (child.tag === 2) {
        // dNSName
        sans.push(`DNS:${decodeUTF8String(child.value)}`);
      } else if (child.tag === 7) {
        // iPAddress
        if (child.value.length === 4) {
          sans.push(`IP:${child.value.join(".")}`);
        } else if (child.value.length === 16) {
          const parts: string[] = [];
          for (let i = 0; i < 16; i += 2) {
            parts.push(((child.value[i] << 8) | child.value[i + 1]).toString(16));
          }
          sans.push(`IP:${parts.join(":")}`);
        }
      } else if (child.tag === 1) {
        // rfc822Name (email)
        sans.push(`Email:${decodeUTF8String(child.value)}`);
      } else if (child.tag === 6) {
        // URI
        sans.push(`URI:${decodeUTF8String(child.value)}`);
      }
    }
  }
  return sans;
}

const KEY_USAGE_BITS = [
  "digitalSignature",
  "nonRepudiation",
  "keyEncipherment",
  "dataEncipherment",
  "keyAgreement",
  "keyCertSign",
  "cRLSign",
  "encipherOnly",
  "decipherOnly",
];

export function parseKeyUsage(extValue: Uint8Array): string[] {
  const nodes = parseASN1(extValue);
  if (nodes.length === 0 || nodes[0].tag !== 3) return [];
  const bits = decodeBitString(nodes[0].value);
  const usages: string[] = [];
  for (let i = 0; i < KEY_USAGE_BITS.length; i++) {
    const byteIndex = Math.floor(i / 8);
    const bitIndex = 7 - (i % 8);
    if (byteIndex < bits.length && bits[byteIndex] & (1 << bitIndex)) {
      usages.push(KEY_USAGE_BITS[i]);
    }
  }
  return usages;
}

export function parseExtKeyUsage(extValue: Uint8Array): string[] {
  const nodes = parseASN1(extValue);
  if (nodes.length === 0 || !nodes[0].children) return [];
  return nodes[0].children.map((child) => oidToName(decodeOID(child.value)));
}

export function pemToBytes(pem: string): Uint8Array | null {
  const lines = pem.trim().split("\n");
  const base64 = lines
    .filter((l) => !l.startsWith("-----"))
    .join("");
  try {
    const binary = atob(base64);
    return Uint8Array.from(binary, (c) => c.charCodeAt(0));
  } catch {
    return null;
  }
}
