// State Management & Mock Dataset for Heart and Paw Ticketing (v2)
const state = {
  currentUser: 'sarah',
  users: {
    sarah: { name: 'Sarah Agent', role: 'Tier 2 IT Support Specialist', hrAccess: false },
    claire: { name: 'Claire HR', role: 'HR & Payroll Lead - Restricted Specialist', hrAccess: true },
    dan: { name: 'Dan Support', role: 'General Tier 1 Agent', hrAccess: false },
    elena: { name: 'Elena Admin', role: 'Service Desk Administrator', hrAccess: true }
  },
  currentScreen: 'screen-ticket-queues',
  activeTicketId: 'TKT-1082',
  activeQueueFilter: 'all',
  composerMode: 'public',
  searchQuery: '',
  densityMode: 'comfortable', // 'comfortable' | 'compact'
  advancedFilters: {
    priority: 'all',
    dept: 'all',
    status: 'all',
    sla: 'all'
  },
  tickets: [
    {
      id: 'TKT-1082',
      subject: 'Exam Room 3 terminal fails to boot',
      requester: 'Dr. Emily Stone',
      clinic: 'Clinic 104 - Center City',
      department: 'Operations Support',
      group: 'IT Support',
      agent: 'Sarah Agent',
      priority: 'Urgent',
      status: 'Open',
      workflow: 'Requester Responded',
      slaDueText: 'Due in 1h 45m',
      slaState: 'warning',
      slaBreached: false,
      createdET: 'Today, 08:30 AM ET',
      lastModified: '10:00 AM ET',
      restricted: false,
      timeline: [
        {
          id: 1,
          author: 'Dr. Emily Stone',
          role: 'Lead Veterinarian',
          time: 'Today, 08:30 AM ET',
          type: 'requester',
          text: 'The primary monitor and workstation remain unresponsive after morning startup sequence.',
          attachment: 'system_error_log.txt'
        }
      ]
    },
    {
      id: 'TKT-1077',
      subject: 'VetCheck digital imaging sensor recalibration error',
      requester: 'Nurse Mark Davies',
      clinic: 'Clinic 102 - Cherry Hill',
      department: 'Veterinary Surgery',
      group: 'Tier 2 Escalations',
      agent: 'Unassigned',
      priority: 'Urgent',
      status: 'Open',
      workflow: 'New',
      slaDueText: 'Due in 45m',
      slaState: 'warning',
      slaBreached: false,
      createdET: 'Today, 09:15 AM ET',
      lastModified: '09:15 AM ET',
      restricted: false,
      timeline: []
    },
    {
      id: 'TKT-1055',
      subject: 'FMLA Leave & confidential health documentation',
      requester: 'Dr. Gregory Vance',
      clinic: 'Clinic 108 - Glen Mills',
      department: 'Human Resources (Restricted)',
      group: 'Human Resources (Restricted)',
      agent: 'Claire HR',
      priority: 'High',
      status: 'Open',
      workflow: 'New',
      slaDueText: 'Due in 4h 00m',
      slaState: 'safe',
      slaBreached: false,
      createdET: 'Yesterday, 04:30 PM ET',
      lastModified: 'Yesterday, 04:30 PM ET',
      restricted: true,
      timeline: [
        {
          id: 101,
          author: 'Dr. Gregory Vance',
          role: 'Veterinary Surgeon',
          time: 'Yesterday, 04:30 PM ET',
          type: 'requester',
          text: 'Submitting formal medical documentation for approved surgical recovery leave.',
          attachment: 'medical_fmla_affidavit.pdf'
        }
      ]
    },
    {
      id: 'TKT-1040',
      subject: 'Lab barcode scanner offline in triage bay',
      requester: 'Tech Samantha Reed',
      clinic: 'Clinic 104 - Center City',
      department: 'Operations Support',
      group: 'IT Support',
      agent: 'Sarah Agent',
      priority: 'Urgent',
      status: 'Open',
      workflow: 'New',
      slaDueText: 'Breached by 1m',
      slaState: 'breached',
      slaBreached: true,
      createdET: 'Today, 08:00 AM ET',
      lastModified: '10:01 AM ET',
      restricted: false,
      timeline: []
    },
    {
      id: 'TKT-1090',
      subject: 'Ultrasound workstation video output jitter',
      requester: 'Dr. Alan Harper',
      clinic: 'Clinic 106 - King of Prussia',
      department: 'Diagnostics & Imaging',
      group: 'IT Support',
      agent: 'Unassigned',
      priority: 'Urgent',
      status: 'Open',
      workflow: 'New',
      slaDueText: 'Due Mon 9:30 AM ET',
      slaState: 'safe',
      slaBreached: false,
      createdET: 'Fri 5:30 PM ET',
      lastModified: 'Fri 5:30 PM ET',
      restricted: false,
      timeline: []
    }
  ],
  adminGroups: [
    { name: 'Payroll Inquiries', restricted: true, autoAssign: true, members: ['Paul Payroll', 'Nina Benefits'], observer: 'Elena Admin' },
    { name: 'Human Resources (Restricted)', restricted: true, autoAssign: true, members: ['Claire HR', 'Paul Payroll'], observer: 'Elena Admin' },
    { name: 'IT Support', restricted: false, autoAssign: true, members: ['Sarah Agent', 'Marcus Vance', 'Alex Dev'], observer: 'None' },
    { name: 'Tier 2 Escalations', restricted: false, autoAssign: true, members: ['Sarah Agent', 'Marcus Vance'], observer: 'None' },
    { name: 'Clinical Equipment', restricted: false, autoAssign: false, members: ['David Tech'], observer: 'None' },
    { name: 'Veterinary Software Support', restricted: false, autoAssign: true, members: ['Marcus Vance'], observer: 'None' },
    { name: 'Facilities & Logistics', restricted: false, autoAssign: false, members: ['Operations Desk'], observer: 'None' },
    { name: 'Pharmacy Dispensing IT', restricted: false, autoAssign: false, members: ['Sarah Agent'], observer: 'None' },
    { name: 'Laboratory Diagnostics', restricted: false, autoAssign: false, members: ['Marcus Vance'], observer: 'None' },
    { name: 'Telehealth Support', restricted: false, autoAssign: true, members: ['Alex Dev'], observer: 'None' },
    { name: 'Billing & Insurance', restricted: false, autoAssign: true, members: ['Nina Benefits'], observer: 'None' },
    { name: 'Procurement Services', restricted: false, autoAssign: false, members: ['David Tech'], observer: 'None' },
    { name: 'Executive Operations', restricted: true, autoAssign: false, members: ['Elena Admin'], observer: 'None' },
    { name: 'Clinic Onboarding Desk', restricted: false, autoAssign: true, members: ['Sarah Agent', 'Alex Dev'], observer: 'None' }
  ]
};

