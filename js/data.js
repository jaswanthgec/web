const CAPSTONE_IDEAS = [
  "1. College Fest Website",
  "2. Cozy Café / Coffee Shop",
  "3. Personal Student Portfolio",
  "4. Local Bakery & Cake Shop",
  "5. Campus Coding Club",
  "6. Fitness Gym & Trainer",
  "7. Travel & Tourism Guide",
  "8. NGO / Charity Drive",
  "9. Online Bookstore",
  "10. Photography Showcase",
  "11. Hostel / PG Finder",
  "12. Music Band / DJ Page",
  "13. Restaurant Menu & Booking",
  "14. Event & Wedding Planner",
  "15. Tech Blog / Magazine",
  "16. Pet Adoption Center",
  "17. Yoga & Meditation Studio",
  "18. Tuition / Coaching Center",
  "19. Car / Bike Rental Page",
  "20. Plant Nursery / Garden Shop",
  "21. Gaming Tournament Hub",
  "22. Dental / Health Clinic",
  "23. Interior Design Studio",
  "24. Movie / Book Review Site",
  "25. Freelancer Service Page",
  "26. Sports Academy",
  "27. Handmade Crafts Store",
  "28. Podcast Landing Page",
  "29. Alumni Network Page",
  "30. Campus Canteen Menu"
];

