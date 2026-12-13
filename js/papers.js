function renderPapers(showOnlySelected) {
    function generatePaperHTML(title, authors, conference, link, codeLink, selected) {
        if (showOnlySelected && !selected) {
            return '';
        }
        if (codeLink != "NA") {
            codeLinkTag = `<a href="${codeLink}">[code]</a>`
        } else {
            codeLinkTag = ``
        }
        const heartPrefix = selected ? "💜 " : "";
        const year = conference.match(/\b\d{4}\b/)?.[0];
        return `
            <p style="text-align: left"><a href="${link}">${heartPrefix}${title}</a></p>
            <p style="font-size:0.6em">
                ${authors.join(', ')}${year ? `; ${year}` : ''}
            </p>`;
    }

    // make a list of papers
    let papers = [
        generatePaperHTML(
            "Pre-training under infinite compute",
            ["Konwoo Kim<sup>∞</sup>", "Suhas Kotha<sup>∞</sup>", "Percy Liang", "Tatsunori Hashimoto"], 
            "ICLR 2026 (Oral)", 
            "https://arxiv.org/abs/2509.14786",
            "https://github.com/marin-community/marin/tree/suhas/data-efficiency",
            true
        ),
        generatePaperHTML(
            "Generative Curation Yields Bigger and Better Data for Pretraining LLMs",
            ["Michael J Ryan", "William Held", "Suhas Kotha", "Yejin Choi", "Diyi Yang", "Percy Liang"],
            "Preprint 2026",
            "https://arxiv.org/abs/2612.02061",
            "https://github.com/marin-community/marin/tree/suhas/data-efficiency",
            false
        ),
        generatePaperHTML(
            "Rewriting Scaling Laws for Synthetic Data",
            ["Nick Roberts<sup>*</sup>", "Ahmed Ahmed<sup>*</sup>", "Suhas Kotha", "Percy Liang", "Yu Wang", "Alex Renda", "Nitya Mani"],
            "Preprint 2026",
            "https://arxiv.org/abs/2610.31867",
            "https://github.com/marin-community/marin/tree/suhas/data-efficiency",
            false
        ),
        generatePaperHTML(
            "Data-efficient pre-training by scaling synthetic megadocs", 
            ["Konwoo Kim<sup>📄</sup>", "Suhas Kotha<sup>📄</sup>", "Yejin Choi", "Tatsunori Hashimoto", "Nick Haber", "Percy Liang"], 
            "Preprint 2026", 
            "https://arxiv.org/abs/2603.18534",
            "https://github.com/marin-community/marin/tree/suhas/data-efficiency",
            false
        ),
        generatePaperHTML(
            "Replaying pre-training data improves fine-tuning", 
            ["Suhas Kotha", "Percy Liang"], 
            "Preprint 2026", 
            "https://arxiv.org/abs/2603.04964",
            "https://github.com/marin-community/marin/tree/bfbc4492aefe50291829e2ceebf1b3b94186da9c/experiments/two_stage",
            false
        ),
        generatePaperHTML(
            "Scaling Parametric Knowledge Acquisition Beyond RAG", 
            ["Seungju Han, Konwoo Kim, Chanwoo Park, Benjamin Newman, Suhas Kotha, Jaehun Jung, James Zou, Yejin Choi"], 
            "Preprint 2026", 
            "https://arxiv.org/abs/2603.23562",
            "NA",
            false
        ),
        generatePaperHTML(
            "Repetition Improves Language Model Embeddings", 
            ["Jacob Mitchell Springer", "Suhas Kotha", "Daniel Fried", "Graham Neubig", "Aditi Raghunathan"], 
            "ICLR 2025", 
            "https://arxiv.org/abs/2402.15449",
            "https://github.com/jakespringer/echo-embeddings",
            false
        ),
        generatePaperHTML(
            "Jailbreaking is Best Solved by Definition",
            ["Taeyoun Kim<sup>*</sup>", "Suhas Kotha<sup>*</sup>", "Aditi Raghunathan"],
            "NeurIPS SafeAI Workshop 2024",
            "https://arxiv.org/abs/2403.14725",
            "https://github.com/kothasuhas/purple-problem",
            false
        ),
        generatePaperHTML(
            "A Safe Harbor for AI Evaluation and Red Teaming",
            ["Shayne Longpre et al (23 authors)"],
            "ICML 2024 (Oral Position)",
            "https://arxiv.org/abs/2403.04893",
            "NA",
            false
        ),
        generatePaperHTML(
            "Understanding Catastrophic Forgetting in Language Models via Implicit Inference",
            ["Suhas Kotha", "Jacob Mitchell Springer", "Aditi Raghunathan"],
            "ICLR 2024",
            "https://arxiv.org/abs/2309.10105",
            "https://github.com/kothasuhas/understanding-forgetting",
            false
        ),
        generatePaperHTML(
            "Provably Bounding Neural Network Preimages",
            ["Suhas Kotha<sup>*</sup>", "Christopher Brix<sup>*</sup>", "Zico Kolter", "Krishnamurthy Dvijotham<sup>†</sup>", "Huan Zhang<sup>†</sup>"],
            "NeurIPS 2023 (Spotlight)",
            "https://arxiv.org/abs/2302.01404",
            "https://github.com/kothasuhas/verify-input",
            false
        ),
    ];

    document.getElementById('papers').innerHTML = papers.filter(Boolean).join(' <br> ');
}
