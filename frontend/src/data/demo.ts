/**
 * Static, realistic teacher-facing snapshot used exclusively by the public
 * read-only /demo route. No backend, no tokens, no network requests.
 */

import { AppliedCalendarPatch } from '../contexts/SchedulePatchContext';
import {
  DashboardBrief,
  DashboardFeedItem,
  EventDetail,
  GoogleCalendarEvent,
  GoogleStatus,
  UserProfile,
  WhatsAppStatus,
} from '../types/api';

const now = new Date();

/** Next Monday–Friday school day, so the timetable always has a live-looking overlay. */
const schoolDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
while (schoolDay.getDay() === 0 || schoolDay.getDay() === 6) {
  schoolDay.setDate(schoolDay.getDate() + 1);
}
const toIsoDate = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

export const DEMO_OVERLAY_DATE = toIsoDate(schoolDay);
export const DEMO_OVERLAY_DATE_LABEL = schoolDay.toLocaleDateString('en-GB', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
});

const noPatch = { should_render: false } as const;
const meetingPatch = {
  should_render: true,
  patch_type: 'meeting',
  date: DEMO_OVERLAY_DATE,
  start_time: '14:00',
  end_time: '15:00',
  title: 'Staff coordination meeting',
  location: 'Room 204',
} as const;

export const DEMO_USER: UserProfile = {
  login: 'sarah.lee',
  role: 'teacher',
  first_name: 'Sarah',
  last_name: 'Lee',
  birth_date: '',
  google_email: null,
  google_connected: false,
  created_at: null,
};

export const DEMO_BRIEF: DashboardBrief = {
  greeting: 'Good morning, Ms. Lee.',
  date_label: now.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }),
  summary: '2 items need your attention today.',
  stats: { urgent: 1, important: 3, deadlines: 1 },
  focus: [
    '1 parent absence still awaits confirmation.',
    '1 permission-slip deadline needs a reminder today.',
    'A staff coordination meeting was proposed for 14:00.',
  ],
};

export const DEMO_FEED: DashboardFeedItem[] = [
  {
    id: 'demo_001',
    category: 'absence_report',
    urgent: true,
    important: true,
    action_required: true,
    title: 'Tim Doe — absence confirmation (Class 2A)',
    summary: 'Jane Doe reported Tim’s fever via the Parent Portal. Awaiting teacher confirmation.',
    sender_label: 'Parent Portal',
    time_label: '09:42 AM',
    status: 'new',
    primary_action: 'Handled',
    secondary_action: 'Archive',
    assist: { calendar_patch: noPatch },
  },
  {
    id: 'demo_002',
    category: 'action_request',
    urgent: false,
    important: true,
    action_required: true,
    title: `Staff coordination meeting — ${DEMO_OVERLAY_DATE_LABEL} at 14:00`,
    summary: 'Administration proposed a mandatory meeting; Sapient-AI extracted a calendar slot.',
    sender_label: 'Admin',
    time_label: '09:12 AM',
    status: 'new',
    primary_action: 'Handled',
    secondary_action: 'Archive',
    assist: { calendar_patch: meetingPatch },
  },
  {
    id: 'demo_003',
    category: 'deadline_or_form',
    urgent: false,
    important: true,
    action_required: true,
    title: 'Grade 3 museum trip — permission slips due Friday',
    summary: '14 of 26 signed slips are still outstanding; a class reminder is needed.',
    sender_label: 'Parent Portal',
    time_label: '08:40 AM',
    status: 'new',
    primary_action: 'Handled',
    secondary_action: 'Archive',
    assist: { calendar_patch: noPatch },
  },
  {
    id: 'demo_004',
    category: 'action_request',
    urgent: false,
    important: false,
    action_required: true,
    title: 'Parent call requested — Maria Garcia (Lucas, 2B)',
    summary: 'Maria Garcia asked for a short call about Lucas’s recent homework.',
    sender_label: 'Gmail',
    time_label: 'Yesterday',
    status: 'new',
    primary_action: 'Handled',
    secondary_action: 'Archive',
    assist: { calendar_patch: noPatch },
  },
  {
    id: 'demo_005',
    category: 'schedule_change',
    urgent: false,
    important: true,
    action_required: false,
    title: 'Math 2A room change — Room 104 tomorrow morning',
    summary: 'Emily Carter moved tomorrow’s 09:00 session from Lab 1 to Room 104.',
    sender_label: 'Gmail',
    time_label: '08:35 AM',
    status: 'read',
    assist: { calendar_patch: noPatch },
  },
  {
    id: 'demo_006',
    category: 'administrative_notice',
    urgent: false,
    important: true,
    action_required: false,
    title: 'Updated attendance policy — effective next week',
    summary: 'David Brown shared the revised Q2 attendance procedure for all teaching staff.',
    sender_label: 'Admin',
    time_label: 'Yesterday',
    status: 'read',
    assist: { calendar_patch: noPatch },
  },
  {
    id: 'demo_007',
    category: 'class',
    urgent: false,
    important: false,
    action_required: false,
    title: 'Question about Chapter 4 practice problems — Emma Smith',
    summary: 'A student asked for help with exercises 12–15 before Friday’s quiz.',
    sender_label: 'Moodle',
    time_label: '11:24 AM',
    status: 'read',
    assist: { calendar_patch: noPatch },
  },
  {
    id: 'demo_008',
    category: 'admin',
    urgent: false,
    important: false,
    action_required: false,
    title: 'Order safety goggles for Lab 2',
    summary: 'Six replacement pairs needed before next week’s chemistry practicals.',
    sender_label: 'Gmail',
    time_label: 'Yesterday',
    status: 'read',
    assist: { calendar_patch: noPatch },
  },
  {
    id: 'demo_009',
    category: 'general',
    urgent: false,
    important: false,
    action_required: false,
    title: 'Library opening hours update',
    summary: 'Starting Monday, the school library opens at 08:00 instead of 08:30.',
    sender_label: 'Gmail',
    time_label: 'Yesterday',
    status: 'read',
    assist: { calendar_patch: noPatch },
  },
  {
    id: 'demo_010',
    category: 'general',
    urgent: false,
    important: false,
    action_required: false,
    title: 'Thank you for the science fair brief — Nina Fischer',
    summary: 'Parent feedback on the project timeline for Anna Fischer (1B).',
    sender_label: 'Parent Portal',
    time_label: 'Mon',
    status: 'read',
    assist: { calendar_patch: noPatch },
  },
];

