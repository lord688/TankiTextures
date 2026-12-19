import argparse
import json
import os
from PIL import Image


def load_metadata(json_path: str):
    with open(json_path, "r", encoding="utf-8") as f:
        data = json.load(f)

    frame_w = int(data["frameWidth"])
    frame_h = int(data["frameHeight"])
    num_frames = int(data["numFrames"])
    fps = float(data["fps"])
    duration_ms = int(round(1000.0 / fps))

    return frame_w, frame_h, num_frames, fps, duration_ms


def slice_spritesheet(image_path: str, frame_w: int, frame_h: int, num_frames: int):
    sheet = Image.open(image_path).convert("RGBA")
    cols = sheet.width // frame_w
    rows = sheet.height // frame_h
    count = min(num_frames, cols * rows)

    frames = []
    for i in range(count):
        col = i % cols
        row = i // cols
        box = (
            col * frame_w,
            row * frame_h,
            (col + 1) * frame_w,
            (row + 1) * frame_h,
        )
        frames.append(sheet.crop(box))

    return frames


def main():
    parser = argparse.ArgumentParser(
        description="Convert Tanki Online WebP animated paint spritesheets for Blender."
    )
    parser.add_argument("image", help="Path to the spritesheet (.webp or .png)")
    parser.add_argument("json", help="Path to the metadata .json file")
    parser.add_argument(
        "-f",
        "--format",
        choices=["sequence", "gif", "apng"],
        default="sequence",
        help="Output format: 'sequence' (best for Blender), 'gif', or 'apng'",
    )
    parser.add_argument("-o", "--output", help="Output file or folder path")
    args = parser.parse_args()

    frame_w, frame_h, num_frames, fps, duration_ms = load_metadata(args.json)
    frames = slice_spritesheet(args.image, frame_w, frame_h, num_frames)
    base_name = os.path.splitext(os.path.basename(args.image))[0]

    print(
        f"Extracted {len(frames)} frames ({frame_w}x{frame_h}) @ {fps} FPS ({duration_ms}ms/frame)"
    )

    if args.format == "sequence":
        out_dir = args.output or f"{base_name}_frames"
        os.makedirs(out_dir, exist_ok=True)
        for idx, frame in enumerate(frames, start=1):
            frame.save(os.path.join(out_dir, f"frame_{idx:04d}.png"))
        print(f"Saved PNG sequence to: {out_dir}/")

    elif args.format == "gif":
        out_path = args.output or f"{base_name}.gif"
        frames[0].save(
            out_path,
            save_all=True,
            append_images=frames[1:],
            duration=duration_ms,
            loop=0,
            disposal=2,
        )
        print(f"Saved GIF to: {out_path}")

    elif args.format == "apng":
        out_path = args.output or f"{base_name}.png"
        frames[0].save(
            out_path,
            format="PNG",
            save_all=True,
            append_images=frames[1:],
            duration=duration_ms,
            loop=0,
        )
        print(f"Saved APNG to: {out_path}")


if __name__ == "__main__":
    main()