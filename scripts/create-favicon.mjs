import sharp from 'sharp';
import fs from 'node:fs';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" fill="#0A0906"/>
  <rect x="6" y="6" width="20" height="20" fill="#D4600A"/>
  <rect x="11" y="11" width="10" height="10" fill="#0A0906"/>
  <rect x="13" y="13" width="6" height="6" fill="#F0EDE6"/>
</svg>`;

fs.writeFileSync('public/favicon.svg', svg);

const pngBuffer = await sharp(Buffer.from(svg)).resize(32, 32).png().toBuffer();

// Standard Windows ICO container wrapping PNG
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // icon type
header.writeUInt16LE(1, 4); // 1 image

const dirEntry = Buffer.alloc(16);
dirEntry.writeUInt8(32, 0); // width
dirEntry.writeUInt8(32, 1); // height
dirEntry.writeUInt8(0, 2);  // color palette
dirEntry.writeUInt8(0, 3);  // reserved
dirEntry.writeUInt16LE(1, 4); // planes
dirEntry.writeUInt16LE(32, 6); // bpp
dirEntry.writeUInt32LE(pngBuffer.length, 8); // size
dirEntry.writeUInt32LE(22, 12); // offset (6 + 16)

const ico = Buffer.concat([header, dirEntry, pngBuffer]);
fs.writeFileSync('public/favicon.ico', ico);
console.log('Favicon generated, size:', ico.length);
