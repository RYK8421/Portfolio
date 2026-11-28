import jsPDF from 'jspdf';

// ATS-Friendly CV data
export const generateATSFriendlyCV = () => {
  const cvData = {
    name: "Ridu Krishna C",
    title: "React Native Developer | Mobile (Android & iOS)",
    contact: {
      email: "ridu3668@gmail.com",
      phone: "+91 8139008554",
      location: "Kozhikode, Kerala (Willing to relocate to Mumbai)",
      linkedin: "linkedin.com/in/ridu-krishna-c-511079185",
      github: "github.com/RYK8421",
      portfolio: "ryk8421.github.io/Portfolio"
    },
    summary: "React Native Developer with 2+ years of professional experience building and shipping cross-platform mobile applications for Android and iOS using React Native, Expo, and TypeScript. Currently building RootHR, a production HR app on the App Store and Google Play. Previously built an HR app used by 100+ employees daily, with real-time chat, push notifications, and 50+ REST API integrations. Skilled in state management (Redux, Context API), performance optimization, debugging, and app releases through EAS Build. Takes full ownership of features from development through testing and deployment. Keen to build consumer-facing, high-performance entertainment and video-streaming products.",

    experience: [
      {
        title: "React Native Developer",
        company: "RootHR",
        period: "Aug 2026 - Present",
        products: [
          {
            name: "RootHR Mobile: employee and manager app for iOS & Android",
            stack: "React Native, Expo SDK 58, TypeScript, Reanimated 4, Gesture Handler, TanStack Query, Expo Router, EAS Build",
            bullets: [
              "Work on the UI, navigation, and new device support for the RootHR people platform's app, used daily to clock in, check shifts, book leave, track tasks, claim expenses, download payslips, and sign documents.",
              "Built a Liquid Glass tab bar on iOS using Apple's native tab bar to get the real iOS 26 glass effect, with pre-rendered icons and profile photo for correct colours.",
              "Built a custom floating pill tab bar on Android with Reanimated, where the highlight follows the user's finger on press-and-slide, plus swipe navigation between tabs on any screen.",
              "Upgraded the app from Expo SDK 54 to 58 to support the folding iPhone Duo, switching between one-column and two-pane layouts as the device folds and unfolds.",
              "Worked on smart attendance with GPS geofence and QR code clock-in, multiple clock-ins a day, and correction requests.",
              "Worked on task spaces, goals, timelines, live timers, autosaving forms, and on-screen document signing; expense claims with receipt photos and mileage, payslips, TOIL, and benefits.",
              "Worked on manager tools for approving leave, shifts, expenses, and attendance, and for running hiring and performance reviews.",
              "Kept the app reliable and secure with MFA, Apple and Google sign-in, secure token storage, an offline popup that stays above other screens, and no unexpected logouts.",
              "Ship iOS and Android releases to the App Store and Google Play through EAS Build."
            ]
          }
        ]
      },
      {
        title: "React Native Developer",
        company: "Impetors",
        period: "2024 - Aug 2026",
        environment: "Agile/Scrum, Git-based workflow",
        products: [
          {
            name: "Blaze HR Connect: production mobile app for Android & iOS",
            stack: "React Native, Expo, TypeScript, Firebase, REST APIs",
            note: "Distributed internally to 100+ employees",
            bullets: [
              "Built the app from the ground up as a core developer, owning features from implementation to release, and shipped Android and iOS builds with EAS Build.",
              "Developed real-time chat with one-on-one and group messaging, typing indicators, read receipts, and online presence.",
              "Built social features: posts, photo uploads, mentions, reactions, threaded comments, live polls, and birthday notifications.",
              "Integrated push notifications via REST APIs and Firebase, which drove a measurable increase in daily engagement.",
              "Integrated 50+ REST API endpoints with JWT authentication, centralized error handling, loading states, and data validation.",
              "Built a library of 15+ reusable React Native components that sped up new feature development.",
              "Improved performance by optimizing list rendering, memoizing to cut re-renders, and lazy-loading screens and images.",
              "Implemented app-wide state management with Context API and Redux, and handled data persistence with Async Storage.",
              "Debugged and resolved production issues on both platforms using Android Studio, Xcode, and React Native debugging tools."
            ]
          },
          {
            name: "Blaze HR Desktop: internal chat application",
            stack: "Electron, JavaScript, Firebase, Vite, REST APIs",
            bullets: [
              "Developed and packaged a cross-platform chat app for internal communication on Windows, macOS, and Linux.",
              "Built QR code login with Google OAuth, linking desktop sessions to the mobile app.",
              "Designed a hybrid storage architecture with auto-sync to the backend database, reducing Firebase usage costs."
            ]
          }
        ]
      }
    ],

    skills: [
      { label: "Mobile", items: ["React Native", "Expo SDK", "EAS Build", "Reanimated", "Gesture Handler", "Expo Router", "React Navigation", "Geolocation", "Async Storage", "Push Notifications (FCM)", "Android Studio", "Xcode"] },
      { label: "Languages", items: ["JavaScript (ES6+)", "TypeScript"] },
      { label: "React", items: ["Hooks", "Component Lifecycle", "Context API", "Redux", "React Query", "Reusable Component Architecture"] },
      { label: "APIs & Backend", items: ["REST APIs", "JWT Authentication", "Firebase", "Firestore", "Node.js (basic)", "Django (basic)"] },
      { label: "Performance & Quality", items: ["FlatList optimization", "Memoization", "Lazy Loading", "Debugging", "Unit Testing (Jest)", "Code Review"] },
      { label: "Tools", items: ["Git", "GitHub", "GitLab", "Postman", "Jira", "VS Code", "npm/yarn"] },
      { label: "Web & Desktop", items: ["React.js", "Electron", "HTML5", "CSS3"] }
    ],

    projects: [
      {
        name: "Personal Portfolio Website",
        technologies: ["React.js", "Framer Motion", "Vercel"],
        highlights: [
          "Responsive portfolio with animations and a downloadable CV generator, deployed with CI/CD on Vercel."
        ]
      }
    ],

    education: [
      {
        degree: "B.Sc. Computer Science",
        institution: "Calicut University",
        school: "AWH Special College, Kallai",
        period: "2021 - 2024"
      }
    ],

    languages: ["English", "Hindi", "Malayalam"]
  };

  return cvData;
};