// Announce status to screen readers
function announceLive(message) {
  const announcer = document.getElementById('sr-announcer');
  if (announcer) {
    announcer.textContent = message;
  }
}

// Toast Notification Helper with Icons
function showToast(text, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `px-4 py-2.5 rounded-lg text-white font-medium text-xs shadow-lg flex items-center gap-2 transform transition-all duration-300 pointer-events-auto ${
    type === 'error' ? 'bg-rose-700' : type === 'warning' ? 'bg-amber-600' : 'bg-teal-700'
  }`;
  
  const iconSvg = type === 'error'
    ? '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
    : type === 'warning'
    ? '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>'
    : '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>';

  toast.innerHTML = `${iconSvg}<span>${text}</span>`;
  container.appendChild(toast);
  announceLive(text);
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

// Screen Switcher
function navigateTo(screenId) {
  if (screenId === 'screen-ticket-detail') {
    const tkt = state.tickets.find(t => t.id === state.activeTicketId);
    if (tkt && tkt.restricted && !state.users[state.currentUser].hrAccess) {
      document.querySelectorAll('.screen-view').forEach(s => s.classList.add('hidden'));
      document.getElementById('screen-forbidden').classList.remove('hidden');
      state.currentScreen = 'screen-forbidden';
      return;
    }
  }

  document.querySelectorAll('.screen-view').forEach(s => s.classList.add('hidden'));
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.remove('hidden');
    state.currentScreen = screenId;
  }

  document.querySelectorAll('.nav-btn').forEach(btn => {
    if (btn.getAttribute('data-target') === screenId) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  if (screenId === 'screen-ticket-queues') {
    renderQueueTable();
  } else if (screenId === 'screen-ticket-detail') {
    renderTicketDetail();
  } else if (screenId === 'screen-admin-groups-routing') {
    renderAdminGroups();
  }
}

// Dual-Sensory SLA Escalation Badge Generator (Icon + Text per WCAG 2.2 AA)
function renderSlaBadge(tkt) {
  if (tkt.slaBreached || tkt.slaDueText.toLowerCase().includes('breached')) {
    return `
      <span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded font-mono text-xs font-bold sla-badge-breached">
        <svg class="w-3.5 h-3.5 text-rose-700 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
        <span>${tkt.slaDueText}</span>
      </span>
    `;
  }
  if (tkt.slaDueText.includes('Due in') && (tkt.slaDueText.includes('m') || tkt.slaDueText.includes('1h'))) {
    return `
      <span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded font-mono text-xs font-bold sla-badge-warning">
        <svg class="w-3.5 h-3.5 text-amber-700 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        <span>${tkt.slaDueText}</span>
      </span>
    `;
  }
  return `
    <span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded font-mono text-xs font-medium sla-badge-safe">
      <svg class="w-3.5 h-3.5 text-slate-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
      <span>${tkt.slaDueText}</span>
    </span>
  `;
}

// Render Queue Table with Filtering and Privacy Cloaking
function renderQueueTable() {
  const tbody = document.getElementById('queue-table-body');
  if (!tbody) return;
  tbody.innerHTML = '';

  const userObj = state.users[state.currentUser];

  const filtered = state.tickets.filter(t => {
    if (t.restricted && !userObj.hrAccess) return false;

    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      const matches = t.id.toLowerCase().includes(q) ||
                      t.subject.toLowerCase().includes(q) ||
                      t.requester.toLowerCase().includes(q) ||
                      t.clinic.toLowerCase().includes(q);
      if (!matches) return false;
    }

    if (state.activeQueueFilter === 'unassigned' && t.agent !== 'Unassigned') return false;
    if (state.activeQueueFilter === 'surgery' && !t.department.includes('Surgery')) return false;
    if (state.activeQueueFilter === 'tier2' && t.group !== 'Tier 2 Escalations') return false;
    if (state.activeQueueFilter === 'hr-restricted' && !t.restricted) return false;

    if (state.advancedFilters.priority !== 'all' && t.priority !== state.advancedFilters.priority) return false;
    if (state.advancedFilters.dept !== 'all' && t.department !== state.advancedFilters.dept) return false;
    if (state.advancedFilters.status !== 'all' && t.status !== state.advancedFilters.status) return false;
    if (state.advancedFilters.sla === 'within-2h' && !t.slaDueText.includes('Due in')) return false;
    if (state.advancedFilters.sla === 'breached' && !t.slaBreached) return false;

    return true;
  });

  const countLabel = document.getElementById('table-record-count');
  if (countLabel) {
    countLabel.textContent = `Showing ${filtered.length} matching records`;
  }

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="10" class="p-8 text-center text-slate-500 text-sm">0 tickets found matching query</td></tr>`;
    return;
  }

  filtered.forEach(t => {
    const tr = document.createElement('tr');
    tr.className = `hover:bg-slate-50 transition border-b border-slate-100 cursor-pointer ${t.restricted ? 'bg-rose-50/40' : ''}`;

    tr.innerHTML = `
      <td class="p-3 text-center" onclick="event.stopPropagation()">
        <input type="checkbox" data-ticket-id="${t.id}" class="ticket-row-checkbox rounded border-slate-300 text-teal-600 focus:ring-teal-500 w-4 h-4 cursor-pointer">
      </td>
      <td class="p-3 font-mono font-bold text-teal-800 text-xs">
        ${t.id}
        ${t.restricted ? '<span class="ml-1 text-rose-600 font-bold" title="Confidential">[HR]</span>' : ''}
      </td>
      <td class="p-3">
        <div class="font-bold text-slate-900 leading-snug">${t.subject}</div>
        <div class="text-xs text-slate-500">${t.requester}</div>
      </td>
      <td class="p-3 text-xs text-slate-600 hidden md:table-cell">
        <div class="font-medium">${t.clinic}</div>
        <div class="text-[11px] text-slate-400">${t.department}</div>
      </td>
      <td class="p-3 text-xs">
        <span class="px-2 py-0.5 rounded-full font-semibold ${t.status === 'Resolved' ? 'bg-slate-100 text-slate-700' : 'bg-emerald-100 text-emerald-800'}">${t.status}</span>
      </td>
      <td class="p-3 text-xs">
        <span class="px-2 py-0.5 rounded-full font-bold ${t.priority === 'Urgent' ? 'bg-rose-100 text-rose-800' : t.priority === 'High' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700'}">${t.priority}</span>
      </td>
      <td class="p-3 text-xs" onclick="event.stopPropagation()">
        <select data-inline-agent-for="${t.id}" class="inline-agent-picker bg-slate-50 border border-slate-200 rounded px-2 py-1 text-xs focus:ring-teal-600">
          <option value="Unassigned" ${t.agent === 'Unassigned' ? 'selected' : ''}>Unassigned</option>
          <option value="Marcus Vance" ${t.agent === 'Marcus Vance' ? 'selected' : ''}>Marcus Vance</option>
          <option value="Sarah Agent" ${t.agent === 'Sarah Agent' ? 'selected' : ''}>Sarah Agent</option>
          <option value="Claire HR" ${t.agent === 'Claire HR' ? 'selected' : ''}>Claire HR</option>
        </select>
      </td>
      <td class="p-3 text-xs">
        ${renderSlaBadge(t)}
      </td>
      <td class="p-3 text-xs text-slate-500 hidden lg:table-cell font-mono">${t.lastModified}</td>
      <td class="p-3 text-right text-xs" onclick="event.stopPropagation()">
        <button class="btn-open-detail text-teal-700 hover:text-teal-900 font-bold inline-flex items-center gap-1" data-ticket-id="${t.id}">
          <span>View</span>
          <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
        </button>
      </td>
    `;

    tr.addEventListener('click', () => {
      state.activeTicketId = t.id;
      navigateTo('screen-ticket-detail');
    });

    tbody.appendChild(tr);
  });

  document.querySelectorAll('.inline-agent-picker').forEach(picker => {
    picker.addEventListener('change', (e) => {
      const ticketId = e.target.getAttribute('data-inline-agent-for');
      const newAgent = e.target.value;
      const tkt = state.tickets.find(x => x.id === ticketId);
      if (tkt) {
        tkt.agent = newAgent;
        showToast(`${ticketId} assigned to ${newAgent}`);
      }
    });
  });

  document.querySelectorAll('.btn-open-detail').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const tid = e.currentTarget.getAttribute('data-ticket-id');
      state.activeTicketId = tid;
      navigateTo('screen-ticket-detail');
    });
  });

  document.querySelectorAll('.ticket-row-checkbox').forEach(cb => {
    cb.addEventListener('change', updateBulkActionBar);
  });
}

// Bulk bar update
function updateBulkActionBar() {
  const selected = document.querySelectorAll('.ticket-row-checkbox:checked');
  const bar = document.getElementById('bulk-action-bar');
  const count = document.getElementById('bulk-selected-count');
  if (selected.length > 0) {
    bar.classList.remove('hidden');
    count.textContent = selected.length;
  } else {
    bar.classList.add('hidden');
  }
}

// Render Ticket Detail Workspace
function renderTicketDetail() {
  const tkt = state.tickets.find(t => t.id === state.activeTicketId) || state.tickets[0];
  
  const userObj = state.users[state.currentUser];
  if (tkt.restricted && !userObj.hrAccess) {
    navigateTo('screen-forbidden');
    return;
  }

  document.getElementById('active-tkt-crumb').textContent = tkt.id;
  document.getElementById('detail-ticket-id').textContent = tkt.id;
  document.getElementById('detail-subject-title').textContent = tkt.subject;
  document.getElementById('detail-requester-name').textContent = tkt.requester;
  document.getElementById('detail-requester-clinic').textContent = tkt.clinic;
  document.getElementById('detail-state-pill').textContent = tkt.workflow;
  document.getElementById('detail-status-pill').textContent = tkt.status;
  document.getElementById('detail-priority-pill').textContent = tkt.priority;
  
  const detailSlaContainer = document.getElementById('detail-sla-badge');
  if (detailSlaContainer) {
    detailSlaContainer.innerHTML = tkt.slaBreached
      ? '<svg class="w-3.5 h-3.5 text-rose-700 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg><span>Breached by 1m</span>'
      : `<svg class="w-3.5 h-3.5 text-amber-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg><span>${tkt.slaDueText}</span>`;
  }

  const banner = document.getElementById('restricted-security-banner');
  if (tkt.restricted) {
    banner.classList.remove('hidden');
  } else {
    banner.classList.add('hidden');
  }

  const slaBanner = document.getElementById('sla-breach-banner');
  if (tkt.slaBreached) {
    slaBanner.classList.remove('hidden');
  } else {
    slaBanner.classList.add('hidden');
  }

  document.getElementById('prop-assigned-group').value = tkt.group;
  document.getElementById('prop-assigned-agent').value = tkt.agent;
  document.getElementById('prop-priority').value = tkt.priority;

  const timeline = document.getElementById('timeline-stream');
  timeline.innerHTML = '';

  if (tkt.timeline.length === 0) {
    timeline.innerHTML = `<div class="p-4 bg-white rounded border border-slate-200 text-slate-400 text-center text-xs">No conversation history logged yet.</div>`;
  } else {
    tkt.timeline.forEach(m => {
      const card = document.createElement('div');
      card.className = `p-4 rounded-lg border text-xs space-y-1.5 ${
        m.type === 'internal' 
          ? 'bg-amber-50 border-amber-300 text-amber-950'
          : m.type === 'agent'
          ? 'bg-teal-50 border-teal-200 text-slate-800'
          : 'bg-white border-slate-200 text-slate-800'
      }`;

      card.innerHTML = `
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="font-bold text-slate-900">${m.author}</span>
            <span class="text-[11px] text-slate-500 font-medium">(${m.role})</span>
            ${m.type === 'internal' ? '<span class="bg-amber-200 text-amber-900 font-bold px-2 py-0.5 rounded text-[10px] flex items-center gap-1"><svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd"/></svg>Private Internal Note</span>' : '<span class="bg-teal-100 text-teal-800 font-bold px-2 py-0.5 rounded text-[10px]">Public Reply</span>'}
          </div>
          <span class="text-slate-400 font-mono text-[11px]">${m.time}</span>
        </div>
        <p class="text-slate-700 leading-relaxed">${m.text}</p>
        ${m.attachment ? `<div class="mt-2 pt-1 border-t border-slate-200/60 flex items-center gap-1.5 text-teal-700 font-mono font-semibold"><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"/></svg>${m.attachment}</div>` : ''}
      `;
      timeline.appendChild(card);
    });
  }
}

// Render Admin Screen Groups
function renderAdminGroups() {
  const list = document.getElementById('admin-group-list');
  if (!list) return;
  list.innerHTML = '';

  state.adminGroups.forEach((g, idx) => {
    const row = document.createElement('div');
    row.className = `p-3.5 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition ${idx === 0 ? 'bg-teal-50/70 border-l-4 border-teal-600' : ''}`;
    row.innerHTML = `
      <div>
        <div class="font-bold text-slate-800 text-xs flex items-center gap-1.5">
          <span>${g.name}</span>
          ${g.restricted ? '<svg class="w-3.5 h-3.5 text-rose-600 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd"/></svg>' : ''}
        </div>
        <div class="text-[11px] text-slate-500">${g.members.length} active agents • ${g.autoAssign ? 'Round-Robin' : 'Manual'}</div>
      </div>
      <span class="text-xs font-mono text-teal-700 flex items-center gap-1">
        <span>Configure</span>
        <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
      </span>
    `;
    row.addEventListener('click', () => {
      document.getElementById('admin-active-group-title').textContent = g.name;
      document.getElementById('toggle-group-confidential').checked = g.restricted;
      document.querySelectorAll('#admin-group-list > div').forEach(el => el.classList.remove('bg-teal-50/70', 'border-l-4', 'border-teal-600'));
      row.classList.add('bg-teal-50/70', 'border-l-4', 'border-teal-600');
    });
    list.appendChild(row);
  });
}

// Event Listeners Initialization
document.addEventListener('DOMContentLoaded', () => {
  // 1. Clock Simulation (Eastern Time ET)
  setInterval(() => {
    const now = new Date();
    const clockEl = document.getElementById('et-clock');
    if (clockEl) {
      clockEl.textContent = now.toLocaleTimeString('en-US', { timeZone: 'America/New_York' }) + ' ET';
    }
  }, 1000);

  // 2. Navigation switches
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const screenId = e.currentTarget.getAttribute('data-target');
      navigateTo(screenId);
    });
  });

  document.getElementById('btn-back-to-queues')?.addEventListener('click', () => navigateTo('screen-ticket-queues'));
  document.getElementById('btn-forbidden-return')?.addEventListener('click', () => navigateTo('screen-ticket-queues'));

  // Persona switch dropdown
  document.getElementById('auth-user-select')?.addEventListener('change', (e) => {
    state.currentUser = e.target.value;
    const user = state.users[state.currentUser];
    document.getElementById('active-user-name').textContent = user.name;
    document.getElementById('active-user-role').textContent = user.role;
    showToast(`Switched active persona to ${user.name}`);
    renderQueueTable();
  });

  // Density toggle buttons
  const btnComfortable = document.getElementById('btn-density-comfortable');
  const btnCompact = document.getElementById('btn-density-compact');
  
  btnComfortable?.addEventListener('click', () => {
    document.body.classList.remove('density-compact');
    document.body.classList.add('density-comfortable');
    btnComfortable.classList.add('bg-white', 'shadow-sm', 'text-slate-800');
    btnComfortable.classList.remove('text-slate-600');
    btnCompact.classList.remove('bg-white', 'shadow-sm', 'text-slate-800');
    btnCompact.classList.add('text-slate-600');
    state.densityMode = 'comfortable';
    showToast('Queue table density set to Comfortable (44px min hit targets)');
  });

  btnCompact?.addEventListener('click', () => {
    document.body.classList.remove('density-comfortable');
    document.body.classList.add('density-compact');
    btnCompact.classList.add('bg-white', 'shadow-sm', 'text-slate-800');
    btnCompact.classList.remove('text-slate-600');
    btnComfortable.classList.remove('bg-white', 'shadow-sm', 'text-slate-800');
    btnComfortable.classList.add('text-slate-600');
    state.densityMode = 'compact';
    showToast('Queue table density set to Compact (High-volume triage mode)');
  });

  // Global Search
  document.getElementById('global-search-input')?.addEventListener('input', (e) => {
    state.searchQuery = e.target.value.trim();
    renderQueueTable();
  });

  // Advanced Filter Toggle
  document.getElementById('btn-toggle-filter')?.addEventListener('click', () => {
    const drawer = document.getElementById('filter-drawer');
    drawer.classList.toggle('hidden');
  });

  document.getElementById('btn-apply-filters')?.addEventListener('click', () => {
    state.advancedFilters.priority = document.getElementById('filter-priority').value;
    state.advancedFilters.dept = document.getElementById('filter-dept').value;
    state.advancedFilters.status = document.getElementById('filter-status').value;
    state.advancedFilters.sla = document.getElementById('filter-sla').value;
    
    let activeCount = 0;
    Object.values(state.advancedFilters).forEach(v => { if (v !== 'all') activeCount++; });
    const badge = document.getElementById('filter-count-badge');
    if (activeCount > 0) {
      badge.textContent = activeCount;
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }

    renderQueueTable();
    showToast(`Filters applied: ${activeCount} active conditions`);
  });

  document.getElementById('btn-reset-filters')?.addEventListener('click', () => {
    document.getElementById('filter-priority').value = 'all';
    document.getElementById('filter-dept').value = 'all';
    document.getElementById('filter-status').value = 'all';
    document.getElementById('filter-sla').value = 'all';
    state.advancedFilters = { priority: 'all', dept: 'all', status: 'all', sla: 'all' };
    document.getElementById('filter-count-badge').classList.add('hidden');
    renderQueueTable();
    showToast('Filters reset to default');
  });

  // Queue Filter Pills
  document.querySelectorAll('.queue-filter-pill').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const q = e.currentTarget.getAttribute('data-queue');
      state.activeQueueFilter = q;
      showToast(`Switched to queue: ${e.currentTarget.querySelector('span > span')?.textContent || 'Queue'}`);
      navigateTo('screen-ticket-queues');
    });
  });

  // Select All Header Checkbox
  document.getElementById('select-all-tickets')?.addEventListener('change', (e) => {
    const checked = e.target.checked;
    document.querySelectorAll('.ticket-row-checkbox').forEach(cb => {
      cb.checked = checked;
    });
    updateBulkActionBar();
  });

  // Bulk Action Confirmation
  document.getElementById('btn-confirm-bulk-assign')?.addEventListener('click', () => {
    const targetGroup = document.getElementById('bulk-group-select').value;
    if (!targetGroup) {
      showToast('Please select a target group for batch assignment', 'warning');
      return;
    }
    const selectedBoxes = document.querySelectorAll('.ticket-row-checkbox:checked');
    selectedBoxes.forEach(cb => {
      const tid = cb.getAttribute('data-ticket-id');
      const t = state.tickets.find(x => x.id === tid);
      if (t) t.group = targetGroup;
    });
    showToast(`Updated ${selectedBoxes.length} tickets to group: ${targetGroup}`);
    document.getElementById('bulk-action-bar').classList.add('hidden');
    renderQueueTable();
  });

  document.getElementById('btn-clear-selection')?.addEventListener('click', () => {
    document.querySelectorAll('.ticket-row-checkbox').forEach(cb => cb.checked = false);
    updateBulkActionBar();
  });

  // CSV Export Trigger
  document.getElementById('btn-export-csv')?.addEventListener('click', () => {
    const csvContent = "data:text/csv;charset=utf-8," + 
      "Ticket_ID,Subject,Requester,Clinic,Department,Priority,Status,SLA\n" +
      state.tickets.map(t => `"${t.id}","${t.subject}","${t.requester}","${t.clinic}","${t.department}","${t.priority}","${t.status}","${t.slaDueText}"`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "tickets_export_tier2_escalations.csv");
    document.body.appendChild(link);
    link.click();
    link.remove();
    showToast("CSV export generated: tickets_export_tier2_escalations.csv");
  });

  // Composer Tabs (Public Reply vs Internal Note)
  const btnTabPublic = document.getElementById('tab-composer-public');
  const btnTabInternal = document.getElementById('tab-composer-internal');
  const composerCard = document.getElementById('composer-card');
  const internalWarning = document.getElementById('internal-note-warning');
  const btnSubmitComposer = document.getElementById('btn-submit-composer');

  btnTabPublic?.addEventListener('click', () => {
    state.composerMode = 'public';
    btnTabPublic.className = 'flex-1 py-2.5 px-4 text-xs font-bold text-teal-800 border-b-2 border-teal-700 bg-white flex items-center justify-center gap-2';
    btnTabInternal.className = 'flex-1 py-2.5 px-4 text-xs font-bold text-slate-600 hover:text-amber-800 flex items-center justify-center gap-2';
    composerCard.classList.remove('composer-internal-active');
    internalWarning.classList.add('hidden');
    btnSubmitComposer.innerHTML = '<svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg><span>Send Public Reply</span>';
    btnSubmitComposer.className = 'bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs px-4 py-2 rounded shadow transition flex items-center gap-1.5';
  });

  btnTabInternal?.addEventListener('click', () => {
    state.composerMode = 'internal';
    btnTabInternal.className = 'flex-1 py-2.5 px-4 text-xs font-bold text-amber-950 border-b-2 border-amber-600 bg-amber-100 flex items-center justify-center gap-2';
    btnTabPublic.className = 'flex-1 py-2.5 px-4 text-xs font-bold text-slate-600 hover:text-teal-800 flex items-center justify-center gap-2';
    composerCard.classList.add('composer-internal-active');
    internalWarning.classList.remove('hidden');
    btnSubmitComposer.innerHTML = '<svg class="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd"/></svg><span>Add Internal Private Note</span>';
    btnSubmitComposer.className = 'bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs px-4 py-2 rounded shadow transition flex items-center gap-1.5';
  });

  // Submit message in composer
  btnSubmitComposer?.addEventListener('click', () => {
    const text = document.getElementById('composer-textarea').value.trim();
    if (!text) {
      showToast('Message body cannot be empty', 'warning');
      return;
    }
    const tkt = state.tickets.find(t => t.id === state.activeTicketId);
    if (tkt) {
      const newMsg = {
        id: Date.now(),
        author: state.users[state.currentUser].name,
        role: state.users[state.currentUser].role,
        time: 'Just now (ET)',
        type: state.composerMode === 'internal' ? 'internal' : 'agent',
        text: text
      };
      tkt.timeline.unshift(newMsg);
      
      if (state.composerMode === 'public') {
        tkt.workflow = 'Awaiting Requester Response';
        showToast('Public reply sent. Notification dispatched to requester.');
      } else {
        showToast('Internal private note added securely.');
      }
      document.getElementById('composer-textarea').value = '';
      renderTicketDetail();
    }
  });

  // Save Properties Inspector
  document.getElementById('btn-save-properties')?.addEventListener('click', () => {
    const tkt = state.tickets.find(t => t.id === state.activeTicketId);
    if (tkt) {
      tkt.group = document.getElementById('prop-assigned-group').value;
      tkt.agent = document.getElementById('prop-assigned-agent').value;
      tkt.priority = document.getElementById('prop-priority').value;
      showToast('Ticket properties updated');
      renderTicketDetail();
    }
  });

  // Resolution Modal Workflow
  const modalResolve = document.getElementById('modal-resolve-ticket');
  document.getElementById('btn-trigger-resolve')?.addEventListener('click', () => {
    modalResolve.classList.remove('hidden');
  });
  document.getElementById('btn-close-resolve-modal')?.addEventListener('click', () => {
    modalResolve.classList.add('hidden');
  });
  document.getElementById('btn-cancel-resolve')?.addEventListener('click', () => {
    modalResolve.classList.add('hidden');
  });
  document.getElementById('btn-confirm-resolve')?.addEventListener('click', () => {
    const summary = document.getElementById('resolve-summary').value.trim();
    const err = document.getElementById('err-resolve-summary');
    if (!summary) {
      err.classList.remove('hidden');
      return;
    }
    err.classList.add('hidden');
    const tkt = state.tickets.find(t => t.id === state.activeTicketId);
    if (tkt) {
      tkt.status = 'Resolved';
      tkt.workflow = 'Completed';
      tkt.slaDueText = 'SLA Met';
      tkt.slaBreached = false;
    }
    modalResolve.classList.add('hidden');
    showToast('Ticket marked as Resolved with completed summary');
    renderTicketDetail();
  });

  // CREATE TICKET MODAL WORKFLOW
  const modalCreate = document.getElementById('modal-create-ticket');
  const openCreateModal = () => {
    modalCreate.classList.remove('hidden');
  };
  const closeCreateModal = () => {
    modalCreate.classList.add('hidden');
  };

  document.getElementById('btn-quick-new-ticket')?.addEventListener('click', openCreateModal);
  document.getElementById('btn-close-create-modal')?.addEventListener('click', closeCreateModal);
  document.getElementById('btn-cancel-create')?.addEventListener('click', closeCreateModal);

  // Requester suggestion
  const reqInput = document.getElementById('create-requester');
  const reqSuggestion = document.getElementById('requester-suggestion');
  reqInput?.addEventListener('input', (e) => {
    if (e.target.value.toLowerCase().includes('dr') || e.target.value.toLowerCase().includes('emily')) {
      reqSuggestion.classList.remove('hidden');
    } else {
      reqSuggestion.classList.add('hidden');
    }
  });
  reqSuggestion?.addEventListener('click', () => {
    reqInput.value = 'Dr. Emily Stone (Clinic 104 - Center City)';
    document.getElementById('create-dept').value = 'Operations Support';
    document.getElementById('create-group').value = 'IT Support';
    reqSuggestion.classList.add('hidden');
  });

  // File Attachment Validation (Reject > 25MB)
  const dropZone = document.getElementById('file-drop-zone');
  const fileInput = document.getElementById('file-input-element');
  const badgeContainer = document.getElementById('attachment-badge-container');
  const btnSubmitTicket = document.getElementById('btn-submit-ticket');

  dropZone?.addEventListener('click', () => fileInput.click());
  fileInput?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    badgeContainer.classList.remove('hidden');
    
    if (file.size > 25 * 1024 * 1024 || file.name.includes('corrupted') || file.name.includes('55MB')) {
      badgeContainer.innerHTML = `
        <div class="p-2 bg-rose-100 border border-rose-300 text-rose-800 text-xs rounded flex items-center justify-between">
          <span class="flex items-center gap-1.5">
            <svg class="w-4 h-4 text-rose-700 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            <span>File exceeds maximum allowed size of 25MB (${(file.size / (1024*1024)).toFixed(1)}MB)</span>
          </span>
          <span class="font-bold uppercase">Rejected</span>
        </div>
      `;
      btnSubmitTicket.disabled = true;
      announceLive('Attachment upload failed: file size exceeds 25 megabytes');
    } else {
      badgeContainer.innerHTML = `
        <div class="p-2 bg-teal-100 border border-teal-300 text-teal-800 text-xs rounded flex items-center justify-between font-mono">
          <span class="flex items-center gap-1.5">
            <svg class="w-4 h-4 text-teal-700 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            <span>Attachment: ${file.name}</span>
          </span>
          <span class="font-bold text-teal-900">Valid</span>
        </div>
      `;
      btnSubmitTicket.disabled = false;
    }
  });

  // Create Ticket Form Submit & Validation
  btnSubmitTicket?.addEventListener('click', (e) => {
    e.preventDefault();
    let hasError = false;
    const requesterVal = document.getElementById('create-requester').value.trim();
    const deptVal = document.getElementById('create-dept').value;
    const subjectVal = document.getElementById('create-subject').value.trim();
    const descVal = document.getElementById('create-description').value.trim();
    const groupVal = document.getElementById('create-group').value;
    const priorityVal = document.querySelector('input[name="create-priority"]:checked')?.value || 'High';

    if (!requesterVal) {
      document.getElementById('err-requester').classList.remove('hidden');
      hasError = true;
    } else {
      document.getElementById('err-requester').classList.add('hidden');
    }

    if (!deptVal) {
      document.getElementById('err-dept').classList.remove('hidden');
      hasError = true;
    } else {
      document.getElementById('err-dept').classList.add('hidden');
    }

    if (!subjectVal) {
      document.getElementById('err-subject').classList.remove('hidden');
      hasError = true;
    } else {
      document.getElementById('err-subject').classList.add('hidden');
    }

    if (hasError) return;

    const nextId = 'TKT-108' + (state.tickets.length + 1);
    const newTicket = {
      id: nextId,
      subject: subjectVal,
      requester: requesterVal,
      clinic: deptVal.includes('Operations') ? 'Clinic 104 - Center City' : 'General Clinic Hub',
      department: deptVal,
      group: groupVal,
      agent: 'Unassigned',
      priority: priorityVal,
      status: 'Open',
      workflow: 'New',
      slaDueText: 'Due in 2h 00m',
      slaBreached: false,
      createdET: 'Just now (ET)',
      lastModified: 'Just now (ET)',
      restricted: deptVal.includes('Restricted') || groupVal.includes('Restricted'),
      timeline: [
        {
          id: Date.now(),
          author: requesterVal,
          role: 'Clinic Staff',
          time: 'Just now (ET)',
          type: 'requester',
          text: descVal || 'Ticket created via intake modal',
          attachment: fileInput.files[0] ? fileInput.files[0].name : null
        }
      ]
    };

    state.tickets.unshift(newTicket);
    state.activeTicketId = nextId;
    closeCreateModal();
    showToast(`Ticket ${nextId} created successfully!`);
    navigateTo('screen-ticket-detail');
  });

  // ADMIN GROUP SAVE & ZERO AGENT VALIDATION
  document.getElementById('btn-save-group-config')?.addEventListener('click', () => {
    const activeCheckboxes = document.querySelectorAll('#admin-member-matrix input.member-checkbox:checked');
    const modalAlert = document.getElementById('modal-admin-alert');
    
    if (activeCheckboxes.length === 0) {
      modalAlert.classList.remove('hidden');
      return;
    }

    const activeGroupTitle = document.getElementById('admin-active-group-title').textContent;
    showToast(`Group '${activeGroupTitle}' updated successfully`);
  });

  document.getElementById('btn-close-admin-alert')?.addEventListener('click', () => {
    document.getElementById('modal-admin-alert').classList.add('hidden');
  });

  // Initial Render
  renderQueueTable();
});