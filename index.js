#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const os = require('os');

const LOG_FILE = path.join(os.homedir(), '.draftlog.txt');

const args = process.argv.slice(2);
const command = args[0];

function getTimestamp() {
  const now = new Date();
  return now.toLocaleString('en-PH', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Asia/Manila'
  });
}

function writeEntry(text) {
  const timestamp = getTimestamp();
  const entry = `\n[${timestamp}]\n${text}\n${'─'.repeat(40)}`;
  fs.appendFileSync(LOG_FILE, entry + '\n');
  console.log(`\nSaved. [${timestamp}]\n`);
}

function readEntries(limit) {
  if (!fs.existsSync(LOG_FILE)) {
    console.log('\nNo entries yet. Start writing with: draftlog write "your thought"\n');
    return;
  }
  const content = fs.readFileSync(LOG_FILE, 'utf8');
  const entries = content.split('─'.repeat(40)).filter(e => e.trim());
  const limited = limit ? entries.slice(-parseInt(limit)) : entries;
  console.log('\n' + '─'.repeat(40));
  limited.reverse().forEach(e => {
    console.log(e.trim());
    console.log('─'.repeat(40));
  });
}

function searchEntries(keyword) {
  if (!fs.existsSync(LOG_FILE)) {
    console.log('\nNo entries yet.\n');
    return;
  }
  const content = fs.readFileSync(LOG_FILE, 'utf8');
  const entries = content.split('─'.repeat(40)).filter(e => e.trim());
  const matches = entries.filter(e => e.toLowerCase().includes(keyword.toLowerCase()));
  if (matches.length === 0) {
    console.log(`\nNo entries found containing "${keyword}"\n`);
    return;
  }
  console.log(`\nFound ${matches.length} entry/entries containing "${keyword}":\n`);
  console.log('─'.repeat(40));
  matches.reverse().forEach(e => {
    console.log(e.trim());
    console.log('─'.repeat(40));
  });
}

if (!command) {
  console.log('\ndraftlog — a private writer\'s log\n');
  console.log('Commands:');
  console.log('  draftlog write "your thought here"');
  console.log('  draftlog read');
  console.log('  draftlog read 10');
  console.log('  draftlog search "keyword"\n');
  process.exit(0);
}

if (command === 'write') {
  const text = args.slice(1).join(' ');
  if (!text) { console.log('Usage: draftlog write "your thought"'); process.exit(1); }
  writeEntry(text);
} else if (command === 'read') {
  readEntries(args[1]);
} else if (command === 'search') {
  const keyword = args.slice(1).join(' ');
  if (!keyword) { console.log('Usage: draftlog search "keyword"'); process.exit(1); }
  searchEntries(keyword);
} else {
  console.log(`Unknown command: ${command}`);
}