const contactLines = (cv) => {
  const { email, phone, location, linkedin, github, portfolio } = cv.contact;
  const links = [
    linkedin && `LinkedIn: ${linkedin}`,
    github && `GitHub: ${github}`,
    portfolio && `Portfolio: ${portfolio}`
  ].filter(Boolean);
  return [`${email} | ${phone} | ${location}`, links.join(' | ')];
};

// Generate plain text ATS-friendly CV
export const generatePlainTextCV = () => {
  const cv = generateATSFriendlyCV();

  let t = `${cv.name.toUpperCase()}\n${cv.title}\n\n`;
  contactLines(cv).forEach(line => { t += `${line}\n`; });

  t += `\nPROFESSIONAL SUMMARY\n${cv.summary}\n`;

  t += `\nPROFESSIONAL EXPERIENCE\n`;
  cv.experience.forEach(exp => {
    t += `\n${exp.title} | ${exp.company}\n`;
    t += `${exp.period}${exp.environment ? ` | ${exp.environment}` : ''}\n`;
    exp.products.forEach(p => {
      t += `\n${p.name} (${p.stack})\n`;
      if (p.note) t += `${p.note}\n`;
      p.bullets.forEach(b => { t += `- ${b}\n`; });
    });
  });

  t += `\nTECHNICAL SKILLS\n`;
  cv.skills.forEach(s => { t += `${s.label}: ${s.items.join(', ')}\n`; });

  t += `\nPROJECTS\n`;
  cv.projects.forEach(p => {
    t += `\n${p.name} (${p.technologies.join(', ')})\n`;
    p.highlights.forEach(h => { t += `- ${h}\n`; });
  });

  t += `\nEDUCATION\n`;
  cv.education.forEach(edu => {
    t += `${edu.degree}, ${edu.institution}${edu.school ? ` (${edu.school})` : ''}, ${edu.period}\n`;
  });

  t += `\nLANGUAGES\n${cv.languages.join(', ')}\n`;

  return t;
};

