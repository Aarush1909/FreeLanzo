/** Phase 4.3 real Firestore security-rules emulator integration tests.
 * Run: npm install && npm run test:rules (Firebase CLI + Java required).
 * No live Firestore project is contacted; these tests require local emulator.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { initializeTestEnvironment, assertFails, assertSucceeds } from '@firebase/rules-unit-testing';
import {
  doc, getDoc, setDoc, updateDoc, deleteDoc, collection, writeBatch,
  increment, serverTimestamp
} from 'firebase/firestore';

const UID = {
  client: 'client_phase42_test',
  freelancer: 'freelancer_phase42_test',
  third: 'third_phase42_test'
};
const cid = `${UID.client}_${UID.freelancer}`;
const originalRules = readFileSync(new URL('./firestore.rules', import.meta.url), 'utf8');

async function seed(env) {
  await env.withSecurityRulesDisabled(async ctx => {
    const db = ctx.firestore();
    for (const [key, role] of [['client', 'client'], ['freelancer', 'freelancer'], ['third', 'client']]) {
      await setDoc(doc(db, 'users', UID[key]), {
        uid: UID[key], role, email: `${key}@example.test`, provider: 'password',
        displayName: key, verificationRequired: key === 'client',
        createdAt: new Date(), termsAcceptedAt: new Date(), termsVersion: '2026-11-14'
      });
    }
    await setDoc(doc(db, 'publicFreelancers', UID.freelancer), { uid: UID.freelancer, published: true, displayName: 'Freelancer' });
    await setDoc(doc(db, 'conversations', cid), {
      clientUid: UID.client, freelancerUid: UID.freelancer,
      memberUids: [UID.client, UID.freelancer], clientName: 'Client', freelancerName: 'Freelancer',
      createdAt: new Date(), updatedAt: new Date(), lastMessage: '', lastMessageId: '',
      lastSenderUid: '', clientUnread: 0, freelancerUnread: 0,
      clientActive: true, freelancerActive: true
    });
    const png = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScLQfQAAAABJRU5ErkJggg==';
    await setDoc(doc(db, 'conversations', cid, 'contracts', 'offer1'), {
      clientUid: UID.client, freelancerUid: UID.freelancer,
      companyName: 'Test Company', amount: 4000, currency: 'INR', days: ['Mon'],
      startTime: '09:00', endTime: '17:00', timezone: 'Asia/Kolkata',
      workDescription: 'Build a responsive portfolio website', deadline: '2027-01-01',
      paymentTerms: 'completion', paymentDetails: '', signatureMime: 'image/png',
      signatureSize: 100, signatureData: `data:image/png;base64,${png}`,
      status: 'pending', createdAt: new Date(), respondedAt: null
    });
  });
}

function textBatch(db, id, senderUid = UID.client, text = 'Hello from tests') {
  const b = writeBatch(db);
  b.set(doc(db, 'conversations', cid, 'messages', id), {
    senderUid, kind: 'text', text, contractId: '', createdAt: serverTimestamp()
  });
  b.update(doc(db, 'conversations', cid), {
    lastMessage: text, lastMessageId: id, lastSenderUid: senderUid,
    updatedAt: serverTimestamp(),
    [senderUid === UID.client ? 'freelancerUnread' : 'clientUnread']: increment(1)
  });
  return b;
}

test('Phase 4.3 Firestore rule permissions', async () => {
  const env = await initializeTestEnvironment({
    projectId: 'veyro-phase43-tests',
    firestore: { host: '127.0.0.1', port: 8080, rules: originalRules }
  });
  try {
    await seed(env);
    const C = env.authenticatedContext(UID.client, { email: 'client@example.test', email_verified: true }).firestore();
    const CUnverified = env.authenticatedContext(UID.client, { email: 'client@example.test', email_verified: false }).firestore();
    const F = env.authenticatedContext(UID.freelancer, { email: 'freelancer@example.test', email_verified: true }).firestore();
    const X = env.authenticatedContext(UID.third, { email: 'third@example.test', email_verified: true }).firestore();

    const privateRef = doc(F, 'users', UID.freelancer, 'portfolios', 'demo');
    const publicRef = doc(F, 'publicFreelancers', UID.freelancer, 'projects', 'demo');
    const project = { title:'Veyro', category:'Web Development', description:'Portfolio',
      projectUrl:'https://example.com/', createdAt:new Date(), updatedAt:new Date() };
    await assertSucceeds(setDoc(privateRef, project));
    const projectUrls = Array.from({length: 120}, (_, i) => 'https://example.com/' + i);
    const edits = writeBatch(F);
    edits.update(privateRef, {projectUrls});
    edits.set(publicRef, {...project, projectUrls});
    await assertSucceeds(edits.commit());
    await assertFails(updateDoc(privateRef, {projectUrls: 'wrong type'}));
    await assertFails(updateDoc(doc(C, privateRef.path), {projectUrls: []}));
    await assertFails(getDoc(doc(C, privateRef.path)));
    assert.equal((await getDoc(doc(C, publicRef.path))).data().projectUrls.length, 120);
    await assertSucceeds(updateDoc(doc(F,'users',UID.freelancer), {skills:'Skill, '.repeat(50),updatedAt:new Date()}));
    await assertFails(updateDoc(doc(F,'users',UID.freelancer), {skills:'x'.repeat(2001)}));

    // Only members read the shared conversation / chat / offer.
    await assertSucceeds(getDoc(doc(C, 'conversations', cid)));
    await assertSucceeds(getDoc(doc(F, 'conversations', cid)));
    await assertFails(getDoc(doc(X, 'conversations', cid)));
    await assertFails(getDoc(doc(X, 'conversations', cid, 'contracts', 'offer1')));

    // New password accounts must be verified before chat sends.
    await assertFails(textBatch(CUnverified, 'unverified').commit());
    await assertSucceeds(textBatch(C, 'first').commit());
    await assertSucceeds(getDoc(doc(F, 'conversations', cid, 'messages', 'first')));
    await assertFails(getDoc(doc(X, 'conversations', cid, 'messages', 'first')));
    await assertFails(textBatch(X, 'forged', UID.third).commit());

    // User-owned block disallows new sends by EITHER party, not merely the blocker.
    await assertSucceeds(setDoc(doc(C, 'users', UID.client, 'blocked', UID.freelancer), {
      blockedUid: UID.freelancer, createdAt: serverTimestamp()
    }));
    await assertFails(textBatch(C, 'blocked_client').commit());
    await assertFails(textBatch(F, 'blocked_freelancer', UID.freelancer).commit());
    await assertSucceeds(deleteDoc(doc(C, 'users', UID.client, 'blocked', UID.freelancer)));
    await assertSucceeds(textBatch(F, 'unblocked_freelancer', UID.freelancer).commit());

    // Phase 4.3 removes reports. All report reads and writes must be denied.
    const report = {
      reporterUid: UID.client, targetUid: UID.freelancer, conversationId: cid,
      reason: 'spam', details: 'Test that reporting is disabled', status: 'new',
      createdAt: serverTimestamp()
    };
    await assertFails(setDoc(doc(C, 'reports', 'report_disabled'), report));
    await assertFails(getDoc(doc(C, 'reports', 'report_disabled')));
    await assertFails(setDoc(doc(X, 'reports', 'report_fake'), { ...report, reporterUid: UID.third }));

    // Contract status transitions are restricted to the addressed freelancer,
    // and existing signed terms remain immutable to both participants.
    await assertFails(updateDoc(doc(C, 'conversations', cid, 'contracts', 'offer1'), {
      status: 'accepted', respondedAt: serverTimestamp()
    }));
    await assertSucceeds(updateDoc(doc(F, 'conversations', cid, 'contracts', 'offer1'), {
      status: 'accepted', respondedAt: serverTimestamp()
    }));
    await assertFails(updateDoc(doc(C, 'conversations', cid, 'contracts', 'offer1'), { amount: 1 }));
    await assertFails(updateDoc(doc(F, 'conversations', cid, 'contracts', 'offer1'), { status: 'declined' }));

    // Client may close only their own side; closure becomes irreversible,
    // while remaining member can still read retained history.
    await assertFails(updateDoc(doc(X, 'conversations', cid), { clientActive: false }));
    await assertSucceeds(updateDoc(doc(C, 'conversations', cid), {
      clientActive: false, clientName: 'Deleted account',
      lastMessage: 'Conversation closed — account deleted'
    }));
    await assertFails(updateDoc(doc(C, 'conversations', cid), { clientActive: true }));
    await assertFails(textBatch(F, 'after_close', UID.freelancer).commit());
    await assertSucceeds(getDoc(doc(F, 'conversations', cid, 'messages', 'first')));
    assert.equal((await getDoc(doc(F, 'conversations', cid))).data().clientName, 'Deleted account');
  } finally { await env.cleanup(); }
});