export const DEMO_EVENT_DETAILS: Record<string, EventDetail> = {
  demo_001: {
    id: 'demo_001',
    category: 'absence_report',
    urgent: true,
    important: true,
    action_required: true,
    status: 'new',
    title: 'Tim Doe — absence confirmation (Class 2A)',
    summary: 'Jane Doe reported Tim’s fever via the Parent Portal. Awaiting teacher confirmation.',
    sender: { name: 'Jane Doe', group: 'parent', contact: 'jane.doe@example.com' },
    receivers: ['sarah.lee', 'david.brown'],
    subject: 'Absence notification — Tim Doe (2A)',
    content:
      'Hello Ms. Lee,\n\nI am writing to let you know that Tim will not be attending school today. He has a fever and is resting at home. We will keep him home until he is symptom-free for 24 hours.\n\nCould you please confirm that the absence has been registered?\n\nKind regards,\nJane Doe',
    timestamp: `${DEMO_OVERLAY_DATE}T09:42:00.000Z`,
    suggested_reply:
      'Dear Jane,\n\nThank you for letting me know. I have registered Tim’s absence for today and wish him a speedy recovery. Please let us know when he is back.\n\nBest regards,\nSarah Lee',
    assist: { calendar_patch: noPatch },
    history: ['Parent Portal form received', 'AI classified as absence_report', 'Awaiting teacher confirmation'],
  },
  demo_002: {
    id: 'demo_002',
    category: 'action_request',
    urgent: false,
    important: true,
    action_required: true,
    status: 'new',
    title: `Staff coordination meeting — ${DEMO_OVERLAY_DATE_LABEL} at 14:00`,
    summary: 'Administration proposed a mandatory meeting; Sapient-AI extracted a calendar slot.',
    sender: { name: 'David Brown', group: 'admin', contact: 'david.brown@example.com' },
    receivers: ['sarah.lee', 'emily.carter', 'mark.johnson'],
    subject: 'Mandatory staff coordination meeting',
    content:
      'Hello team,\n\nWe need to align on the Q2 timetable and the new attendance workflow. Please join a mandatory coordination meeting on ' +
      DEMO_OVERLAY_DATE_LABEL +
      ' from 14:00 to 15:00 in Room 204.\n\nAgenda:\n1. Q2 timetable adjustments\n2. Attendance policy rollout\n3. Field-trip staffing\n\nBest,\nDavid Brown',
    timestamp: `${DEMO_OVERLAY_DATE}T09:12:00.000Z`,
    suggested_reply:
      'Hi David,\n\nConfirmed — I will be in Room 204 at 14:00. Thanks for sending the agenda.\n\nBest,\nSarah Lee',
    assist: { calendar_patch: meetingPatch },
    history: ['Email received', 'AI classified as action_request', 'Calendar slot extracted'],
  },
  demo_003: {
    id: 'demo_003',
    category: 'deadline_or_form',
    urgent: false,
    important: true,
    action_required: true,
    status: 'new',
    title: 'Grade 3 museum trip — permission slips due Friday',
    summary: '14 of 26 signed slips are still outstanding; a class reminder is needed.',
    sender: { name: 'School Notification Service', group: 'admin', contact: 'notifications@school.example' },
    receivers: ['sarah.lee', 'emily.carter'],
    subject: 'Permission slips — Grade 3 museum visit',
    content:
      'Reminder for Grade 3 homeroom teachers:\n\nSigned permission slips for the museum visit are due this Friday at 15:00. Currently 14 of 26 forms are still missing. Please remind students in class today and flag any families who need a printed copy.\n\nThank you,\nSchool Notification Service',
    timestamp: `${DEMO_OVERLAY_DATE}T08:40:00.000Z`,
    suggested_reply:
      'Received — I will remind Class 3A during morning registration and follow up with the remaining families.',
    assist: { calendar_patch: noPatch },
    history: ['Portal notice received', 'AI classified as deadline_or_form'],
  },
  demo_004: {
    id: 'demo_004',
    category: 'action_request',
    urgent: false,
    important: false,
    action_required: true,
    status: 'new',
    title: 'Parent call requested — Maria Garcia (Lucas, 2B)',
    summary: 'Maria Garcia asked for a short call about Lucas’s recent homework.',
    sender: { name: 'Maria Garcia', group: 'parent', contact: 'maria.garcia@example.com' },
    receivers: ['sarah.lee'],
    subject: 'Call about Lucas Garcia (2B)',
    content:
      'Good morning Ms. Lee,\n\nCould we schedule a brief phone call this week about Lucas’s homework in mathematics? He has found the last two problem sets difficult and I would like to know how best to support him at home.\n\nI am usually free after 15:30 on school days.\n\nMany thanks,\nMaria Garcia',
    timestamp: `${DEMO_OVERLAY_DATE}T07:55:00.000Z`,
    suggested_reply:
      'Dear Maria,\n\nOf course. I can call you tomorrow at 15:45 to discuss Lucas’s progress and a few practice strategies.\n\nBest regards,\nSarah Lee',
    assist: { calendar_patch: noPatch },
    history: ['Email received', 'AI classified as action_request'],
  },
  demo_005: {
    id: 'demo_005',
    category: 'schedule_change',
    urgent: false,
    important: true,
    action_required: false,
    status: 'read',
    title: 'Math 2A room change — Room 104 tomorrow morning',
    summary: 'Emily Carter moved tomorrow’s 09:00 session from Lab 1 to Room 104.',
    sender: { name: 'Emily Carter', group: 'teacher', contact: 'emily.carter@example.com' },
    receivers: ['sarah.lee', 'mark.johnson'],
    subject: 'Room change for Math 2A',
    content:
      'Hi Sarah,\n\nLab 1 is booked for a parent workshop tomorrow morning, so I have moved our 09:00 Math 2A session to Room 104. The projector there is working fine.\n\nThanks,\nEmily',
    timestamp: `${DEMO_OVERLAY_DATE}T08:35:00.000Z`,
    assist: { calendar_patch: noPatch },
    history: ['Email received', 'AI classified as schedule_change'],
  },
  demo_006: {
    id: 'demo_006',
    category: 'administrative_notice',
    urgent: false,
    important: true,
    action_required: false,
    status: 'read',
    title: 'Updated attendance policy — effective next week',
    summary: 'David Brown shared the revised Q2 attendance procedure for all teaching staff.',
    sender: { name: 'David Brown', group: 'admin', contact: 'david.brown@example.com' },
    receivers: ['all_staff'],
    subject: 'Revised Q2 attendance policy',
    content:
      'Dear colleagues,\n\nThe revised attendance policy is now published on the staff portal. From next week, all absences must be confirmed in the Parent Portal by 09:30, and unexplained absences will be escalated automatically to the year head.\n\nPlease read the two-page summary before Monday.\n\nRegards,\nDavid Brown',
    timestamp: `${DEMO_OVERLAY_DATE}T08:10:00.000Z`,
    assist: { calendar_patch: noPatch },
    history: ['School portal notice', 'AI classified as administrative_notice'],
  },
  demo_007: {
    id: 'demo_007',
    category: 'class',
    urgent: false,
    important: false,
    action_required: false,
    status: 'read',
    title: 'Question about Chapter 4 practice problems — Emma Smith',
    summary: 'A student asked for help with exercises 12–15 before Friday’s quiz.',
    sender: { name: 'Emma Smith', group: 'student', contact: 'moodle@school.example' },
    receivers: ['sarah.lee'],
    subject: 'Chapter 4 exercises 12–15',
    content:
      'Hi Ms. Lee,\n\nI keep getting a different answer on question 14 in the Chapter 4 worksheet. When I substitute my value back into the equation it does not balance. Could you take a look before Friday’s quiz?\n\nThanks!\nEmma Smith, Class 2A',
    timestamp: `${DEMO_OVERLAY_DATE}T11:24:00.000Z`,
    suggested_reply:
      'Hi Emma,\n\nGreat question — check the sign when you move the constant across the equals sign in step 3. Come and see me during break and we will work through it together.\n\nMs. Lee',
    assist: { calendar_patch: noPatch },
    history: ['Moodle message received', 'AI classified as class'],
  },
  demo_008: {
    id: 'demo_008',
    category: 'admin',
    urgent: false,
    important: false,
    action_required: false,
    status: 'read',
    title: 'Order safety goggles for Lab 2',
    summary: 'Six replacement pairs needed before next week’s chemistry practicals.',
    sender: { name: 'Mark Johnson', group: 'teacher', contact: 'mark.johnson@example.com' },
    receivers: ['sarah.lee'],
    subject: 'Lab 2 consumables',
    content:
      'Hi Sarah,\n\nWe are down to six usable pairs of safety goggles in Lab 2. Could you add a replacement order before next week’s chemistry practicals?\n\nCheers,\nMark',
    timestamp: `${DEMO_OVERLAY_DATE}T07:20:00.000Z`,
    assist: { calendar_patch: noPatch },
    history: ['Email received', 'AI classified as admin'],
  },
  demo_009: {
    id: 'demo_009',
    category: 'general',
    urgent: false,
    important: false,
    action_required: false,
    status: 'read',
    title: 'Library opening hours update',
    summary: 'Starting Monday, the school library opens at 08:00 instead of 08:30.',
    sender: { name: 'School Library', group: 'staff', contact: 'library@school.example' },
    receivers: ['all_staff'],
    subject: 'New library hours',
    content:
      'Dear staff,\n\nFrom next Monday the library will open at 08:00 instead of 08:30 on school days, giving students a quiet place to work before registration.\n\nThe Library Team',
    timestamp: `${DEMO_OVERLAY_DATE}T07:05:00.000Z`,
    assist: { calendar_patch: noPatch },
    history: ['Email received'],
  },
  demo_010: {
    id: 'demo_010',
    category: 'general',
    urgent: false,
    important: false,
    action_required: false,
    status: 'read',
    title: 'Thank you for the science fair brief — Nina Fischer',
    summary: 'Parent feedback on the project timeline for Anna Fischer (1B).',
    sender: { name: 'Nina Fischer', group: 'parent', contact: 'nina.fischer@example.com' },
    receivers: ['sarah.lee'],
    subject: 'Re: Science fair project timeline',
    content:
      'Hi Ms. Lee,\n\nThank you for sending the science fair timeline. Anna is excited about her project and the checklist makes it much easier to plan at home.\n\nWarm regards,\nNina Fischer',
    timestamp: `${DEMO_OVERLAY_DATE}T06:50:00.000Z`,
    assist: { calendar_patch: noPatch },
    history: ['Parent Portal message', 'AI classified as general'],
  },
};

/** Pre-validated Sapient-AI overlay shown on the Home preview and full Calendar. */
export const DEMO_APPLIED_PATCHES: AppliedCalendarPatch[] = [
  {
    sourceEventId: 'demo_002',
    title: meetingPatch.title,
    date: meetingPatch.date,
    start_time: meetingPatch.start_time,
    end_time: meetingPatch.end_time,
    patch_type: 'meeting',
    location: meetingPatch.location,
    savedAt: `${DEMO_OVERLAY_DATE}T09:15:00.000Z`,
  },
];

export const DEMO_GOOGLE_EVENTS: GoogleCalendarEvent[] = [];
export const DEMO_GOOGLE_STATUS: GoogleStatus = {
  connected: false,
  email: null,
  configured: true,
};
export const DEMO_WHATSAPP_STATUS: WhatsAppStatus = {
  login: DEMO_USER.login,
  status: 'disconnected',
  phone: '',
  qr_ready: false,
  lastError: '',
};
