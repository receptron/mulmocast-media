// Validates the files in vrm/. Node built-ins only.
// Usage: node .github/scripts/validate-vrm.mjs [dir]
import { readFileSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2] ?? "vrm";
const motions = ["Salsa", "Walk", "Run", "Jump", "Leap", "Talk", "Explain", "Charleston"];
const files = [
  ["Ani.vrm", "VRMC_vrm"],
  ...motions.map((name) => [`${name}.vrma`, "VRMC_vrm_animation"]),
];

const check = (condition, message) => {
  if (!condition) throw new Error(message);
};

const validateGlb = (data, extension) => {
  check(!data.subarray(0, 64).toString("utf8").startsWith("version https://git-lfs"), "is a Git LFS pointer");
  check(data.length >= 20, "too short to be a GLB");
  check(data.toString("ascii", 0, 4) === "glTF", "bad magic");
  check(data.readUInt32LE(4) === 2, "unsupported GLB version");
  check(data.readUInt32LE(8) === data.length, "header byteLength does not match file size");

  let json;
  let offset = 12;
  while (offset < data.length) {
    check(offset + 8 <= data.length, "truncated chunk header");
    const length = data.readUInt32LE(offset);
    const type = data.readUInt32LE(offset + 4);
    check(offset + 8 + length <= data.length, "chunk exceeds file size");
    if (offset === 12) {
      check(type === 0x4e4f534a, "first chunk is not JSON");
      json = JSON.parse(data.toString("utf8", offset + 8, offset + 8 + length));
    }
    offset += 8 + length;
  }
  check(json, "missing JSON chunk");
  check(json.extensions?.[extension], `missing extension ${extension}`);
};

let failed = false;
const run = (name, validate) => {
  try {
    validate(readFileSync(join(dir, name)));
    console.log(`ok   ${name}`);
  } catch (error) {
    failed = true;
    console.error(`FAIL ${name}: ${error.message}`);
  }
};

for (const [name, extension] of files) run(name, (data) => validateGlb(data, extension));
run("credits.txt", (data) => check(data.toString("utf8").trim(), "is empty"));

process.exit(failed ? 1 : 0);
