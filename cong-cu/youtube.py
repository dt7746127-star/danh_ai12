#!/usr/bin/env python3
"""Lấy số liệu công khai từ YouTube Data API.
  youtube.py tim "từ khoá" [--ngay 90] [--vung US] [--ngon-ngu en]
  youtube.py kenh @ten-kenh [--so 20]
Khoá lấy từ biến YOUTUBE_API_KEY, hoặc do môi trường tự gắn vào yêu cầu."""
import argparse, json, os, statistics, sys, urllib.error, urllib.parse, urllib.request
from datetime import datetime, timedelta, timezone

def goi(duong, **tham_so):
    url = f"https://www.googleapis.com/youtube/v3/{duong}?" + urllib.parse.urlencode(tham_so)
    yc = urllib.request.Request(url, headers={"X-Goog-Api-Key": os.environ.get("YOUTUBE_API_KEY", "khong-co-khoa")})
    try:
        with urllib.request.urlopen(yc, timeout=30) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        try:
            ly_do = json.load(e)["error"]["message"]
        except Exception:
            ly_do = e.reason
        sys.exit(f"YouTube từ chối ({e.code}): {ly_do}\nThường do chưa có khoá YouTube Data API v3, khoá sai, hoặc hết hạn mức trong ngày.")
    except urllib.error.URLError as e:
        sys.exit(f"Không kết nối được YouTube API: {e.reason}")

def so_lieu(ids):
    kq = []
    for i in range(0, len(ids), 50):
        kq += goi("videos", part="snippet,statistics", id=",".join(ids[i:i+50]), maxResults=50).get("items", [])
    return kq

def view(v):
    return int(v["statistics"].get("viewCount", 0))

def tim(a):
    tu = (datetime.now(timezone.utc) - timedelta(days=a.ngay)).strftime("%Y-%m-%dT%H:%M:%SZ")
    r = goi("search", part="id", q=a.tu_khoa, type="video", order="viewCount", publishedAfter=tu,
            regionCode=a.vung, relevanceLanguage=a.ngon_ngu, maxResults=50)
    vids = so_lieu([x["id"]["videoId"] for x in r.get("items", [])])
    if not vids:
        sys.exit("Không có video nào khớp.")
    kenh = sorted({v["snippet"]["channelId"] for v in vids})
    subs = {k["id"]: None if k["statistics"].get("hiddenSubscriberCount") else int(k["statistics"].get("subscriberCount", 0))
            for k in goi("channels", part="statistics", id=",".join(kenh), maxResults=50).get("items", [])}
    print(f'"{a.tu_khoa}", {a.ngay} ngày qua, vùng {a.vung}. Xếp theo view/sub.')
    print("view/sub\tview\tđăng ký\tngày\tkênh\ttiêu đề\tlink")
    hang = [(view(v) / s if (s := subs.get(v["snippet"]["channelId"])) else None, s, v) for v in vids]
    for ti, s, v in sorted(hang, key=lambda h: h[0] or 0, reverse=True):
        n = v["snippet"]
        print(f'{"?" if ti is None else f"{ti:.1f}"}\t{view(v)}\t{"ẩn" if s is None else s}\t{n["publishedAt"][:10]}\t{n["channelTitle"]}\t{n["title"]}\thttps://youtu.be/{v["id"]}')

def kenh(a):
    r = goi("channels", part="snippet,statistics,contentDetails", forHandle=a.ten).get("items")
    if not r:
        sys.exit(f"Không thấy kênh {a.ten}.")
    k = r[0]
    print(f'{k["snippet"]["title"]}: {k["statistics"].get("subscriberCount", "ẩn")} đăng ký, {k["statistics"].get("viewCount", 0)} view, {k["statistics"].get("videoCount", 0)} video')
    if not int(k["statistics"].get("videoCount", 0)):
        return
    ds = goi("playlistItems", part="contentDetails", playlistId=k["contentDetails"]["relatedPlaylists"]["uploads"], maxResults=a.so)
    vids = so_lieu([x["contentDetails"]["videoId"] for x in ds.get("items", [])])
    if not vids:
        return
    giua = statistics.median(map(view, vids))
    print(f"View mức giữa của {len(vids)} video gần nhất: {giua:.0f}\nso với giữa\tview\tlike\tbình luận\tngày\ttiêu đề")
    for v in vids:
        s = v["statistics"]
        print(f'{f"{view(v)/giua:.1f}x" if giua else "?"}\t{view(v)}\t{s.get("likeCount", "ẩn")}\t{s.get("commentCount", "tắt")}\t{v["snippet"]["publishedAt"][:10]}\t{v["snippet"]["title"]}')

p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
sp = p.add_subparsers(required=True)
t = sp.add_parser("tim"); t.add_argument("tu_khoa"); t.add_argument("--ngay", type=int, default=90)
t.add_argument("--vung", default="US"); t.add_argument("--ngon-ngu", default="en"); t.set_defaults(f=tim)
c = sp.add_parser("kenh"); c.add_argument("ten"); c.add_argument("--so", type=int, choices=range(1, 51), metavar="1-50", default=20); c.set_defaults(f=kenh)
if __name__ == "__main__":
    a = p.parse_args(); a.f(a)