const BOOTCAMP_DAYS = [
  {
    day: 1,
    folder: "day1/",
    repoNote: "Main Bootcamp Repo",
    title: "Setup, Pre-Assignment & HTML Basics",
    focus: "Interactive onboarding, GitHub Codespaces setup, baseline pre-assignment, and your first HTML pages.",
    hours: [
      {
        hour: 1,
        title: "Welcome, Updates & Interactive Icebreakers",
        file: "day1/intro.html",
        learn: [
          "Course roadmap: 9 days, 5 hours/day, activity-based learning",
          "How web developers think: structure, style, and behaviour",
          "Classroom rules: build first, ask questions, share screens"
        ],
        handsOn: "Create day1/intro.html with a simple welcome heading, your name, BCA 1st Year, and one app you wish existed.",
        activity: "Interactive Classroom Activities: (1) '2 Truths & 1 Tech Myth'; (2) 'Human Internet Roleplay' (4 students act as Browser, DNS, Server, Database); (3) '20-Second Dream App Pitch'.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Intro</title>
</head>
<body>
  <h1>Hi, I am [Your Name]</h1>
  <p>BCA 1st Year • Ready to build on the web!</p>
  <p>Dream App: Campus canteen pre-order app.</p>
</body>
</html>`
      },
      {
        hour: 2,
        title: "GitHub Accounts, Codespaces & Live Server",
        file: "day1/setup.html",
        learn: [
          "Creating a GitHub account & one main repository (e.g. web-bootcamp)",
          "Opening GitHub Codespaces in browser (no local VS Code needed)",
          "Creating day1/ folder, installing Live Server, and pushing first commit"
        ],
        handsOn: "Create day1/setup.html inside Codespaces, preview it with Live Server, and commit + push to GitHub.",
        activity: "Folder Tree Race: Pairs race to create day1/, day1/images/, and preview setup.html live in under 3 minutes.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Setup</title>
</head>
<body>
  <h1>Codespaces Ready!</h1>
  <p>Running live inside GitHub Codespaces.</p>
</body>
</html>`
      },
      {
        hour: 3,
        title: "Baseline Pre-Assignment",
        file: "day1/pretest.html",
        learn: [
          "Baseline check on browsers, URLs, and raw HTML",
          "Problem-solving mindset before guided coding",
          "Measuring starting point to compare on Day 9"
        ],
        handsOn: "Complete the 1-hour Pre-Assignment (10 short web questions + a raw HTML About Me attempt) inside day1/pretest.html.",
        activity: "Pair & Compare (last 10 mins): Discuss one tricky question with your neighbour—no grades, purely diagnostic.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Pre-Assignment</title>
</head>
<body>
  <h1>Day 1 Pre-Assignment</h1>
  <p>Name: </p>
  <p>What does HTTP stand for? </p>
</body>
</html>`
      },
      {
        hour: 4,
        title: "How the Web Works & HTML Structure",
        file: "day1/hello.html",
        learn: [
          "Client vs Server, Browser, URL, Domain, Hosting, HTTP/HTTPS",
          "Front-end vs Back-end; HTML, CSS, and JS roles",
          "<!DOCTYPE>, html, head, title, meta, body, headings, p, br, strong, em"
        ],
        handsOn: "Build day1/hello.html explaining how a website reaches your screen using h1–h3, paragraphs, bold/italic, and comments.",
        activity: "URL Anatomy Quiz: Identify protocol, domain, and path from 3 real URLs on the board.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Hello Web</title>
</head>
<body>
  <h1>Hello, Web!</h1>
  <p>I am learning <strong>HTML</strong>.</p>
  <h2>How It Works</h2>
  <p>A <em>browser</em> requests a page over HTTPS.</p>
</body>
</html>`
      },
      {
        hour: 5,
        title: "Lists, Links, Images & DevTools",
        file: "day1/hobbies.html",
        learn: [
          "Ordered (<ol>) and Unordered (<ul>) lists",
          "Links (<a>): internal (hello.html), external, mailto:",
          "Images (<img>): src, alt, width + Chrome DevTools Inspect"
        ],
        handsOn: "Create day1/hobbies.html with top 3 places (<ol>), hobbies (<ul>), a link back to your About Me (hello.html), an external link, a mailto link, and 2 images.",
        activity: "DevTools Scavenger Hunt: Open Wikipedia, right-click -> Inspect, find <h1>, check <img> alt text, and edit a headline live.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Hobbies</title>
</head>
<body>
  <h1>My Hobbies & Places</h1>
  <ol>
    <li>Bengaluru</li>
    <li>Coorg</li>
  </ol>
  <ul>
    <li>Coding</li>
    <li>Music</li>
  </ul>
  <p>
    <a href="hello.html">About Me</a> |
    <a href="mailto:me@example.com">Email</a>
  </p>
  <img src="https://picsum.photos/300/180" alt="Scenic view" width="300">
</body>
</html>`
      }
    ]
  },
  {
    day: 2,
    folder: "day2/",
    repoNote: "Main Bootcamp Repo",
    title: "HTML Deep Dive: Tables, Forms, Media & Semantics",
    focus: "Build multi-page websites inside day2/ with tables, forms, embedded media, semantic tags, and accessibility.",
    hours: [
      {
        hour: 1,
        title: "HTML Tables & Cell Merging",
        file: "day2/timetable.html",
        learn: [
          "<table>, <tr>, <th>, <td>, <thead>, <tbody>",
          "Merging cells with colspan and rowspan",
          "Readable table structure"
        ],
        handsOn: "Build your BCA 1st Year Class Timetable in day2/timetable.html with a merged Lunch row (colspan) and 2-hour Lab (rowspan).",
        activity: "Table Bug Fix: Fix 2 broken rowspan/colspan cells on a sample timetable.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Timetable</title>
</head>
<body>
  <h1>BCA Timetable</h1>
  <table border="1" cellpadding="8">
    <tr>
      <th>Day</th>
      <th>9-10</th>
      <th>10-12</th>
    </tr>
    <tr>
      <td>Mon</td>
      <td>Web</td>
      <td>Web Lab</td>
    </tr>
  </table>
</body>
</html>`
      },
      {
        hour: 2,
        title: "HTML Forms & Input Types",
        file: "day2/form.html",
        learn: [
          "<form>, <label for='...'>, and accessible inputs",
          "Inputs: text, email, password, number, date, radio, checkbox",
          "<select>, <textarea>, and <button type='submit'>"
        ],
        handsOn: "Create a College Event Registration Form in day2/form.html with name, email, DOB, gender (radio), interests (checkbox), course (select), and bio.",
        activity: "Form UX Test: Submit with empty required fields to see built-in HTML5 validation.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Register</title>
</head>
<body>
  <h1>Event Form</h1>
  <form>
    <p><label>Name: <input type="text" required></label></p>
    <p><label>Email: <input type="email" required></label></p>
    <p><label>DOB: <input type="date"></label></p>
    <button type="submit">Submit</button>
  </form>
</body>
</html>`
      },
      {
        hour: 3,
        title: "Embedding Audio, Video, YouTube & Maps",
        file: "day2/media.html",
        learn: [
          "<audio controls> and <video controls>",
          "Embedding YouTube videos via <iframe>",
          "Embedding Google Maps via <iframe>"
        ],
        handsOn: "Build day2/media.html as a Campus Contact & Tour page with an embedded Google Map, a YouTube tutorial, and an audio/video tag.",
        activity: "Iframe Check: Verify width, height, and title attributes on your iframes.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Media & Map</title>
</head>
<body>
  <h1>Campus Map</h1>
  <iframe
    title="Map"
    width="100%"
    height="240"
    src="https://maps.google.com/maps?q=Bengaluru&z=13&output=embed">
  </iframe>
</body>
</html>`
      },
      {
        hour: 4,
        title: "Semantic HTML5, Accessibility & W3C",
        file: "day2/semantic.html",
        learn: [
          "Semantic tags: header, nav, main, section, article, aside, footer",
          "Accessibility: alt text, form labels, heading order",
          "Validating code with W3C Validator (validator.w3.org)"
        ],
        handsOn: "Build a semantic blog page in day2/semantic.html and validate it with W3C Validator until you get zero errors.",
        activity: "Zero-Error Badge: First 5 students to pass W3C validation share their screen.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Semantic Blog</title>
</head>
<body>
  <header><h1>Tech Blog</h1></header>
  <main>
    <article>
      <h2>Semantic HTML5</h2>
      <p>Clean structure helps everyone.</p>
    </article>
  </main>
  <footer><p>&copy; 2026 BCA</p></footer>
</body>
</html>`
      },
      {
        hour: 5,
        title: "Multi-Page Website Navigation",
        file: "day2/index.html",
        learn: [
          "Consistent <nav> menu across multiple pages",
          "Linking pages inside day2/ folder",
          "Testing all internal navigation links"
        ],
        handsOn: "Create day2/index.html linking timetable.html, form.html, media.html, and semantic.html into one complete multi-page website.",
        activity: "Broken Link Audit: Click every link and ensure every page links back to index.html.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Day 2 Home</title>
</head>
<body>
  <header>
    <h1>My Website</h1>
    <nav>
      <a href="index.html">Home</a> |
      <a href="timetable.html">Timetable</a> |
      <a href="form.html">Register</a> |
      <a href="media.html">Contact</a> |
      <a href="semantic.html">Blog</a>
    </nav>
  </header>
  <main><p>Welcome to my multi-page site.</p></main>
</body>
</html>`
      }
    ]
  },
  {
    day: 3,
    folder: "day3/",
    repoNote: "Main Bootcamp Repo",
    title: "CSS Fundamentals: Styling Web Pages",
    focus: "Create day3/css/style.css and style pages using selectors, colours, Google Fonts, the box model, and DevTools.",
    hours: [
      {
        hour: 1,
        title: "External CSS, Selectors & Specificity",
        file: "day3/selectors.html",
        learn: [
          "Adding CSS: inline, internal, external (css/style.css)",
          "Selectors: element, .class, #id, group, descendant",
          "Specificity order: inline > id > class > element"
        ],
        handsOn: "Create day3/css/style.css, link it to day3/selectors.html, and style headings, classes, and IDs.",
        activity: "Specificity Battle: Predict which colour wins when #id, .class, and tag rules target the same element.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Selectors</title>
  <link rel="stylesheet" href="css/style.css">
  <style>
    #title { color: #2563eb; }
    .tag { background: #fef08a; padding: 4px 8px; }
  </style>
</head>
<body>
  <h1 id="title">CSS Selectors</h1>
  <p class="tag">Reusable class style</p>
</body>
</html>`
      },
      {
        hour: 2,
        title: "Colours, Units & Google Fonts",
        file: "day3/fonts.html",
        learn: [
          "Colours: names, HEX, RGB; Units: px, %, rem, vw, vh",
          "font-family, font-size, font-weight, text-align",
          "Using Google Fonts & Coolors.co palettes"
        ],
        handsOn: "Build a colour-themed College Club page in day3/fonts.html using 2 Google Fonts and a 3-colour Coolors palette.",
        activity: "Contrast Check: Partner checks if your text is easy to read against the background.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Fonts & Colours</title>
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@600&family=Inter&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Inter', sans-serif; padding: 24px; }
    h1 { font-family: 'Poppins', sans-serif; color: #1d4ed8; }
  </style>
</head>
<body>
  <h1>BCA Coding Club</h1>
  <p>Styled with Google Fonts and HEX colours.</p>
</body>
</html>`
      },
      {
        hour: 3,
        title: "The CSS Box Model",
        file: "day3/card.html",
        learn: [
          "Box model: content, padding, border, margin",
          "box-sizing: border-box, width, and height",
          "Centering cards with margin: 40px auto"
        ],
        handsOn: "Design a centered Student ID / Profile Card in day3/card.html using padding, border, border-radius, and margin.",
        activity: "Box Model X-Ray: Inspect your card in DevTools -> Computed tab to see margin, border, and padding.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>ID Card</title>
  <style>
    * { box-sizing: border-box; }
    .card {
      width: 280px; margin: 40px auto; padding: 20px;
      border: 2px solid #2563eb; border-radius: 12px; text-align: center;
    }
  </style>
</head>
<body>
  <div class="card">
    <h2>Aarav Sharma</h2>
    <p>BCA 1st Year</p>
  </div>
</body>
</html>`
      },
      {
        hour: 4,
        title: "Backgrounds, Borders & Shadows",
        file: "day3/ui.html",
        learn: [
          "Background colour, image, and linear-gradient",
          "border-radius for cards and pill buttons",
          "box-shadow for clean card depth"
        ],
        handsOn: "Recreate a modern Course Card UI in day3/ui.html with a gradient header, soft shadow, and pill button.",
        activity: "Screenshot Match: Compare your card spacing and shadow with the reference design.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Card UI</title>
  <style>
    .card { width: 300px; margin: 40px auto; border-radius: 12px; overflow: hidden; box-shadow: 0 8px 20px rgba(0,0,0,0.08); font-family: sans-serif; }
    .top { height: 90px; background: linear-gradient(135deg, #2563eb, #7c3aed); }
    .body { padding: 16px; }
  </style>
</head>
<body>
  <div class="card">
    <div class="top"></div>
    <div class="body"><h3>Web Design</h3><p>HTML & CSS</p></div>
  </div>
</body>
</html>`
      },
      {
        hour: 5,
        title: "Live CSS Editing in Chrome DevTools",
        file: "day3/devtools.html",
        learn: [
          "Toggling and editing CSS live in DevTools Styles pane",
          "Testing colours, spacing, and fonts interactively",
          "Saving final styles back into your file"
        ],
        handsOn: "Take a plain HTML page in day3/devtools.html, style it completely in Chrome DevTools, then copy the CSS into your file.",
        activity: "Before & After: Show your plain vs styled page to a neighbour in 30 seconds.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>DevTools Makeover</title>
  <style>
    body { font-family: sans-serif; max-width: 640px; margin: 40px auto; }
  </style>
</head>
<body>
  <h1>Makeover Challenge</h1>
  <p>Inspect me in DevTools and style me live!</p>
</body>
</html>`
      }
    ]
  },
  {
    day: 4,
    folder: "day4/",
    repoNote: "Main Bootcamp Repo",
    title: "CSS Layouts & Responsive Design",
    focus: "Master positioning, Flexbox, CSS Grid, media queries, and transitions inside day4/.",
    hours: [
      {
        hour: 1,
        title: "Display & CSS Positioning",
        file: "day4/position.html",
        learn: [
          "display: block, inline, inline-block, none",
          "position: relative, absolute, fixed, sticky",
          "Using top, right, bottom, left, z-index"
        ],
        handsOn: "Build day4/position.html with a sticky header and a card containing an absolute 'NEW' corner badge.",
        activity: "Relative vs Absolute Demo: Toggle position: relative on the parent to see how the badge moves.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Positioning</title>
  <style>
    header { position: sticky; top: 0; background: #111; color: #fff; padding: 12px; }
    .box { position: relative; width: 240px; height: 140px; background: #e2e8f0; margin: 40px auto; padding: 16px; }
    .badge { position: absolute; top: 8px; right: 8px; background: #ef4444; color: #fff; padding: 2px 6px; font-size: 12px; }
  </style>
</head>
<body>
  <header>Sticky Header</header>
  <div class="box"><span class="badge">NEW</span><p>Card</p></div>
</body>
</html>`
      },
      {
        hour: 2,
        title: "Flexbox Navigation Bar",
        file: "day4/navbar.html",
        learn: [
          "display: flex, flex-direction, flex-wrap, gap",
          "justify-content and align-items",
          "Responsive navbar alignment"
        ],
        handsOn: "Build a responsive Flexbox navbar in day4/navbar.html with logo on the left and links on the right.",
        activity: "Flexbox Sprint: Align 3 cards evenly using justify-content: space-between.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Flexbox Nav</title>
  <style>
    nav { display: flex; justify-content: space-between; align-items: center; padding: 14px 20px; background: #0f172a; color: #fff; }
    .links { display: flex; gap: 14px; }
    .links a { color: #cbd5e1; text-decoration: none; }
  </style>
</head>
<body>
  <nav>
    <strong>Logo</strong>
    <div class="links"><a href="#">Home</a><a href="#">About</a></div>
  </nav>
</body>
</html>`
      },
      {
        hour: 3,
        title: "CSS Grid Image Gallery",
        file: "day4/gallery.html",
        learn: [
          "display: grid, grid-template-columns, grid-template-rows, gap",
          "repeat(auto-fit, minmax(220px, 1fr))",
          "Responsive images (width: 100%)"
        ],
        handsOn: "Create a 1-to-3 column responsive image gallery in day4/gallery.html.",
        activity: "Resize Test: Narrow and widen the browser to watch columns adapt automatically.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Grid Gallery</title>
  <style>
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; padding: 16px; }
    .grid img { width: 100%; border-radius: 8px; }
  </style>
</head>
<body>
  <div class="grid">
    <img src="https://picsum.photos/300/200?1" alt="Photo 1">
    <img src="https://picsum.photos/300/200?2" alt="Photo 2">
    <img src="https://picsum.photos/300/200?3" alt="Photo 3">
  </div>
</body>
</html>`
      },
      {
        hour: 4,
        title: "Media Queries & Device Mode",
        file: "day4/pricing.html",
        learn: [
          "Viewport meta tag & mobile-first design",
          "@media (min-width: 768px)",
          "Testing with DevTools Device Mode"
        ],
        handsOn: "Build 3 Pricing / Course Cards in day4/pricing.html that stack on mobile and sit side-by-side on desktop.",
        activity: "Device Check: Test at 375px width in DevTools with zero horizontal scroll.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Pricing</title>
  <style>
    .grid { display: grid; grid-template-columns: 1fr; gap: 12px; padding: 16px; }
    .card { padding: 16px; border: 1px solid #ccc; border-radius: 8px; }
    @media (min-width: 768px) { .grid { grid-template-columns: repeat(3, 1fr); } }
  </style>
</head>
<body>
  <div class="grid">
    <div class="card">Basic</div>
    <div class="card">Pro</div>
    <div class="card">Team</div>
  </div>
</body>
</html>`
      },
      {
        hour: 5,
        title: "Hover Effects & Transitions",
        file: "day4/animate.html",
        learn: [
          ":hover pseudo-class & CSS transition",
          "transform: translateY() and scale()",
          "Simple @keyframes animations"
        ],
        handsOn: "Create day4/animate.html with smooth hover buttons and card lift effects, then make your Day 2 site responsive.",
        activity: "Hover Polish: Add smooth 0.2s transitions to all buttons.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Transitions</title>
  <style>
    .btn { padding: 10px 20px; background: #2563eb; color: #fff; border: none; border-radius: 8px; transition: transform 0.2s; }
    .btn:hover { transform: translateY(-3px); }
  </style>
</head>
<body>
  <button class="btn">Hover Me</button>
</body>
</html>`
      }
    ]
  },
  {
    day: 5,
    folder: "day5/",
    repoNote: "Main Bootcamp Repo",
    title: "JavaScript Basics & Intro to the DOM",
    focus: "Program the browser inside day5/ using variables, conditions, loops, arrays, functions, and DOM events.",
    hours: [
      {
        hour: 1,
        title: "JS Basics, Console, Variables & I/O",
        file: "day5/basics.html",
        learn: [
          "Adding JS with <script> and external day5/js/script.js",
          "console.log(), let, const, number, string, boolean",
          "prompt(), alert(), and template strings"
        ],
        handsOn: "Create day5/basics.html to ask the user's name and birth year via prompt(), compute age, and log a greeting to the console.",
        activity: "Console Detective: Trigger a ReferenceError on purpose and read the line number in DevTools.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>JS Basics</title></head>
<body>
  <h1>Open Console (F12)</h1>
  <script>
    const name = prompt("Your name?");
    const year = Number(prompt("Birth year?"));
    console.log("Hello " + name + ", age ~" + (2026 - year));
  </script>
</body>
</html>`
      },
      {
        hour: 2,
        title: "Conditions: if, else if, else",
        file: "day5/ifelse.html",
        learn: [
          "Comparison (===, !==, >, <) and logical (&&, ||, !) operators",
          "if / else if / else branching",
          "Even/odd, largest of 3, and grade calculator"
        ],
        handsOn: "Write Even/Odd, Largest of 3 numbers, Grade Calculator, and Simple Interest Calculator programs in day5/ifelse.html.",
        activity: "Edge Case Test: Handle invalid marks (<0 or >100) cleanly.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Conditions</title></head>
<body>
  <h1>Check Console</h1>
  <script>
    const marks = 82;
    if (marks >= 90) console.log("A+");
    else if (marks >= 75) console.log("A");
    else if (marks >= 50) console.log("Pass");
    else console.log("Fail");
  </script>
</body>
</html>`
      },
      {
        hour: 3,
        title: "Loops & Arrays",
        file: "day5/loops.html",
        learn: [
          "for and while loops",
          "Arrays: creating, .push(), .length",
          "Looping through arrays"
        ],
        handsOn: "Build a multiplication table and a shopping-list array (add items, count items) in day5/loops.html.",
        activity: "Array Trace: Step through a 4-item array loop together on the board.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Loops & Arrays</title></head>
<body>
  <h1>Check Console</h1>
  <script>
    const cart = ["Book", "Pen", "USB"];
    cart.push("Mouse");
    for (let i = 0; i < cart.length; i++) {
      console.log((i + 1) + ". " + cart[i]);
    }
  </script>
</body>
</html>`
      },
      {
        hour: 4,
        title: "Functions & Number-Guessing Game",
        file: "day5/game.html",
        learn: [
          "Declaring functions, parameters, return values",
          "Arrow functions: const fn = () => {}",
          "Math.random() and Math.floor()"
        ],
        handsOn: "Build a Number-Guessing Game (1 to 10) using a function in day5/game.html.",
        activity: "Play-Test: Challenge your neighbour to beat your guessing game.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Guess Game</title></head>
<body>
  <h1>Number Guessing Game</h1>
  <button onclick="play()">Play</button>
  <script>
    const play = () => {
      const secret = Math.floor(Math.random() * 10) + 1;
      const g = Number(prompt("Guess 1-10:"));
      alert(g === secret ? "Correct!" : "It was " + secret);
    };
  </script>
</body>
</html>`
      },
      {
        hour: 5,
        title: "DOM Basics & Click Events",
        file: "day5/dom.html",
        learn: [
          "DOM tree, getElementById, querySelector, querySelectorAll",
          "textContent, innerHTML, attributes, styles, classList.toggle()",
          "addEventListener('click', ...)"
        ],
        handsOn: "Build a Click Counter (+1) and Light/Dark Mode toggle button in day5/dom.html.",
        activity: "DOM Sketch: Draw the parent-child tree of 3 elements on your page.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"><title>DOM</title>
  <style>.dark { background: #111; color: #fff; }</style>
</head>
<body>
  <h1 id="num">0</h1>
  <button id="add">+1</button>
  <button id="mode">Dark Mode</button>
  <script>
    let c = 0;
    document.getElementById("add").onclick = () => {
      document.getElementById("num").textContent = ++c;
    };
    document.getElementById("mode").onclick = () => {
      document.body.classList.toggle("dark");
    };
  </script>
</body>
</html>`
      }
    ]
  },
  {
    day: 6,
    folder: "day6/",
    repoNote: "Main Bootcamp Repo",
    title: "JS DOM Mastery & Bootstrap 5",
    focus: "Build interactive DOM apps with localStorage & validation, then build fast responsive UIs with Bootstrap 5.",
    hours: [
      {
        hour: 1,
        title: "DOM Events, Elements & localStorage",
        file: "day6/todo.html",
        learn: [
          "Events: input, change, submit, mouseover",
          "createElement(), appendChild(), remove()",
          "Saving data with localStorage"
        ],
        handsOn: "Build a To-Do List app in day6/todo.html that adds, deletes, and saves tasks in localStorage.",
        activity: "Refresh Proof: Add 3 tasks, refresh the browser, and verify they stay saved.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>To-Do</title></head>
<body>
  <h1>Tasks</h1>
  <input id="inp" placeholder="New task">
  <button id="btn">Add</button>
  <ul id="list"></ul>
  <script>
    const inp = document.getElementById("inp");
    const list = document.getElementById("list");
    document.getElementById("btn").onclick = () => {
      if (!inp.value.trim()) return;
      const li = document.createElement("li");
      li.textContent = inp.value;
      list.appendChild(li);
      inp.value = "";
    };
  </script>
</body>
</html>`
      },
      {
        hour: 2,
        title: "JS Form Validation & Mini Quiz",
        file: "day6/validate.html",
        learn: [
          "e.preventDefault() on form submit",
          "Checking required fields, email, and phone; debugging JS in DevTools",
          "Showing clear inline error messages"
        ],
        handsOn: "Build a JS-validated registration form with inline errors, plus an image slider or simple quiz app with score in day6/validate.html.",
        activity: "Break-My-Form: Partner tries submitting invalid inputs to test your validation.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Validate</title></head>
<body>
  <form id="f">
    <input id="email" placeholder="Email">
    <small id="err" style="color:red"></small><br>
    <button type="submit">Submit</button>
  </form>
  <script>
    document.getElementById("f").onsubmit = (e) => {
      e.preventDefault();
      const v = document.getElementById("email").value;
      document.getElementById("err").textContent = v.includes("@") ? "" : "Invalid email";
    };
  </script>
</body>
</html>`
      },
      {
        hour: 3,
        title: "Bootstrap 5: CDN, Grid & Utilities",
        file: "day6/grid.html",
        learn: [
          "Adding Bootstrap 5 via CDN",
          "Containers & 12-column Grid (.row, .col-md-4)",
          "Utility classes: spacing, colours, flex"
        ],
        handsOn: "Build a responsive 3-column Course Catalogue in day6/grid.html using Bootstrap Grid.",
        activity: "Zero-Custom-CSS: Style the entire layout using only Bootstrap classes.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BS5 Grid</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="p-4">
  <div class="container">
    <div class="row g-3">
      <div class="col-md-4"><div class="p-3 border rounded">HTML</div></div>
      <div class="col-md-4"><div class="p-3 border rounded">CSS</div></div>
      <div class="col-md-4"><div class="p-3 border rounded">JS</div></div>
    </div>
  </div>
</body>
</html>`
      },
      {
        hour: 4,
        title: "Bootstrap Components & Icons",
        file: "day6/fest.html",
        learn: [
          "Navbar, Buttons, Cards, Alerts, Badges, Forms, Tables",
          "Bootstrap Icons CDN",
          "Bootstrap vs Custom CSS – when to use which"
        ],
        handsOn: "Build a College Fest Landing Page in day6/fest.html with Navbar, Cards, and Badges.",
        activity: "Component Speed-Build: Build a 3-card row in 10 minutes.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>College Fest</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
  <nav class="navbar navbar-dark bg-dark px-3">
    <span class="navbar-brand">TechFest</span>
  </nav>
  <div class="container my-4">
    <div class="card p-3" style="max-width: 18rem;">
      <h5>Hackathon</h5>
      <p>24-hour coding event.</p>
      <a href="#" class="btn btn-primary btn-sm">Join</a>
    </div>
  </div>
</body>
</html>`
      },
      {
        hour: 5,
        title: "Bootstrap Modals, Carousel & Accordion",
        file: "day6/modal.html",
        showDownloadBundle: true,
        learn: [
          "Interactive BS5 components (bootstrap.bundle.min.js): Carousel, Modal, Accordion, Dropdown, Collapse",
          "Customizing Bootstrap with your own CSS",
          "Bootstrap form classes + JS validation"
        ],
        handsOn: "Build an interactive page with a Carousel/Modal, FAQ Accordion, and a Bootstrap contact form with JS validation in day6/modal.html.",
        activity: "Bundle Check: Click the Modal button and confirm it opens smoothly.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BS5 Modal</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="p-4">
  <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#m">Open</button>
  <div class="modal fade" id="m" tabindex="-1">
    <div class="modal-dialog"><div class="modal-content p-3">
      <h5>Hello Bootstrap!</h5>
      <button class="btn btn-secondary btn-sm mt-2" data-bs-dismiss="modal">Close</button>
    </div></div>
  </div>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>`
      }
    ]
  },
  {
    day: 7,
    folder: "new-repo/",
    repoNote: "Create Separate Repository",
    title: "Capstone Project: Build, Deploy & PPT",
    focus: "Create a separate GitHub repository for your own HTML/CSS/JS project, deploy on Vercel or Render, and prepare your PPT.",
    hours: [
      {
        hour: 1,
        title: "Separate Repo Setup, Idea Selection & Plan",
        file: "plan.html",
        learn: [
          "Creating a NEW separate GitHub repository for your capstone project",
          "Choosing a simple, clean design idea (pick from the 30 ideas below)",
          "Setting up index.html, css/, js/, images/ inside the new repo"
        ],
        handsOn: "Create your separate GitHub repo, pick one project idea from the 30 ideas list, and outline your pages in plan.html.",
        activity: "60-Second Pitch: Share your chosen project idea and target users with the class.",
        showIdeas: true,
        starter: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Project Plan</title></head>
<body>
  <h1>Project: [Chosen Idea]</h1>
  <p>Separate Repo: github.com/user/my-project</p>
  <ul><li>Home</li><li>About</li><li>Contact</li></ul>
</body>
</html>`
      },
      {
        hour: 2,
        title: "Core HTML Structure & Navigation",
        file: "layout.html",
        learn: [
          "Building semantic HTML5 pages in your new repo",
          "Navbar, Hero section, Content grid, and Footer",
          "Pushing clean commits to GitHub"
        ],
        handsOn: "Build the core HTML pages (index.html and subpages) in your separate repo and log progress in layout.html.",
        activity: "Peer Nav Check: Have a classmate click through your pages.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Layout</title></head>
<body>
  <header><nav><!-- Navbar --></nav></header>
  <main><section><h1>Hero</h1></section></main>
  <footer><p>Footer</p></footer>
</body>
</html>`
      },
      {
        hour: 3,
        title: "Styling, Responsiveness & JS Features",
        file: "features.html",
        learn: [
          "Custom CSS / Bootstrap styling & mobile responsiveness",
          "Adding 2 JS features (e.g. form validation, dark mode, filter, modal)",
          "Testing mobile view in DevTools"
        ],
        handsOn: "Style your project and implement at least 2 working JS features. Document them in features.html.",
        activity: "Mobile Bug Bash: Test on 375px width and fix any overflow.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Features</title></head>
<body>
  <h1>JS Features Added</h1>
  <ol>
    <li>Form Validation</li>
    <li>Dark Mode / Interactive Filter</li>
  </ol>
</body>
</html>`
      },
      {
        hour: 4,
        title: "Deploy Live on Vercel or Render",
        file: "deploy.html",
        learn: [
          "Connecting your separate GitHub repo to Vercel or Render",
          "Running Lighthouse & checking broken links",
          "Testing your live URL on mobile"
        ],
        handsOn: "Deploy your project live on Vercel or Render and save the live URL in deploy.html.",
        activity: "Live Link Drop: Share your live URL and open 2 classmates' sites on your phone.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Deploy</title></head>
<body>
  <h1>Live Deployment</h1>
  <p>URL: <a href="#">https://my-project.vercel.app</a></p>
</body>
</html>`
      },
      {
        hour: 5,
        title: "Demo PPT & GitHub README",
        file: "ppt.html",
        learn: [
          "5-slide PPT: Title, Problem, Tech Stack, Live Demo, Learnings",
          "Writing a clean README.md with live link & screenshots",
          "Rehearsing a 4-minute demo"
        ],
        handsOn: "Prepare your PPT slides and README.md, and save your slide outline in ppt.html.",
        activity: "Elevator Rehearsal: Practice your opening slide with a teammate.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>PPT Outline</title></head>
<body>
  <h1>Demo PPT</h1>
  <ol>
    <li>Title & Team</li>
    <li>Problem & Users</li>
    <li>Tech Stack</li>
    <li>Live Demo</li>
    <li>Learnings</li>
  </ol>
</body>
</html>`
      }
    ]
  },
  {
    day: 8,
    folder: "day8/",
    repoNote: "Demo & AI Build",
    title: "Project Demos & AI Real-World Build",
    focus: "Present your deployed project (Hrs 1–3), then build a real-world AI app with Lovable, Bolt, Firebase, or Google AI Studio (Hrs 4–5).",
    hours: [
      {
        hour: 1,
        title: "Pre-Demo Buffer: Polish & Rehearsal",
        file: "day8/polish.html",
        learn: [
          "Pre-demo check: live URL loads fast, zero console errors",
          "PPT open and ready to present",
          "Preparing for Q&A"
        ],
        handsOn: "Fix any last-minute bugs, verify your Vercel/Render link, and check off readiness in day8/polish.html.",
        activity: "Tech Check: Test opening your live link and PPT.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Demo Prep</title></head>
<body>
  <h1>Pre-Demo Check</h1>
  <ul><li>Live URL works</li><li>PPT ready</li></ul>
</body>
</html>`
      },
      {
        hour: 2,
        title: "Live Project Demos — Batch 1",
        file: "day8/demo1.html",
        learn: [
          "Presenting technical work clearly",
          "Giving constructive peer feedback",
          "Learning UI/UX ideas from peers"
        ],
        handsOn: "Batch 1 presents PPT + Live Demo. Audience logs feedback for 3 peers in day8/demo1.html.",
        activity: "2 Stars & 1 Wish: Share 2 strengths and 1 suggestion per demo.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Demo Batch 1</title></head>
<body>
  <h1>Peer Feedback</h1>
  <p>Team: [Name] — Great layout!</p>
</body>
</html>`
      },
      {
        hour: 3,
        title: "Live Project Demos — Batch 2",
        file: "day8/demo2.html",
        learn: [
          "Completing all student/team demos",
          "Instructor feedback & key takeaways",
          "Planning v2 improvements"
        ],
        handsOn: "Batch 2 presents. Record instructor feedback and your next improvement in day8/demo2.html.",
        activity: "Top 3 Takeaways class wrap-up.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Demo Batch 2</title></head>
<body>
  <h1>Demo Reflection</h1>
  <p>Next improvement: </p>
</body>
</html>`
      },
      {
        hour: 4,
        title: "AI App Building: Ideation & Prompting",
        file: "day8/ai-plan.html",
        learn: [
          "AI app builders: Lovable, Bolt.new, Firebase Studio, Google AI Studio",
          "Writing structured prompts (users, features, UI, data)",
          "Solving a real-world campus or local problem"
        ],
        handsOn: "Pick Lovable, Bolt, Firebase Studio, or Google AI Studio, prompt a real-world app, and save your prompt in day8/ai-plan.html.",
        activity: "Prompt Swap: Compare prompts with a classmate to see what improved the UI.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>AI App Plan</title></head>
<body>
  <h1>Real-World AI App</h1>
  <p>Tool: Lovable / Bolt / Firebase / Google AI Studio</p>
</body>
</html>`
      },
      {
        hour: 5,
        title: "AI Project Iteration & Live Showcase",
        file: "day8/ai-live.html",
        learn: [
          "Iterating with follow-up prompts to fix bugs & polish UI",
          "Testing user flows & publishing live",
          "Exporting or sharing your AI project"
        ],
        handsOn: "Refine your AI app with 3+ follow-up prompts, publish it, and save the live link in day8/ai-live.html.",
        activity: "Rapid Fire Showcase: 5 volunteers demo their AI app in 60 seconds each.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>AI Live</title></head>
<body>
  <h1>AI App Live</h1>
  <p>Link: <a href="#">Paste live link</a></p>
</body>
</html>`
      }
    ]
  },
  {
    day: 9,
    folder: "day9/",
    repoNote: "Careers & Wrap-Up",
    title: "Careers, Portfolios, Post-Assignment & Wrap-Up",
    focus: "Organize GitHub, craft resumes & LinkedIn posts, plan LeetCode/internships, and complete the afternoon post-assignment.",
    hours: [
      {
        hour: 1,
        title: "GitHub Organizing & Documentation",
        file: "day9/github.html",
        learn: [
          "Organizing repos, clean names, pinning top 4–6 projects",
          "Writing Profile & Project READMEs with live links",
          "Commit hygiene basics"
        ],
        handsOn: "Pin your Capstone & AI repos on GitHub, add live links, and list your portfolio links in day9/github.html.",
        activity: "10-Second Profile Audit: Can a partner find your best project & live link in 10 seconds?",
        starter: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>GitHub Links</title></head>
<body>
  <h1>My Developer Links</h1>
  <ul>
    <li>GitHub: <a href="#">github.com/username</a></li>
    <li>Capstone: <a href="#">project.vercel.app</a></li>
  </ul>
</body>
</html>`
      },
      {
        hour: 2,
        title: "Resumes, Portfolios & LinkedIn Posts",
        file: "day9/resume.html",
        learn: [
          "1-page ATS-friendly BCA fresher resume structure",
          "Writing strong project bullet points with live links",
          "Writing an engaging LinkedIn project post"
        ],
        handsOn: "Draft your resume project bullets and a ready-to-publish LinkedIn post in day9/resume.html.",
        activity: "Publish & Support: Share your LinkedIn post and support classmates' posts.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Resume & LinkedIn</title></head>
<body>
  <h1>LinkedIn Post Draft</h1>
  <p>Built & deployed my first Responsive Web Project using HTML, CSS, JS & Bootstrap!</p>
</body>
</html>`
      },
      {
        hour: 3,
        title: "LeetCode, DSA & Internship Tips",
        file: "day9/roadmap.html",
        learn: [
          "Starting LeetCode in BCA 1st year (Easy: Arrays, Strings)",
          "Balancing web projects + 30 mins/day DSA",
          "Finding internships: hackathons, open source, cold outreach"
        ],
        handsOn: "Write your 90-Day Tech Roadmap (LeetCode goal + 2 projects) in day9/roadmap.html.",
        activity: "Solve 1 Easy Problem Together: Walk through LeetCode #1 (Two Sum) logic.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>90-Day Roadmap</title></head>
<body>
  <h1>90-Day Roadmap</h1>
  <ul>
    <li>LeetCode: 3 Easy/week</li>
    <li>Projects: 2 deployed apps</li>
  </ul>
</body>
</html>`
      },
      {
        hour: 4,
        title: "Post-Assignment Assessment (Afternoon)",
        file: "day9/posttest.html",
        learn: [
          "Demonstrating HTML, CSS, Responsive Design & JS DOM skills",
          "Measuring growth since Day 1 Pre-Assignment",
          "1-hour independent build"
        ],
        handsOn: "Complete the 1-hour Post-Assignment (responsive + interactive mini page) in day9/posttest.html.",
        activity: "Day 1 vs Day 9: Open day1/pretest.html next to day9/posttest.html to see your progress!",
        starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Post-Assignment</title>
</head>
<body>
  <h1>Post-Assignment</h1>
</body>
</html>`
      },
      {
        hour: 5,
        title: "Session Wrap-Up & Feedback",
        file: "day9/wrapup.html",
        learn: [
          "Bootcamp recap: 9 days, 2 deployed projects, GitHub + LinkedIn ready",
          "30-day post-bootcamp coding challenge",
          "Feedback & certification wrap-up"
        ],
        handsOn: "Submit feedback and push your final reflection in day9/wrapup.html.",
        activity: "Closing Circle: Share your biggest win from the 9 days.",
        starter: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Wrap-Up</title></head>
<body>
  <h1>Bootcamp Complete!</h1>
  <p>Biggest Win: </p>
</body>
</html>`
      }
    ]
  }
];
