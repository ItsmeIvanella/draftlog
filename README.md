# draftlog

A private writer's log that lives in your terminal. Built by Vanechkinn.

## Features

- `write` — save a dated entry to your local log
- `read` — read all entries, newest first
- `read 10` — read last 10 entries
- `search` — find entries by keyword

## Setup

**1. Clone the repo**
git clone https://github.com/ItsmeIvanella/draftlog.git
cd draftlog
npm install

**2. Run draftlog**
draftlog write "today was a good day"
draftlog read
draftlog read 10
draftlog search "grandmother"

## Privacy
Your entries are saved locally to ~/.draftlog.txt on your device. They are never uploaded anywhere.

## Built with
- Node.js
- No API needed — fully offline

## Author
Vanechkinn — itsmeivanella.github.io
