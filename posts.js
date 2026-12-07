/*
  STITCH DECK — DEV DIARY ENTRIES
  ================================
  Each entry is a Markdown file in /posts.
  To add one:
    1. Copy posts/_template.md to posts/YYYY-MM-DD-short-title.md and fill it in.
    2. Add the file name to the list in posts/index.json.
    3. Save, commit, push. Done.

  The page loads posts with fetch(), so open it through a web server
  (GitHub Pages, or `python3 -m http.server` locally), not by double-clicking index.html.
*/

(() => {
  const SECTIONS = [
    [/resource/, "resources"], [/feedback/, "feedback"], [/benchmark/, "benchmarks"],
    [/tech/, "tech"], [/stuck|difficult/, "stuck"], [/next|plan/, "next"], [/image|photo|picture/, "images"]
  ];
  const LINK_ONLY = /^\[([^\]]+)\]\(([^)\s]+)\)$/;
  const IMG = /!\[([^\]]*)\]\(([^)\s]+)\)/g;
  const cells = line => line.trim().replace(/^\||\|$/g, "").split("|").map(c => c.trim());

  function parsePost(md) {
    md = md.replace(/\r\n?/g, "\n").replace(/<!--[\s\S]*?-->/g, "");
    const post = { tags: [], resources: [], feedback: [], tech: [], benchmarks: [], stuck: [], next: [], images: [] };

    const fm = md.match(/^---\n([\s\S]*?)\n---\n?/);
    if (fm) {
      for (const line of fm[1].split("\n")) {
        const m = line.match(/^(\w+):\s*(.*)$/);
        if (!m) continue;
        const [, k, v] = m;
        post[k] = k === "tags" ? v.replace(/^\[|\]$/g, "").split(",").map(t => t.trim()).filter(Boolean) : v.trim().replace(/^["']|["']$/g, "");
      }
      md = md.slice(fm[0].length);
    }

    let field = null, intro = [], tableRows = 0;
    for (const raw of md.split("\n")) {
      const line = raw.trim();
      const h = line.match(/^#{1,6}\s+(.*)$/);
      if (h) { const s = SECTIONS.find(([re]) => re.test(h[1].toLowerCase())); field = s ? s[1] : "_skip"; tableRows = 0; continue; }
      if (!line) continue;
      if (!field) { intro.push(line); continue; }
      if (field === "_skip") continue;

      if (field === "images") {
        for (const m of line.matchAll(IMG)) post.images.push({ alt: m[1], src: m[2] });
      } else if (field === "benchmarks") {
        if (!line.startsWith("|") || /^\|[\s:|-]+\|?$/.test(line)) continue;
        if (tableRows++ === 0) continue; // header row
        const [option, notes, verdict] = cells(line);
        post.benchmarks.push({ option, notes, verdict });
      } else {
        const li = line.match(/^[-*+]\s+(.*)$/);
        if (!li) continue;
        const text = li[1].trim(), link = text.match(LINK_ONLY);
        post[field].push(link ? { text: link[1], url: link[2] } : text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, "$1"));
      }
    }
    if (!post.summary && intro.length) post.summary = intro.join(" ");
    return post;
  }

  window.loadPosts = async () => {
    const files = await fetch("posts/index.json", { cache: "no-cache" }).then(r => { if (!r.ok) throw new Error("posts/index.json: " + r.status); return r.json(); });
    const posts = await Promise.all(files.map(f =>
      fetch("posts/" + f, { cache: "no-cache" })
        .then(r => { if (!r.ok) throw new Error(f + ": " + r.status); return r.text(); })
        .then(parsePost)
        .catch(err => { console.warn("Skipped post", err); return null; })
    ));
    return posts.filter(Boolean);
  };
})();
