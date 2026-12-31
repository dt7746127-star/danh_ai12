#!/usr/bin/env python3
"""Vẽ ảnh anime miễn phí bằng FLUX.2 klein 4B (Apache 2.0), chạy trên CPU.
  HF_HUB_DISABLE_XET=1 python cong-cu/anh.py viec.json [tên ảnh...]
viec.json: {phong_cach, nhan_vat: {ma: mô tả}, anh: [{ten, loi, rong, cao, hat, mau: [ảnh mẫu]}]}
Trong loi, {ma} được thay bằng mô tả nhân vật. Đường dẫn tính từ thư mục chứa viec.json. Ảnh đã có thì bỏ qua, trừ khi nêu tên."""
import gc, json, sys, time
from pathlib import Path
import torch
from PIL import Image
from diffusers import Flux2KleinPipeline as Ve
KHO = "black-forest-labs/FLUX.2-klein-4B"
def main(tep, ten):
    tep = Path(tep); goc = tep.parent; d = json.loads(tep.read_text(encoding="utf-8"))
    viec = [a for a in d["anh"] if (a["ten"] in ten if ten else not (goc / f"{a['ten']}.png").exists())]
    if not viec: return print("Không có ảnh nào cần vẽ.")
    torch.set_grad_enabled(False)
    # Bộ hiểu chữ và bộ vẽ không vừa bộ nhớ cùng lúc nên chạy lần lượt
    o = Ve.from_pretrained(KHO, transformer=None, vae=None, torch_dtype=torch.bfloat16)
    chu = []
    for a in viec:
        loi = a["loi"]
        for k, v in d.get("nhan_vat", {}).items(): loi = loi.replace("{" + k + "}", v)
        chu.append(o.encode_prompt(prompt=f"{loi} {d['phong_cach']}", device="cpu")[0].clone())
    del o; gc.collect()
    o = Ve.from_pretrained(KHO, text_encoder=None, tokenizer=None, torch_dtype=torch.bfloat16); o.set_progress_bar_config(disable=True)
    for a, c in zip(viec, chu):
        t = time.time(); mau = [Image.open(goc / m).convert("RGB") for m in a.get("mau", [])]
        for m in mau: m.thumbnail((a.get("co_mau", 768),) * 2)  # ảnh mẫu nhỏ thì vẽ nhanh hơn
        x = o(prompt_embeds=c, image=mau or None, width=a.get("rong", 1024), height=a.get("cao", 576), num_inference_steps=4, guidance_scale=1.0, generator=torch.Generator().manual_seed(a.get("hat", 1))).images[0]
        (goc / a["ten"]).parent.mkdir(parents=True, exist_ok=True); x.save(goc / f"{a['ten']}.png"); print(a["ten"], f"{time.time() - t:.0f} giây", flush=True)
if __name__ == "__main__":
    if len(sys.argv) < 2: sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2:])
