(function () {
  "use strict";

  const CHAPTERS = [
    {
      id: "01",
      number: 1,
      status: "live",
      statusLabel: "Live — 1080p Pilot",
      title: "Mental Model, Navigation & Managing Files",
      shortTitle: "Navigation & Managing Files",
      osFocus: "Shared Unix Core",
      durationLabel: "11:09",
      estimatedDuration: "11:09",
      url: "./chapters/chapter-01.html",
      poster: "./chapters/media/ch01-poster.webp",
      summary:
        "Understand what the terminal and shell are, orient yourself inside the folder tree, navigate with absolute and relative paths, inspect hidden dotfiles, create/copy/move/safely remove files, and use Tab completion and history shortcuts.",
      segments: [
        {
          id: "seg-00",
          code: "Intro",
          title: "Introduction",
          osBadge: "shared",
          startSec: 0,
          endSec: 10,
          timeLabel: "00:00",
          summary: "Meet Prof. Marcus and preview how Chapter 1 builds a clear mental model for navigating folders, files, and shortcuts.",
          commands: ["ls", "pwd"]
        },
        {
          id: "seg-01",
          code: "1.1",
          title: "What the Terminal and the Shell Actually Are",
          osBadge: "shared",
          startSec: 10,
          endSec: 73.125,
          timeLabel: "00:10",
          summary: "Separate the terminal window frame from the shell interpreter that parses your verb, flags, and targets.",
          commands: ['echo "Terminal window ready"', "date"]
        },
        {
          id: "seg-02",
          code: "1.2",
          title: "The Folder Tree & Knowing Where You Are (pwd, ~, /)",
          osBadge: "compare",
          startSec: 73.125,
          endSec: 170.875,
          timeLabel: "01:13",
          summary: "Compare /Users/<name> on macOS and /home/<name> on Ubuntu while navigating with pwd, cd ~, and cd -.",
          commands: ["pwd", "cd ~", "cd -"]
        },
        {
          id: "seg-03",
          code: "1.3",
          title: "Absolute Paths vs. Relative Paths (.., .)",
          osBadge: "shared",
          startSec: 170.875,
          endSec: 239.625,
          timeLabel: "02:51",
          summary: "Contrast full street-address paths starting with / against fast relative hops using . and .. parent shortcuts.",
          commands: ["cd notes/drafts && pwd", "cd ../../reports && pwd", "cd .."]
        },
        {
          id: "seg-04",
          code: "1.4",
          title: "Listing Files, Details & Hidden Dotfiles (ls, ls -la)",
          osBadge: "shared",
          startSec: 239.625,
          endSec: 320.292,
          timeLabel: "04:00",
          summary: "Turn on long details, human-readable sizes, and hidden configuration files starting with a leading dot.",
          commands: ["ls", "ls -lah", "ls -la configs/"]
        },
        {
          id: "seg-05",
          code: "1.5",
          title: "Creating Folders & Empty Files (mkdir -p, touch)",
          osBadge: "shared",
          startSec: 320.292,
          endSec: 394.042,
          timeLabel: "05:20",
          summary: "Build nested folder hierarchies in one command with mkdir -p and create placeholder files safely with touch.",
          commands: ["mkdir -p notes/archive-2026/q4", "touch notes/archive-2026/q4/summary.txt"]
        },
        {
          id: "seg-06",
          code: "1.6",
          title: "Copying, Moving & Renaming (cp, mv)",
          osBadge: "shared",
          startSec: 394.042,
          endSec: 479.042,
          timeLabel: "06:34",
          summary: "Duplicate files and folders with cp -r, and relocate or rename items cleanly using mv.",
          commands: [
            "cp notes/drafts/outline-v1.txt notes/drafts/outline-v2.txt",
            "mv notes/drafts/outline-v2.txt notes/archive-2026/",
            "cp -r site-preview notes/archive-2026/site-backup"
          ]
        },
        {
          id: "seg-07",
          code: "1.7",
          title: "Safe Deletion & Why There Is No Trash Bin (rm, trash)",
          osBadge: "compare",
          startSec: 479.042,
          endSec: 574.958,
          timeLabel: "07:59",
          summary: "Understand why rm bypasses Trash, use rm -i and rmdir checks, and compare macOS trash with Ubuntu gio trash.",
          commands: ["rm -i notes/drafts/scratch-pad.txt", "rmdir notes/archive-2026/q4", "rm -r notes/archive-2026"]
        },
        {
          id: "seg-08",
          code: "1.8",
          title: "Time-Saving Habits: Tab Completion, History & Shortcuts",
          osBadge: "shared",
          startSec: 574.958,
          endSec: 658.625,
          timeLabel: "09:35",
          summary: "Eliminate typos with Tab auto-completion, recall past lines via history and Ctrl+R, and steer lines with Ctrl+A/E/C/L.",
          commands: ["history | tail -n 5", "./reset-sandbox.sh"]
        },
        {
          id: "seg-09",
          code: "Outro",
          title: "Chapter Wrap-Up",
          osBadge: "shared",
          startSec: 658.625,
          endSec: 668.625,
          timeLabel: "10:59",
          summary: "Recap your Chapter 1 navigation and file-management fluency and preview Chapter 2.",
          commands: []
        }
      ]
    },
    {
      id: "02",
      number: 2,
      status: "live",
      statusLabel: "Live — 1080p",
      title: "Reading Files & Logs, Searching, Chaining Tools & Permissions",
      shortTitle: "Logs, Search, Pipes & Permissions",
      osFocus: "Shared Unix Core + sudo",
      durationLabel: "10:22",
      estimatedDuration: "10:22",
      url: "./chapters/chapter-02.html",
      poster: "./chapters/media/ch02-poster.webp",
      summary:
        "Inspect large files and live streaming logs without cluttering your screen, locate files and text patterns, chain commands together with pipes and output redirection, and decode rwx permissions and sudo.",
      segments: [
        { id: "ch02-00", code: "Intro", title: "Introduction", osBadge: "shared", timeLabel: "00:00", startSec: 0, endSec: 10 },
        { id: "ch02-01", code: "2.1", title: "Reading Short & Long Files (cat, less, head, tail)", osBadge: "shared", timeLabel: "00:10", startSec: 10, endSec: 114.792 },
        { id: "ch02-02", code: "2.2", title: "Watching Live Streaming Logs (tail -f)", osBadge: "shared", timeLabel: "01:55", startSec: 114.792, endSec: 187.708 },
        { id: "ch02-03", code: "2.3", title: "Finding Files by Name & Wildcards (find, *, ?)", osBadge: "shared", timeLabel: "03:08", startSec: 187.708, endSec: 268.875 },
        { id: "ch02-04", code: "2.4", title: "Searching Text Inside Files (grep, grep -rn)", osBadge: "shared", timeLabel: "04:29", startSec: 268.875, endSec: 356.458 },
        { id: "ch02-05", code: "2.5", title: "Chaining Tools with Pipes (|) & Saving Output (>, >>)", osBadge: "shared", timeLabel: "05:56", startSec: 356.458, endSec: 439.458 },
        { id: "ch02-06", code: "2.6", title: "Plain-English File Permissions & chmod +x", osBadge: "shared", timeLabel: "07:19", startSec: 439.458, endSec: 531.417 },
        { id: "ch02-07", code: "2.7", title: "Administrator Privileges (sudo) — When and Why", osBadge: "shared", timeLabel: "08:51", startSec: 531.417, endSec: 612.208 },
        { id: "ch02-08", code: "Outro", title: "Chapter Wrap-Up", osBadge: "shared", timeLabel: "10:12", startSec: 612.208, endSec: 622.208 }
      ]
    },
    {
      id: "03",
      number: 3,
      status: "live",
      statusLabel: "Live — 1080p",
      title: "macOS vs. Ubuntu — Where They Actually Differ",
      shortTitle: "macOS vs. Ubuntu Differences",
      osFocus: "Side-by-Side Comparison",
      durationLabel: "07:55",
      estimatedDuration: "07:55",
      url: "./chapters/chapter-03.html",
      poster: "./chapters/media/ch03-poster.webp",
      summary:
        "Demystify the 5% of daily terminal work where macOS and Ubuntu diverge: zsh vs. bash, startup profiles, PATH and environment variables, Homebrew vs. apt, macOS Finder/clipboard helpers, and Ubuntu systemd services.",
      segments: [
        { id: "ch03-00", code: "Intro", title: "Introduction", osBadge: "compare", timeLabel: "00:00", startSec: 0, endSec: 10 },
        { id: "ch03-01", code: "3.1", title: "Default Shells: zsh on macOS vs. bash on Ubuntu", osBadge: "compare", timeLabel: "00:10", startSec: 10, endSec: 74.667 },
        { id: "ch03-02", code: "3.2", title: "Startup Profiles (~/.zshrc vs. ~/.bashrc & ~/.profile)", osBadge: "compare", timeLabel: "01:15", startSec: 74.667, endSec: 151.292 },
        { id: "ch03-03", code: "3.3", title: "Environment Variables & PATH (which, export)", osBadge: "compare", timeLabel: "02:31", startSec: 151.292, endSec: 227.208 },
        { id: "ch03-04", code: "3.4", title: "Installing Software: Homebrew (brew) vs. apt", osBadge: "compare", timeLabel: "03:47", startSec: 227.208, endSec: 306.292 },
        { id: "ch03-05", code: "3.5", title: "macOS Finder & Clipboard Conveniences (open, pbcopy, pbpaste)", osBadge: "macos", timeLabel: "05:06", startSec: 306.292, endSec: 370.792 },
        { id: "ch03-06", code: "3.6", title: "Ubuntu Background Services & Logs (systemctl, journalctl)", osBadge: "ubuntu", timeLabel: "06:11", startSec: 370.792, endSec: 464.583 },
        { id: "ch03-07", code: "Outro", title: "Chapter Wrap-Up", osBadge: "compare", timeLabel: "07:45", startSec: 464.583, endSec: 474.583 }
      ]
    },
    {
      id: "04",
      number: 4,
      status: "live",
      statusLabel: "Live — 1080p",
      title: "Working Across Your Mac & Ubuntu Workstation + System Control",
      shortTitle: "SSH, rsync, tmux & System Health",
      osFocus: "Cross-Machine Workflow",
      durationLabel: "08:06",
      estimatedDuration: "08:06",
      url: "./chapters/chapter-04.html",
      poster: "./chapters/media/ch04-poster.webp",
      summary:
        "Connect your Mac and Ubuntu machine into one smooth workflow: encrypted SSH logins, fast rsync folder syncing, persistent tmux sessions, CPU/RAM/disk/NVIDIA GPU checks, safe process stopping, and port inspection.",
      segments: [
        { id: "ch04-00", code: "Intro", title: "Introduction", osBadge: "shared", timeLabel: "00:00", startSec: 0, endSec: 10 },
        { id: "ch04-01", code: "4.1", title: "Secure Remote Login with ssh & Host Aliases", osBadge: "shared", timeLabel: "00:10", startSec: 10, endSec: 92.125 },
        { id: "ch04-02", code: "4.2", title: "Transferring Files Back & Forth (scp & rsync)", osBadge: "shared", timeLabel: "01:32", startSec: 92.125, endSec: 172.792 },
        { id: "ch04-03", code: "4.3", title: "Keeping Long Tasks Alive Across Disconnects (tmux)", osBadge: "shared", timeLabel: "02:53", startSec: 172.792, endSec: 219.083 },
        { id: "ch04-04", code: "4.4", title: "Monitoring CPU, Memory, Disk & NVIDIA GPU (nvidia-smi)", osBadge: "compare", timeLabel: "03:39", startSec: 219.083, endSec: 324.75 },
        { id: "ch04-05", code: "4.5", title: "Finding & Stopping Runaway Processes Safely (ps, kill)", osBadge: "shared", timeLabel: "05:25", startSec: 324.75, endSec: 405.375 },
        { id: "ch04-06", code: "4.6", title: "Quick Network & Port Checks (lsof, ss, curl)", osBadge: "compare", timeLabel: "06:45", startSec: 405.375, endSec: 475.5 },
        { id: "ch04-07", code: "Outro", title: "Chapter Wrap-Up", osBadge: "shared", timeLabel: "07:56", startSec: 475.5, endSec: 485.5 }
      ]
    },
    {
      id: "05",
      number: 5,
      status: "live",
      statusLabel: "Live — 1080p",
      title: "Interacting with GitHub from the CLI",
      shortTitle: "Git & GitHub CLI Workflow",
      osFocus: "Shared Git & gh CLI",
      durationLabel: "05:58",
      estimatedDuration: "05:58",
      url: "./chapters/chapter-05.html",
      poster: "./chapters/media/ch05-poster.webp",
      summary:
        "Separate local Git snapshots from remote GitHub repositories, authenticate cleanly with gh auth and SSH keys, master status/add/commit/push/pull, test changes safely on branches with non-destructive rollbacks, and check GitHub Pages.",
      segments: [
        { id: "ch05-00", code: "Intro", title: "Introduction", osBadge: "shared", timeLabel: "00:00", startSec: 0, endSec: 10 },
        { id: "ch05-01", code: "5.1", title: "Local Version Tracking vs. GitHub Mental Model", osBadge: "shared", timeLabel: "00:10", startSec: 10, endSec: 81.5 },
        { id: "ch05-02", code: "5.2", title: "Clean Authentication (gh auth & SSH Keys)", osBadge: "shared", timeLabel: "01:22", startSec: 81.5, endSec: 145.083 },
        { id: "ch05-03", code: "5.3", title: "Everyday Status, Save, Push & Pull Workflow", osBadge: "shared", timeLabel: "02:25", startSec: 145.083, endSec: 219.792 },
        { id: "ch05-04", code: "5.4", title: "Branches, Diffs & Safe Rollbacks (restore, revert)", osBadge: "shared", timeLabel: "03:40", startSec: 219.792, endSec: 287.417 },
        { id: "ch05-05", code: "5.5", title: "Publishing & Checking GitHub Pages from the CLI", osBadge: "shared", timeLabel: "04:47", startSec: 287.417, endSec: 348.125 },
        { id: "ch05-06", code: "Outro", title: "Chapter Wrap-Up", osBadge: "shared", timeLabel: "05:48", startSec: 348.125, endSec: 358.125 }
      ]
    },
    {
      id: "06",
      number: 6,
      status: "live",
      statusLabel: "Live — 1080p",
      title: "Interacting with Cloudflare from the CLI",
      shortTitle: "Cloudflare Tunnels, Wrangler & DNS",
      osFocus: "Shared Edge & Tunnels",
      durationLabel: "05:18",
      estimatedDuration: "05:18",
      url: "./chapters/chapter-06.html",
      poster: "./chapters/media/ch06-poster.webp",
      summary:
        "See how Cloudflare acts as a global front desk, expose local Mac or Ubuntu servers safely without opening router ports via cloudflared Tunnels, deploy static sites with Wrangler, tail live edge logs, and verify DNS and cache headers.",
      segments: [
        { id: "ch06-00", code: "Intro", title: "Introduction", osBadge: "shared", timeLabel: "00:00", startSec: 0, endSec: 10 },
        { id: "ch06-01", code: "6.1", title: "DNS & Edge Network Mental Model", osBadge: "shared", timeLabel: "00:10", startSec: 10, endSec: 62.833 },
        { id: "ch06-02", code: "6.2", title: "Connecting Local Mac & Ubuntu Servers Safely (cloudflared)", osBadge: "compare", timeLabel: "01:03", startSec: 62.833, endSec: 135.5 },
        { id: "ch06-03", code: "6.3", title: "Deploying Static Sites & Edge Projects (wrangler)", osBadge: "shared", timeLabel: "02:16", startSec: 135.5, endSec: 192.667 },
        { id: "ch06-04", code: "6.4", title: "Checking Live Tunnel Health & Edge Logs", osBadge: "shared", timeLabel: "03:13", startSec: 192.667, endSec: 246.958 },
        { id: "ch06-05", code: "6.5", title: "Basic DNS & Cache Checks (dig, curl -I, Cache Purge)", osBadge: "shared", timeLabel: "04:07", startSec: 246.958, endSec: 308.125 },
        { id: "ch06-06", code: "Outro", title: "Chapter Wrap-Up", osBadge: "shared", timeLabel: "05:08", startSec: 308.125, endSec: 318.125 }
      ]
    }
  ];

  const QUICK_REF_COMMANDS = [
    // Chapter 1
    {
      id: "qr-01",
      chapter: 1,
      section: "1.1",
      task: "Print a confirmation line and current local time",
      scope: "shared",
      macosCmd: 'echo "Terminal window ready" && date',
      ubuntuCmd: 'echo "Terminal window ready" && date',
      notes: "Confirms the shell executes one instruction and prints text back.",
      timestampSec: 10
    },
    {
      id: "qr-02",
      chapter: 1,
      section: "1.2",
      task: "Show current working folder path",
      scope: "shared",
      macosCmd: "pwd",
      ubuntuCmd: "pwd",
      notes: "Prints /Users/<name>/... on macOS or /home/<name>/... on Ubuntu.",
      timestampSec: 73
    },
    {
      id: "qr-03",
      chapter: 1,
      section: "1.2",
      task: "Jump to personal home folder and toggle back",
      scope: "compare",
      macosCmd: "cd ~ && cd -",
      ubuntuCmd: "cd ~ && cd -",
      notes: "~ expands to /Users/<user> on macOS and /home/<user> on Ubuntu.",
      timestampSec: 73
    },
    {
      id: "qr-04",
      chapter: 1,
      section: "1.3",
      task: "Navigate up two folders and into a sibling folder",
      scope: "shared",
      macosCmd: "cd ../../reports",
      ubuntuCmd: "cd ../../reports",
      notes: "Each .. climbs one parent folder toward root (/).",
      timestampSec: 171
    },
    {
      id: "qr-05",
      chapter: 1,
      section: "1.4",
      task: "List all files including hidden dotfiles and human sizes",
      scope: "shared",
      macosCmd: "ls -lah",
      ubuntuCmd: "ls -lah",
      notes: "Reveals dotfiles like .lab_env alongside permissions and byte sizes.",
      timestampSec: 240
    },
    {
      id: "qr-06",
      chapter: 1,
      section: "1.5",
      task: "Create nested folders and an empty placeholder file",
      scope: "shared",
      macosCmd: "mkdir -p notes/archive-2026/q4 && touch notes/archive-2026/q4/summary.txt",
      ubuntuCmd: "mkdir -p notes/archive-2026/q4 && touch notes/archive-2026/q4/summary.txt",
      notes: "-p creates missing intermediate folders without error.",
      timestampSec: 320
    },
    {
      id: "qr-07",
      chapter: 1,
      section: "1.6",
      task: "Copy a file, copy a folder, and move or rename an item",
      scope: "shared",
      macosCmd: "cp -i notes/drafts/outline-v1.txt notes/drafts/outline-v2.txt",
      ubuntuCmd: "cp -i notes/drafts/outline-v1.txt notes/drafts/outline-v2.txt",
      notes: "Use cp -r for folders; mv moves or renames; -i asks before overwriting.",
      timestampSec: 394
    },
    {
      id: "qr-08",
      chapter: 1,
      section: "1.7",
      task: "Prompt before deleting a file or move safely to OS Trash",
      scope: "compare",
      macosCmd: "rm -i notes/drafts/scratch-pad.txt   # or: trash <file>",
      ubuntuCmd: "rm -i notes/drafts/scratch-pad.txt   # or: gio trash <file>",
      notes: "Standard rm has no Trash bin; rmdir removes empty folders only.",
      timestampSec: 479
    },
    {
      id: "qr-09",
      chapter: 1,
      section: "1.8",
      task: "View recent command history",
      scope: "shared",
      macosCmd: "history | tail -n 10",
      ubuntuCmd: "history | tail -n 10",
      notes: "Also use Tab to autocomplete paths and Ctrl+R to search past commands.",
      timestampSec: 575
    },
    // Chapter 2
    {
      id: "qr-10",
      chapter: 2,
      section: "2.1",
      task: "Inspect short configs, CSV headers, or long log files",
      scope: "shared",
      macosCmd: "head -n 5 reports/2026-q3-summary.csv && less logs/studio-web.log",
      ubuntuCmd: "head -n 5 reports/2026-q3-summary.csv && less logs/studio-web.log",
      notes: "Inside less, press Space to page down, /word to search, q to quit.",
      timestampSec: 10
    },
    {
      id: "qr-11",
      chapter: 2,
      section: "2.2",
      task: "Watch new log lines arrive live in real time",
      scope: "shared",
      macosCmd: "tail -f logs/live-events.log",
      ubuntuCmd: "tail -f logs/live-events.log",
      notes: "Press Ctrl+C to stop following the log without modifying the file.",
      timestampSec: 115
    },
    {
      id: "qr-12",
      chapter: 2,
      section: "2.3",
      task: "Find files by pattern across nested folders",
      scope: "shared",
      macosCmd: 'find . -iname "*notes*"',
      ubuntuCmd: 'find . -iname "*notes*"',
      notes: "Quote wildcard patterns so find evaluates every subfolder itself.",
      timestampSec: 188
    },
    {
      id: "qr-13",
      chapter: 2,
      section: "2.4",
      task: "Search text recursively inside files with line numbers",
      scope: "shared",
      macosCmd: 'grep -rni "8840" notes/ configs/ logs/',
      ubuntuCmd: 'grep -rni "8840" notes/ configs/ logs/',
      notes: "-r searches folders recursively, -n shows line numbers, -i ignores case.",
      timestampSec: 269
    },
    {
      id: "qr-14",
      chapter: 2,
      section: "2.5",
      task: "Pipe filtered output to sort and save to a file",
      scope: "shared",
      macosCmd: 'grep "ERROR" logs/studio-web.log | sort > reports/errors-found.txt',
      ubuntuCmd: 'grep "ERROR" logs/studio-web.log | sort > reports/errors-found.txt',
      notes: "> overwrites target file; >> appends cleanly to the end.",
      timestampSec: 356
    },
    {
      id: "qr-15",
      chapter: 2,
      section: "2.6",
      task: "Make a shell script executable",
      scope: "shared",
      macosCmd: "chmod +x scripts/hello-check.sh",
      ubuntuCmd: "chmod +x scripts/hello-check.sh",
      notes: "Turns -rw-r--r-- (644) into -rwxr-xr-x (755) so ./scripts/hello-check.sh runs.",
      timestampSec: 439
    },
    {
      id: "qr-16",
      chapter: 2,
      section: "2.7",
      task: "Check current user identity before using sudo",
      scope: "shared",
      macosCmd: "whoami && id",
      ubuntuCmd: "whoami && id",
      notes: "Reserve sudo strictly for system directories and Ubuntu apt upgrades.",
      timestampSec: 531
    },
    // Chapter 3
    {
      id: "qr-17",
      chapter: 3,
      section: "3.1",
      task: "Inspect active default shell and colored directory output",
      scope: "compare",
      macosCmd: "echo $SHELL && ls -G",
      ubuntuCmd: "echo $SHELL && ls --color=auto",
      notes: "macOS defaults to /bin/zsh (BSD ls -G); Ubuntu defaults to /bin/bash (GNU ls --color).",
      timestampSec: 10
    },
    {
      id: "qr-18",
      chapter: 3,
      section: "3.2",
      task: "Reload shell startup configuration without restarting",
      scope: "compare",
      macosCmd: "source ~/.zshrc",
      ubuntuCmd: "source ~/.bashrc",
      notes: "Safe sandbox drill: source configs/shell-profile-snippet.txt",
      timestampSec: 75
    },
    {
      id: "qr-19",
      chapter: 3,
      section: "3.3",
      task: "Display PATH folders one per line and locate an executable",
      scope: "compare",
      macosCmd: 'echo "$PATH" | tr ":" "\\n" && which python3',
      ubuntuCmd: 'echo "$PATH" | tr ":" "\\n" && which python3',
      notes: "Apple Silicon Homebrew tools live in /opt/homebrew/bin; Ubuntu apt tools live in /usr/bin.",
      timestampSec: 151
    },
    {
      id: "qr-20",
      chapter: 3,
      section: "3.4",
      task: "Search and install CLI software packages",
      scope: "compare",
      macosCmd: "brew search jq && brew install jq",
      ubuntuCmd: "apt-cache search jq && sudo apt update && sudo apt install jq",
      notes: "Never prefix brew with sudo; Ubuntu apt uses sudo for installs and upgrades.",
      timestampSec: 227
    },
    {
      id: "qr-21",
      chapter: 3,
      section: "3.5",
      task: "Open current folder in Finder and copy command output to clipboard",
      scope: "macos",
      macosCmd: 'open . && grep "ERROR" logs/studio-web.log | pbcopy',
      ubuntuCmd: "xdg-open .   # clipboard via xclip or wl-copy on desktop",
      notes: "open, pbcopy, and pbpaste are built into every Mac out of the box.",
      timestampSec: 306
    },
    {
      id: "qr-22",
      chapter: 3,
      section: "3.6",
      task: "Inspect a background service status and recent systemd logs",
      scope: "ubuntu",
      macosCmd: "launchctl list | head -n 12   # macOS uses launchd",
      ubuntuCmd: "systemctl status ssh && journalctl -u ssh -n 10 --no-pager",
      notes: "Ubuntu manages persistent daemons via systemd units and structured journalctl logs.",
      timestampSec: 371
    },
    // Chapter 4
    {
      id: "qr-23",
      chapter: 4,
      section: "4.1",
      task: "Open an encrypted remote shell on another workstation",
      scope: "shared",
      macosCmd: "ssh <user>@<ubuntu-ip>",
      ubuntuCmd: "ssh <user>@<remote-ip>",
      notes: "Define shortcuts in ~/.ssh/config; type exit to close the remote session.",
      timestampSec: 10
    },
    {
      id: "qr-24",
      chapter: 4,
      section: "4.2",
      task: "Preview and sync a folder incrementally across machines",
      scope: "shared",
      macosCmd: "rsync -avz --dry-run site-preview/ <host>:~/Tutorials/cli-lab-sandbox/site-preview/",
      ubuntuCmd: "rsync -avz --dry-run site-preview/ <host>:~/Tutorials/cli-lab-sandbox/site-preview/",
      notes: "Remove --dry-run once verified to copy only changed bytes.",
      timestampSec: 92
    },
    {
      id: "qr-25",
      chapter: 4,
      section: "4.3",
      task: "Run a persistent task in tmux across disconnects",
      scope: "shared",
      macosCmd: "tmux new -s lab-watch   # detach: Ctrl+B then D; reattach: tmux attach -t lab-watch",
      ubuntuCmd: "tmux new -s lab-watch   # detach: Ctrl+B then D; reattach: tmux attach -t lab-watch",
      notes: "Jobs inside tmux continue running even if Wi-Fi drops or SSH closes.",
      timestampSec: 173
    },
    {
      id: "qr-26",
      chapter: 4,
      section: "4.4",
      task: "Inspect disk usage, RAM pressure, and NVIDIA GPU utilization",
      scope: "compare",
      macosCmd: "df -h . && du -sh * && top -l 1 | head -n 10",
      ubuntuCmd: "df -h . && du -sh * && free -h && nvidia-smi",
      notes: "free -h and nvidia-smi provide instant RAM and VRAM telemetry on Ubuntu workstations.",
      timestampSec: 219
    },
    {
      id: "qr-27",
      chapter: 4,
      section: "4.5",
      task: "Find a running process PID and stop it politely",
      scope: "shared",
      macosCmd: "pgrep -fl slow-worker && kill <PID>",
      ubuntuCmd: "pgrep -fl slow-worker && kill <PID>",
      notes: "kill sends polite SIGTERM first; reserve kill -9 strictly for frozen processes.",
      timestampSec: 325
    },
    {
      id: "qr-28",
      chapter: 4,
      section: "4.6",
      task: "Check which program owns a local port and test HTTP headers",
      scope: "compare",
      macosCmd: "lsof -i :8840 && curl -I http://127.0.0.1:8840",
      ubuntuCmd: "ss -tulpn | grep 8840 && curl -I http://127.0.0.1:8840",
      notes: "lsof -i :<port> also works on Ubuntu when installed; ss is built into Ubuntu.",
      timestampSec: 405
    },
    // Chapter 5
    {
      id: "qr-29",
      chapter: 5,
      section: "5.2",
      task: "Verify GitHub CLI authentication and SSH handshake",
      scope: "shared",
      macosCmd: "gh auth status && ssh -T git@github.com",
      ubuntuCmd: "gh auth status && ssh -T git@github.com",
      notes: "Install gh via brew install gh (macOS) or sudo apt install gh (Ubuntu).",
      timestampSec: 82
    },
    {
      id: "qr-30",
      chapter: 5,
      section: "5.3",
      task: "Stage, commit, and push local changes to remote",
      scope: "shared",
      macosCmd: 'git status && git add checklist.md && git commit -m "Update checklist" && git push origin main',
      ubuntuCmd: 'git status && git add checklist.md && git commit -m "Update checklist" && git push origin main',
      notes: "Run git pull origin main before starting work on another workstation.",
      timestampSec: 145
    },
    {
      id: "qr-31",
      chapter: 5,
      section: "5.4",
      task: "Create a feature branch, inspect diffs, or revert safely",
      scope: "shared",
      macosCmd: "git switch -c feature/footer-update && git diff && git revert --no-edit HEAD",
      ubuntuCmd: "git switch -c feature/footer-update && git diff && git revert --no-edit HEAD",
      notes: "git revert creates a clean undo commit without rewriting shared history.",
      timestampSec: 220
    },
    {
      id: "qr-32",
      chapter: 5,
      section: "5.5",
      task: "Check GitHub Pages status and workflow runs from CLI",
      scope: "shared",
      macosCmd: "gh run list && gh api repos/{owner}/{repo}/pages",
      ubuntuCmd: "gh run list && gh api repos/{owner}/{repo}/pages",
      notes: "Verify live deployment headers afterward using curl -I <pages-url>.",
      timestampSec: 287
    },
    // Chapter 6
    {
      id: "qr-33",
      chapter: 6,
      section: "6.2",
      task: "Validate Cloudflare Tunnel ingress rules locally before running",
      scope: "compare",
      macosCmd: "cloudflared tunnel ingress validate --config configs/tunnel-config.yml",
      ubuntuCmd: "cloudflared tunnel ingress validate --config configs/tunnel-config.yml && systemctl status cloudflared",
      notes: "Always end ingress rules with a catch-all http_status:404; macOS uses brew install cloudflared.",
      timestampSec: 63
    },
    {
      id: "qr-34",
      chapter: 6,
      section: "6.3",
      task: "Deploy a static folder to Cloudflare Pages via Wrangler",
      scope: "shared",
      macosCmd: "npx wrangler pages deploy site-preview --project-name=harbor-studio-preview",
      ubuntuCmd: "npx wrangler pages deploy site-preview --project-name=harbor-studio-preview",
      notes: "Run wrangler whoami first to confirm authenticated Cloudflare account.",
      timestampSec: 136
    },
    {
      id: "qr-35",
      chapter: 6,
      section: "6.4",
      task: "Inspect active tunnels and stream live edge logs",
      scope: "shared",
      macosCmd: "cloudflared tunnel list && wrangler tail",
      ubuntuCmd: "cloudflared tunnel list && wrangler tail",
      notes: "Pair with local tail -n 5 logs/studio-web.log to isolate edge vs. origin issues.",
      timestampSec: 193
    },
    {
      id: "qr-36",
      chapter: 6,
      section: "6.5",
      task: "Check DNS answers and Cloudflare edge cache headers",
      scope: "shared",
      macosCmd: 'dig +short cloudflare.com && curl -sI https://cloudflare.com | grep -iE "http/|server:|cf-cache-status:|cf-ray:"',
      ubuntuCmd: 'dig +short cloudflare.com && curl -sI https://cloudflare.com | grep -iE "http/|server:|cf-cache-status:|cf-ray:"',
      notes: "Separates DNS propagation from cf-cache-status (HIT/MISS/DYNAMIC) in seconds.",
      timestampSec: 247
    }
  ];

  window.SERIES_DATA = {
    chapters: CHAPTERS,
    quickRef: QUICK_REF_COMMANDS
  };
})();
