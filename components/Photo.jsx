import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

const EXTS = ["jpg", "jpeg", "png", "webp"];

export function hasPhoto(name) {
  return EXTS.some((e) => fs.existsSync(path.join(process.cwd(), "public/images", `${name}.${e}`)));
}

// Renders /public/images/<name>.(jpg|png|webp) if present, otherwise a labelled placeholder.
export default function Photo({ name, alt, label, ratio = "4 / 3", priority = false, sizes = "(min-width:768px) 40vw, 100vw" }) {
  const file = EXTS.map((e) => `${name}.${e}`).find((f) => fs.existsSync(path.join(process.cwd(), "public/images", f)));
  return (
    <div className="photo" style={{ aspectRatio: ratio }}>
      {file ? (
        <Image src={`/images/${file}`} alt={alt} fill sizes={sizes} priority={priority} style={{ objectFit: "cover" }} />
      ) : (
        <div className="photo-empty"><b>Add photo</b><span>public/images/{name}.jpg</span><small>{label || alt}</small></div>
      )}
    </div>
  );
}