// Download CV as text file (ATS-friendly)
export const downloadCV = () => {
  const blob = new Blob([generatePlainTextCV()], { type: 'text/plain' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Ridu_Krishna_CV_ATS.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};

// Download CV as Professional A4 PDF
export const downloadCVAsPDF = () => {
  const cv = generateATSFriendlyCV();
  const doc = new jsPDF('p', 'mm', 'a4');

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 12;
  const contentWidth = pageWidth - margin * 2;
  const accent = [0, 51, 102];
  let yPos = margin;

  const checkPageBreak = (requiredSpace = 6) => {
    if (yPos + requiredSpace > pageHeight - margin) {
      doc.addPage();
      yPos = margin;
    }
  };

  const setFont = (size, style = 'normal', color = [0, 0, 0]) => {
    doc.setFontSize(size);
    doc.setFont('helvetica', style);
    doc.setTextColor(...color);
  };

  const writeWrapped = (text, x, width, lineHeight) => {
    doc.splitTextToSize(text, width).forEach(line => {
      checkPageBreak();
      doc.text(line, x, yPos);
      yPos += lineHeight;
    });
  };

  const sectionHeader = (title) => {
    checkPageBreak(11);
    yPos += 1.5;
    setFont(11.5, 'bold', accent);
    doc.text(title, margin, yPos);
    yPos += 1.8;
    doc.setDrawColor(...accent);
    doc.setLineWidth(0.3);
    doc.line(margin, yPos, pageWidth - margin, yPos);
    yPos += 4.5;
  };

  const bullet = (text) => {
    setFont(9);
    const lines = doc.splitTextToSize(text, contentWidth - 6);
    checkPageBreak(lines.length * 3.7);
    lines.forEach((line, i) => {
      if (i === 0) doc.text('•', margin + 1.5, yPos);
      doc.text(line, margin + 5, yPos);
      yPos += 3.7;
    });
  };

  // Header
  setFont(22, 'bold', accent);
  doc.text(cv.name.toUpperCase(), margin, yPos + 3);
  yPos += 10;

  setFont(12, 'normal', [80, 80, 80]);
  doc.text(cv.title, margin, yPos);
  yPos += 6;

  setFont(9, 'normal', [60, 60, 60]);
  contactLines(cv).forEach(line => {
    writeWrapped(line, margin, contentWidth, 4.5);
  });

  // Summary
  sectionHeader('PROFESSIONAL SUMMARY');
  setFont(9);
  writeWrapped(cv.summary, margin, contentWidth, 4);

  // Experience
  sectionHeader('PROFESSIONAL EXPERIENCE');
  cv.experience.forEach(exp => {
    checkPageBreak(12);
    setFont(10.5, 'bold');
    doc.text(`${exp.title} | ${exp.company}`, margin, yPos);
    yPos += 4.8;

    setFont(9, 'italic', [100, 100, 100]);
    doc.text(`${exp.period}${exp.environment ? ` | ${exp.environment}` : ''}`, margin, yPos);
    yPos += 5.5;

    exp.products.forEach(p => {
      checkPageBreak(14);
      setFont(9.5, 'bold', accent);
      writeWrapped(p.name, margin, contentWidth, 4.5);
      setFont(8.5, 'italic', [90, 90, 90]);
      writeWrapped(p.note ? `${p.stack} | ${p.note}` : p.stack, margin, contentWidth, 4.2);
      yPos += 0.8;
      p.bullets.forEach(bullet);
      yPos += 1;
    });
  });

  // Skills
  sectionHeader('TECHNICAL SKILLS');
  const labelWidth = 42;
  cv.skills.forEach(s => {
    setFont(9);
    const lines = doc.splitTextToSize(s.items.join(', '), contentWidth - labelWidth);
    checkPageBreak(lines.length * 4.2);
    setFont(9, 'bold');
    doc.text(`${s.label}:`, margin, yPos);
    setFont(9);
    lines.forEach((line, i) => doc.text(line, margin + labelWidth, yPos + i * 4));
    yPos += lines.length * 4 + 0.4;
  });

  // Projects
  sectionHeader('PROJECTS');
  cv.projects.forEach(p => {
    checkPageBreak(12);
    setFont(9.5, 'bold');
    doc.text(p.name, margin, yPos);
    const nameWidth = doc.getTextWidth(p.name);
    setFont(8.5, 'italic', [90, 90, 90]);
    doc.text(`  (${p.technologies.join(', ')})`, margin + nameWidth, yPos);
    yPos += 5;
    p.highlights.forEach(bullet);
    yPos += 1.5;
  });

  // Education
  sectionHeader('EDUCATION');
  cv.education.forEach(edu => {
    checkPageBreak(10);
    setFont(9.5, 'bold');
    doc.text(edu.degree, margin, yPos);
    setFont(9, 'italic', [100, 100, 100]);
    doc.text(edu.period, pageWidth - margin, yPos, { align: 'right' });
    yPos += 4.5;
    setFont(9);
    doc.text(`${edu.institution}${edu.school ? ` (${edu.school})` : ''}`, margin, yPos);
    yPos += 5;
  });

  // Languages
  sectionHeader('LANGUAGES');
  setFont(9);
  doc.text(cv.languages.join(', '), margin, yPos);

  // Open the CV in a new tab; fall back to a download if pop-ups are blocked
  doc.setProperties({ title: 'Ridu Krishna CV' });
  const url = URL.createObjectURL(doc.output('blob'));
  const tab = window.open(url, '_blank');
  if (!tab) {
    doc.save('Ridu_Krishna_CV.pdf');
  }
  setTimeout(() => URL.revokeObjectURL(url), 60000);
};

// Alternative: Download as HTML (still ATS-friendly)
export const downloadCVAsHTML = () => {
  const cv = generateATSFriendlyCV();
  const [contact1, contact2] = contactLines(cv);

  const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${cv.name} - CV</title>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.5; max-width: 800px; margin: 0 auto; padding: 24px; color: #222; }
    h1 { font-size: 28px; margin: 0; color: #003366; }
    h2 { font-size: 16px; color: #003366; border-bottom: 1.5px solid #003366; padding-bottom: 3px; margin-top: 22px; }
    h3 { font-size: 15px; margin: 10px 0 2px; }
    h4 { font-size: 14px; margin: 12px 0 0; color: #003366; }
    .title { margin: 4px 0 8px; font-size: 16px; color: #555; }
    .meta { margin: 0; color: #666; font-style: italic; font-size: 13px; }
    .contact { margin: 2px 0; font-size: 13px; }
    ul { margin: 6px 0; padding-left: 20px; }
    li { margin: 3px 0; }
    .skill { margin: 4px 0; }
  </style>
</head>
<body>
  <h1>${cv.name.toUpperCase()}</h1>
  <p class="title">${cv.title}</p>
  <p class="contact">${contact1}</p>
  <p class="contact">${contact2}</p>

  <h2>PROFESSIONAL SUMMARY</h2>
  <p>${cv.summary}</p>

  <h2>PROFESSIONAL EXPERIENCE</h2>
  ${cv.experience.map(exp => `
  <h3>${exp.title} | ${exp.company}</h3>
  <p class="meta">${exp.period}${exp.environment ? ` | ${exp.environment}` : ''}</p>
  ${exp.products.map(p => `
  <h4>${p.name}</h4>
  <p class="meta">${p.stack}${p.note ? ` | ${p.note}` : ''}</p>
  <ul>${p.bullets.map(b => `<li>${b}</li>`).join('')}</ul>`).join('')}`).join('')}

  <h2>TECHNICAL SKILLS</h2>
  ${cv.skills.map(s => `<div class="skill"><strong>${s.label}:</strong> ${s.items.join(', ')}</div>`).join('')}

  <h2>PROJECTS</h2>
  ${cv.projects.map(p => `
  <h4>${p.name}</h4>
  <p class="meta">${p.technologies.join(', ')}</p>
  <ul>${p.highlights.map(h => `<li>${h}</li>`).join('')}</ul>`).join('')}

  <h2>EDUCATION</h2>
  ${cv.education.map(edu => `<p><strong>${edu.degree}</strong>, ${edu.institution}${edu.school ? ` (${edu.school})` : ''}, ${edu.period}</p>`).join('')}

  <h2>LANGUAGES</h2>
  <p>${cv.languages.join(', ')}</p>
</body>
</html>`;

  const blob = new Blob([htmlContent], { type: 'text/html' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Ridu_Krishna.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};
