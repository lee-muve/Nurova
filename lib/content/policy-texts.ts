/**
 * The full text of the policies supplied by Nurova Minds (version 1.0,
 * 21 December 2026), as formatted text for the policy pages. Tables in the
 * original documents are written as lists so they read well on phones and can
 * be edited in the dashboard. Once saved in the dashboard, the saved copy is
 * used instead of this one.
 */

const POLICIES = '/resources/policies-and-procedures';
const EMAIL = '<a href="mailto:support1@nurova.co.uk">support1@nurova.co.uk</a>';
const PHONE = '<a href="tel:08081754091">0808 175 4091</a>';
const POLICIES_LINK = `<a href="${POLICIES}">www.nurova.co.uk/resources/policies-and-procedures</a>`;
const PRIVACY_LINK = `<a href="${POLICIES}/patient-privacy-notice">www.nurova.co.uk/resources/policies-and-procedures/patient-privacy-notice</a>`;
const SAFEGUARDING_LEAD = '<a href="mailto:James.McAlpine@muvehealthcare.co.uk">James.McAlpine@muvehealthcare.co.uk</a>';

/** The point-by-point summary at the top of the terms, also shown in the booking pop-up. */
export const TERMS_AT_A_GLANCE = `<ul>
<li>We assess adults (18 and over) for ADHD and autism. We are not a crisis service.</li>
<li>We tell you the full price before you book, and what it does and does not include.</li>
<li>You pay once, when you book your initial screening call. That one payment covers your whole assessment. We only charge more if you ask for an extra service, or if you cancel late or miss an appointment (see sections 9 and 10).</li>
<li>If we find our service is not right for you, we will tell you why in writing and refund you.</li>
<li>We cannot promise a diagnosis. You pay for a careful assessment, not a particular result.</li>
<li>Whatever the outcome, you will get a report with practical recommendations based on your needs.</li>
<li>If you give us 5 days or more notice, you can cancel for a full refund or move your appointment free of charge. Less notice means a smaller refund or none. Your feedback appointment can be moved but not refunded (see section 10).</li>
<li>(When our titration service is available:) Your GP does not have to agree to prescribe medication we recommend. We explain what happens if they say no.</li>
<li>We keep your information private, unless we have to share it to keep you or someone else safe. Our safeguarding arrangements are in section 14.</li>
<li>If something goes wrong, tell us. We will listen and put it right if we can.</li>
</ul>`;

/** Section 22: what people confirm when they book, also shown in the booking pop-up. */
export const TERMS_AGREEMENT = `<ul>
<li>you have read and understood these terms, and had the chance to ask questions</li>
<li>you understand that a diagnosis is not guaranteed</li>
<li>if you later use our titration service, you understand that your GP does not have to agree to shared care</li>
<li>you agree to us contacting your GP and, with your permission, someone who knows you well</li>
<li>you agree to us contacting you by email, text or phone</li>
<li>you understand that you pay the full fee when you book your initial screening call</li>
<li>if your initial screening call is within 14 days of booking, you are asking us to start your assessment before your 14-day right to cancel ends</li>
<li>you understand that if we finish everything your fee covers within those 14 days, including your report and feedback, you lose your right to cancel</li>
</ul>`;

export const TERMS_AND_CONDITIONS = `<h2>Terms and conditions for adults having an ADHD or autism assessment</h2>
<p>Private-pay and NHS-referred patients · Version 1.0</p>
<ul>
<li><strong>Document:</strong> Terms and conditions (adults)</li>
<li><strong>Version:</strong> 1.0</li>
<li><strong>Effective from:</strong> 21 December 2026</li>
<li><strong>Next review:</strong> December 2027, or sooner if the law or regulation changes</li>
<li><strong>Owner:</strong> Registered Manager</li>
<li><strong>Other formats:</strong> You can ask for this document in large print, Easy Read, audio, or as a plain text file. Email ${EMAIL}.</li>
</ul>
<h3>Our terms at a glance</h3>
${TERMS_AT_A_GLANCE}
<p>These terms are written in plain English. If anything is unclear, please ask us before you book. We would rather answer a question now than have you feel unsure later.</p>

<h2>1. About these terms</h2>
<p>These terms are the agreement between you and Nurova Minds. They explain what we will do for you, what we ask of you, and what happens if plans change.</p>
<p>Please read them before you book. When you book, we will ask you to confirm that you have read and agree to them. We will also send you a copy with your booking confirmation.</p>
<p>These terms sit alongside our other policies. The most important ones are:</p>
<ul>
<li>our Privacy Notice (how we use your information)</li>
<li>our Feedback, Concerns and Complaints Policy</li>
<li>our Refund and Cancellation Policy</li>
<li>our Safeguarding Policy</li>
<li>our Medication and Shared Care Policy (when our titration service is available)</li>
</ul>
<p>You can find them at ${POLICIES_LINK}, or ask us for a copy.</p>
<p>Nothing in these terms takes away your legal rights as a consumer.</p>

<h2>2. Who we are</h2>
<p>Nurova Minds is the trading name of Nurova Minds Limited, a company registered in England and Wales, company number 14237618. Our registered office is Suite 1, Aqueous II, Aston Cross Business Park, Birmingham B6 5RQ.</p>
<p>We have applied to register with the Care Quality Commission (CQC), the independent regulator of health care in England. Once our registration is complete, we will add our registration number and a link to our latest CQC report here.</p>
<p>Everyone who assesses you is a qualified professional registered with their regulator. For example:</p>
<ul>
<li>psychiatrists with the General Medical Council (GMC)</li>
<li>psychologists and occupational therapists with the Health and Care Professions Council (HCPC)</li>
<li>nurses and nurse prescribers with the Nursing and Midwifery Council (NMC)</li>
<li>speech and language therapists with the HCPC</li>
</ul>
<p>Your ADHD or autism diagnosis is always made by a clinician with specialist training and experience in that assessment, in line with NICE guidance. We will tell you their profession before you book.</p>
<p>You can check any of our clinicians on their regulator’s public register. We will tell you their name and registration number before your appointment.</p>
<p>Contact us: ${PHONE}, ${EMAIL}, Suite 1, Aqueous II, Aston Cross Business Park, Birmingham B6 5RQ. Our office is open 9am to 5pm, Monday to Friday, except bank holidays. We reply to emails within 1 working day.</p>

<h2>3. Who our service is for</h2>
<h3>Who we can help</h3>
<p>We assess adults aged 18 and over who live in England. We assess for ADHD or autism.</p>
<h3>Who we cannot assess</h3>
<p>Our team checks these points from your initial screening form and on your initial screening call. We cannot assess you if:</p>
<ul>
<li>you are under 18</li>
<li>you do not live in England</li>
<li>you already have a diagnosis of the condition you want us to assess (if you have an ADHD diagnosis and want treatment, your GP or an ADHD medication service can help)</li>
<li>you are being assessed or treated for the same condition somewhere else, or you are on another provider’s waiting list for it (this does not apply if the NHS is moving your referral to us under Right to Choose)</li>
<li>you do not agree to us contacting you about your assessment</li>
</ul>
<p>If you had an ADHD or autism assessment in the last 12 months, our clinical lead decides whether a new assessment would help, for example because there is significant new information (see section 15 on second opinions).</p>
<h3>When a clinician looks first</h3>
<p>If anything in your initial screening form or on your initial screening call suggests that an assessment may not be safe, suitable or reliable for you at the moment, our clinical lead reviews it before we go ahead, and may speak to you. This is not a refusal.</p>
<p>The clinical lead may decide that you can go ahead, that you can go ahead with some changes (for example, a face-to-face or longer assessment), that we need more information first, or that it is better to pause your assessment until you have the right support in place.</p>
<p>Having a mental health condition, a learning disability, communication needs or another diagnosis does not on its own stop you being assessed. We look at each person individually.</p>
<p>This is not about turning people away. It is about making sure you get the right help, at the right time, from the right service.</p>
<h3>Checking we are the right service for you</h3>
<p>When you book your initial screening call, we email you an initial screening form. It asks about you, your health, your safety and anything that would help you take part. It takes about 10 minutes. If we have not received it within 4 days, we will phone you and offer to help you complete it.</p>
<p>A member of our team checks your answers and goes through them with you on your initial screening call. Our team does not make clinical decisions. If your answers raise anything that needs a clinician’s view, our clinical lead reviews it, usually within 5 working days, and may speak to you. If your answers suggest you may be at risk, a clinician will contact you the same working day.</p>
<p>If we cannot assess you, or we pause your assessment, we will tell you why in writing within 5 working days. We will help you find a better option, not just give you a phone number, and we will refund your fee in full.</p>
<p><strong>We are not a crisis service.</strong> <em>If you are in danger now, call 999 or go to A&amp;E. For urgent mental health help in England, call 111 and choose the mental health option. Samaritans are there day and night on 116 123 (free). Text SHOUT to 85258 for free text support.</em></p>

<h2>4. What we tell you before you book</h2>
<p>You should be able to make a clear choice before you commit. Before you book, we will tell you in writing:</p>
<ul>
<li>the total price of the assessment, and what is included</li>
<li>the price of anything that is not included, such as medication titration or follow-up appointments</li>
<li>roughly how long you will wait for your first appointment and for your report</li>
<li>who will assess you, and their professional background</li>
<li>how the assessment works, and how long each appointment lasts</li>
<li>that a private assessment does not guarantee that your GP or the NHS will accept our findings or prescribe medication</li>
<li>that a diagnosis is not guaranteed</li>
</ul>
<h3>If the NHS is paying for your assessment</h3>
<p>If you have been referred to us through the NHS, for example under Right to Choose, the NHS pays us and you will not be charged for the assessment itself. Some parts of these terms, such as the sections on fees and refunds, will not apply to you. We will tell you which parts do apply when we confirm your referral.</p>
<p>We do not advertise NHS-funded assessments directly to the public. We only accept NHS-funded referrals through the proper referral route.</p>
<p>If the NHS is paying for your assessment and you miss two appointments without telling us, we may discharge you back to the service that referred you, as our NHS contract requires. We will write to you and to them to explain.</p>

<h2>5. How our assessment works</h2>
<p>We follow national best-practice guidance, including NICE guidance on ADHD (NG87) and on autism in adults (CG142). Our assessments are designed to be thorough and fair.</p>
<h3>What usually happens</h3>
<ol>
<li><strong>Initial screening.</strong> You book and pay for a 30-minute initial screening call, and fill in a short initial screening form. Our team checks we are the right service for you, with a clinician where needed. <em>Roughly how long:</em> form within 4 days; check usually completed by day 7 (up to 5 more working days if a clinician needs to review).</li>
<li><strong>Booking and pre-assessment pack.</strong> We book your assessment and send your pre-assessment pack the same day. The pack includes questionnaires for you and one for someone who knows you well. <em>Roughly how long:</em> assessment offered within 28 days; pack back within 14 days (by day 12 to keep your assessment date).</li>
<li><strong>Assessment appointment(s).</strong> ADHD: one 90-minute online appointment with a qualified clinician. Autism: two appointments (ADOS-2 and ADI-R), each with a different clinician. <em>All appointments are online.</em></li>
<li><strong>Second-clinician check.</strong> A second registered clinician reviews your assessment before any outcome is shared. <em>Roughly how long:</em> within 10 days of your assessment.</li>
<li><strong>Feedback appointment.</strong> The clinician explains what they found and talks through next steps with you. <em>Roughly how long:</em> 30 minutes, within 14 days of your assessment.</li>
<li><strong>Your report.</strong> A written report with the outcome and practical recommendations, a written summary, and a letter to your GP. <em>When:</em> on the day of your feedback appointment.</li>
</ol>
<h3>Your pre-assessment pack</h3>
<p>The pack includes a background questionnaire, short questionnaires about mood, anxiety, quality of life, ADHD traits and autistic traits, and a questionnaire for someone who knows you well (an informant). It takes about 40 to 50 minutes and you can do it in parts. None of the questionnaires gives a diagnosis on its own.</p>
<ul>
<li>You have 14 days to return your pack. We send reminders on days 7, 9 and 12, and phone you on day 12 to offer help.</li>
<li>Your assessment can only go ahead once your pack is back. If it is not back by day 12, we move your assessment to a later date at no extra cost.</li>
<li>If we have not heard from you by day 28 after sending the pack, we close your assessment and write to explain how to restart it. Before we close it, we check whether you need extra support. If we close it, we refund you your fee in full.</li>
<li>Your informant must be 18 or over. If no one can complete the informant questionnaire, your assessment can still go ahead.</li>
<li>For an autism assessment, part of the process (the ADI-R) is an interview with someone who knew you well as a young child, usually a parent. If no one can do this, we will talk to you before your assessment about other ways to gather this information, and how it may affect the outcome.</li>
</ul>
<h3>Looking at the whole picture</h3>
<p>ADHD and autism can look like, or happen alongside, other things, such as anxiety, depression, trauma, sleep problems or physical health conditions. A good assessment considers all of these. Our clinicians will look at other possible explanations for your difficulties, so that the outcome is as accurate as possible.</p>
<p>Where it would help, more than one professional may be involved in your assessment, for example a psychiatrist and a psychologist. We will tell you if this applies to you.</p>
<h3>Reasonable adjustments</h3>
<p>Tell us anything that would make the assessment easier for you. For example, breaks, a quieter room, cameras off for part of an online session, written questions in advance, more time for your questionnaires, a longer or split appointment, or bringing someone with you. We will do our best to make reasonable adjustments, and we never charge for them.</p>
<h3>Your consent</h3>
<p>We will explain what the assessment involves and ask for your consent before we start. You can stop or pause the assessment at any time. If you do, see section 10 about fees.</p>

<h2>6. The outcome of your assessment</h2>
<p><strong>Please read this before you book.</strong> <em>We cannot promise that you will get a diagnosis. You are paying for a careful, independent clinical opinion, not for a particular result. The fee is the same whatever the outcome.</em></p>
<p>We do not give a diagnosis on the day of your assessment. A second registered clinician checks every assessment before we share the outcome with you, at your feedback appointment.</p>
<p>There are three possible outcomes:</p>
<ul>
<li><strong>A diagnosis.</strong> The clinician finds that you meet the criteria for ADHD or autism.</li>
<li><strong>No diagnosis.</strong> The clinician finds that you do not meet the criteria. This does not mean your difficulties are not real.</li>
<li><strong>Not clear yet.</strong> Sometimes the clinician needs more information, or thinks another condition needs to be looked at first. Your case may then go to a wider team review. We will tell you before your feedback date if this will take longer, and explain what happens next. There is no extra cost for this.</li>
</ul>
<h3>Support based on your needs, whatever the outcome</h3>
<p>A diagnosis is only part of the picture. Whatever the outcome, your report will describe your strengths, the areas you find hard, and practical recommendations for support at home, at work or in education. You should not need a diagnosis to get useful help, and we will point you to support that is right for you.</p>
<p>If you are disappointed or unsure about the outcome, you can ask for a follow-up conversation. See section 15 on second opinions and section 17 on concerns.</p>

<h2>7. Your report</h2>
<p>We send your report and GP letter on the same day as your feedback appointment. If it will take longer, we will tell you why.</p>
<p>We will send it to you securely by encrypted email or through our patient portal.</p>
<p>We will send a copy to your GP, unless you tell us not to. We strongly recommend that your GP has a copy, because it helps them support you.</p>
<p>You can ask us to correct any factual mistakes in your report within 14 days of receiving it. The clinician’s professional opinion will not change unless new information comes to light.</p>
<p>The report is yours to share as you choose, for example with an employer or university.</p>

<h2>8. After your assessment</h2>
<h3>If medication might help (ADHD)</h3>
<p>At launch, we provide assessments only. We do not yet offer medication, titration or prescribing. If you are diagnosed with ADHD and would like to consider medication, we will explain your options and, with your consent, refer you on.</p>
<p>(When our titration service is available:) A specialist prescriber works with you to find the right medicine and dose safely, with regular check-ins. Titration costs extra. We will give you the full price in writing before you agree to it.</p>
<p>(When our titration service is available:) Before you start medication, we will check your physical health, including your blood pressure, heart rate, height and weight. We may ask for an ECG (heart tracing) if needed.</p>
<h3>Shared care with your GP (when our titration service is available)</h3>
<p>Once your dose is stable, we may ask your GP to take over prescribing. This is called a shared care agreement.</p>
<p><strong>Important: your GP does not have to agree.</strong> <em>GPs can choose whether or not to accept shared care from a private provider. Many do, but some do not. If your GP says no, you may need to keep getting your prescription privately. This means paying for the medicine and for regular reviews. Please check with your GP practice before you book if this matters to you.</em></p>
<p>(When our titration service is available:) Private prescription costs are about (£X to £Y a month) for the medicine plus (£X) for each review.</p>
<p>A diagnosis from us does not entitle you to NHS treatment, and does not change your place on any NHS waiting list.</p>
<h3>Ongoing reviews (when our titration service is available)</h3>
<p>ADHD medication should be reviewed at least once a year. If we are still prescribing for you, we will offer you regular reviews. We will also talk with you about whether you still need medication, and how to stop safely if you decide to.</p>
<h3>Support after diagnosis</h3>
<p>We know that many people feel they are left on their own after a diagnosis. Your feedback appointment includes information about ADHD or autism, what helps and what to do next, whatever the outcome. We also send you a post-assessment information pack and will point you to trusted local and national organisations.</p>
<p>After your feedback appointment, you are discharged from our service unless we agree further work with you.</p>

<h2>9. Fees and payment</h2>
<p>Our current prices are on our website at <a href="/">www.nurova.co.uk</a>. We will confirm your price in writing before you book. The price you agree is the price you pay, unless you ask for extra services.</p>
<p>You pay the full fee once, when you book your initial screening call. That one payment covers every stage of your assessment, from the initial screening call to your report. We do not charge you again for any part of it. The only extra charges are for extra services you ask for (see below), or for a late cancellation or missed appointment (see section 10).</p>
<ul>
<li><strong>Adult ADHD assessment: £700.</strong> Covers the initial screening call, pre-assessment pack, 90-minute assessment, second-clinician check, feedback appointment, report and GP letter. Paid in full when you book your initial screening call.</li>
<li><strong>Adult autism assessment: £1,150.</strong> Covers the initial screening call, pre-assessment pack, ADOS-2 and ADI-R assessments with two clinicians, second-clinician check, feedback appointment, report and GP letter. Paid in full when you book your initial screening call.</li>
<li><strong>Medication titration (ADHD):</strong> not available at launch.</li>
<li><strong>Medication review:</strong> not available at launch.</li>
</ul>
<p>There is no VAT on our assessment services.</p>
<p>You pay through our secure payment system, Semble Pay. You can pay by card, Apple Pay or Google Pay, or spread the cost with Klarna (see below). We will never ask you to pay into a different bank account by email. If you get a message like this, call us first.</p>
<p>If we need more information before we can reach an outcome, such as school reports or other records, we will tell you first if this costs extra, and we will not go ahead without your agreement.</p>
<p>If you are struggling to pay, talk to us. You can also spread the cost with Klarna (see below).</p>
<p>If you are using health insurance, please check with your insurer what they will cover. You will need to pay anything they do not cover.</p>
<h3>Paying with Klarna</h3>
<p>You can choose to spread the cost using Klarna, for example Pay in 3 or Pay in 30 days. This is optional. You can always pay us directly instead.</p>
<p><strong>What Klarna is responsible for</strong></p>
<p>If you choose Klarna, you are taking out a loan with Klarna, not with us. Your agreement about the loan is between you and Klarna. This means Klarna, not Nurova Minds, is responsible for:</p>
<ul>
<li>deciding whether to lend to you, including any credit or affordability checks</li>
<li>your repayment dates and amounts</li>
<li>any fees or charges if you miss a payment</li>
<li>any effect on your credit file</li>
<li>questions or complaints about the loan itself</li>
</ul>
<p>Klarna is authorised and regulated by the Financial Conduct Authority (FCA). If you are unhappy with how Klarna handles a complaint about your loan, you may be able to go to the Financial Ombudsman Service.</p>
<p><strong>What we are still responsible for</strong></p>
<p>Paying with Klarna does not change our responsibility for your assessment. Everything in these terms still applies, including your right to cancel and get a refund, and your rights if our service is not provided with reasonable care and skill. Our cancellation and refund terms in section 10 are exactly the same whether you pay by card or with Klarna.</p>
<p><strong>If you cancel after paying with Klarna</strong></p>
<ul>
<li><strong>You get a full refund:</strong> Klarna cancels any payments you still have to make, and pays back any you have already made.</li>
<li><strong>You get a 50% refund:</strong> Klarna takes the refund off the payments you still owe first. If you have already paid more than you now owe, Klarna pays you back the difference.</li>
<li><strong>You move your appointment free of charge:</strong> nothing changes. You keep paying Klarna as agreed.</li>
<li><strong>You cancel with less than 24 hours’ notice, or do not attend:</strong> nothing changes. You must keep paying Klarna, even though you have lost the fee for that appointment. Any new booking is paid for separately.</li>
</ul>
<p>We send refunds to Klarna, not to you directly. Once we have processed it, a Klarna refund can take up to 14 working days to reach you.</p>
<p>Cancelling an appointment does not stop your Klarna payments on its own. They only change if you are due a refund.</p>
<p>Klarna refunds can usually only be made within 180 days of your original payment. If a refund is due after that, we will contact you to agree another way to pay it.</p>
<p>For purchases between £100 and £30,000, the law also gives you the right to claim from Klarna if something goes wrong with our service. This is extra protection. It does not replace your rights against us.</p>
<p><strong>Before you choose Klarna</strong></p>
<p>Klarna is a form of borrowing. Missing payments could affect your credit rating and make it harder to borrow in future. Please only use it if you are sure you can make the repayments. If you are worried about money, free, confidential help is available from MoneyHelper (<a href="https://www.moneyhelper.org.uk" target="_blank" rel="noopener noreferrer">moneyhelper.org.uk</a>) or StepChange (<a href="https://www.stepchange.org" target="_blank" rel="noopener noreferrer">stepchange.org</a>). We will never pressure you to use Klarna.</p>

<h2>10. Changing or cancelling your appointment</h2>
<p>This section explains what happens if you need to cancel or move an appointment that you are paying for yourself, or that someone else is paying for on your behalf. It does not apply if the NHS is paying for your assessment. Our full Refund and Cancellation Policy is at ${POLICIES_LINK}. In the first 14 days after you book, you also have a legal right to cancel (at the end of this section). If that right and the list below give different results, you get whichever is better for you.</p>
<p>We set aside specialist time for each person and prepare for your appointment in advance. If you cancel late, it is hard for us to offer that time to someone else who is waiting. These terms try to be fair to you and to everyone on our waiting list.</p>
<p>You pay one fee for your whole assessment (£700 for ADHD, £1,150 for autism), and we take it when you book your initial screening call. Your later appointments (your assessment and your feedback appointment) do not carry a separate charge. So in this section, “the fee” means the full fee you paid, whichever appointment you cancel or miss. “The standard fee” means the full fee for your assessment at the time you rebook.</p>
<h3>How to cancel or move an appointment</h3>
<p>Email us at ${EMAIL} as soon as you know you cannot make it.</p>
<p>We count your notice from the time we receive your email, up to the start time of your appointment. If you email outside office hours, we still count it from the time it arrives.</p>
<p>We will always confirm in writing what happens next. This will say how much notice you gave, and whether you get a refund, a new date, or need to pay for a new booking.</p>
<h3>What happens when you cancel</h3>
<p>This applies to your initial screening call and assessment appointments. Your feedback appointment is different: see the note below.</p>
<ul>
<li><strong>5 days (120 hours) or more notice:</strong> a full refund, or move your appointment free of charge. Nothing to pay if you move it; your full fee carries over to the new date.</li>
<li><strong>Less than 5 days, but 24 hours or more:</strong> a 50% refund, or move your appointment free of charge. Nothing to pay if you move it; your full fee carries over to the new date.</li>
<li><strong>Less than 24 hours:</strong> no refund; you lose the fee. You can book a new appointment at 50% of the standard fee. You pay this on top of the fee you have already paid.</li>
<li><strong>You do not attend (or join too late for the appointment to go ahead):</strong> no refund; you lose the fee. You can book a new appointment at the full standard fee. You pay this on top of the fee you have already paid.</li>
</ul>
<p><strong>Please note.</strong> <em>If you choose a refund, your booking ends. If you want to come back later, you will need to make a new booking at the price at that time. If you cancel with less than 24 hours’ notice, or do not attend, you lose the fee you paid. Any new appointment is a separate booking. Moving or rebooking an appointment never affects your care, your assessment outcome, or how we treat you.</em></p>
<p><strong>Your feedback appointment.</strong> <em>By the time of your feedback appointment, your assessment has been done and your report has been written and checked by a second clinician. If you cancel your feedback appointment, you can move it free of charge if you give at least 24 hours’ notice, but we do not refund your fee.</em></p>
<h3>Moving your appointment</h3>
<p>If you give at least 24 hours’ notice, you can move your appointment at no extra cost.</p>
<p>We will offer you the earliest suitable dates we have. New dates depend on when our clinicians are available.</p>
<p>Any questionnaires you have already filled in will usually still count. Your clinician will tell you if they need anything new.</p>
<h3>Refunds</h3>
<p>We only pay refunds back to the original payment method, such as the card or Klarna plan used to pay. If someone else paid on your behalf, the refund goes back to them.</p>
<p>We process refunds within 5 to 10 working days of confirming your cancellation. If you are cancelling under your 14-day legal right (see below), we always refund you within 14 days of the day you tell us. How long the money then takes to reach you depends on your bank or card provider. For Klarna, see section 9.</p>
<p>Refunds are worked out on the fee you paid for your assessment. They do not include separate charges for any other services we have already given you.</p>
<h3>Exceptional circumstances</h3>
<p>We know that things sometimes happen that nobody can plan for, and that neurodivergent people can face unexpected difficulties. In exceptional circumstances, such as a bereavement, an emergency hospital stay or a sudden change in your health, we may be able to change or waive these charges.</p>
<p>Please tell our team what has happened. Our Managing Director will decide, and we will confirm the decision and the reasons to you in writing.</p>
<p>If you miss an appointment, we will try to contact you to check you are OK and to explain your options.</p>
<h3>Your legal right to cancel within 14 days</h3>
<p>Nothing in this section affects your legal rights. Because you book online, the law gives you 14 days from the day you book to cancel for any reason.</p>
<ul>
<li>If you cancel within the 14 days and none of your appointments has taken place, we refund you in full, whatever the list above says.</li>
<li>If you ask us to hold your initial screening call, or any other appointment, within the 14 days, you are asking us to start early. If you then cancel within the 14 days, we keep a set amount for each appointment that has already taken place, and refund the rest: (£100) for your initial screening call, and (£350) for each assessment appointment (your ADHD assessment, or your autism ADI-R and ADOS-2 appointments). If none of your appointments has taken place, you get a full refund. We will tell you how much and why.</li>
<li>If we finish everything your fee covers within the 14 days (your initial screening call, assessment, report and feedback), your right to cancel ends at that point. We will ask you to confirm that you understand this when you book.</li>
<li>Once your whole assessment has been completed, this right no longer applies.</li>
</ul>
<p>To cancel, email ${EMAIL} or use the cancellation form we send with your booking confirmation. Where the law gives you a better outcome than the list above, the law applies. Where the list gives you a better outcome, the list applies.</p>

<h2>11. If we need to change or cancel</h2>
<p>If we need to cancel or move your appointment, for example because a clinician is ill, we will contact you as soon as we can.</p>
<p>You can then choose a full refund, or the next available appointment at no extra cost.</p>
<p>The notice periods in section 10 do not apply when we cancel.</p>
<p>If we have to stop your assessment for clinical reasons (for example, if we find you need a different service first), we will explain why in writing, help you get the right support, and refund you your fee in full.</p>

<h2>12. Online appointments</h2>
<p>We use Semble video, a secure video system. We will send you a link before each appointment.</p>
<p>Please join from a private, quiet place where you will not be overheard, using a charged device with a good internet connection. Please do not join while you are driving. It is fine to have someone with you if you want support, but please tell the clinician.</p>
<p>Please give us a phone number we can reach you on during the appointment. At the start, the clinician will check where you are and that it is safe and private to talk. If it is not, they may stop the session and rebook it at no cost.</p>
<p>Please do not record any appointment unless we have both agreed in writing. We do not record appointments without your agreement. If you agree to our AI note-taking assistant (section 13), it listens to the appointment to draft notes. Any audio and transcript are kept only for the period set in our records retention settings, then deleted.</p>
<p>If the connection drops, the clinician will try to reconnect for 10 minutes, then call you by phone. If we cannot carry on, we will rebook you at no cost.</p>
<p>Online appointments are not right for everyone. If you would prefer to meet in person, ask us.</p>

<h2>13. Your information and privacy</h2>
<p>We take your privacy seriously. We follow the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018. We have applied to register with the Information Commissioner’s Office (ICO), application reference C211760.</p>
<p>We only collect the information we need to assess you and look after you safely.</p>
<p>We store your records securely on Semble, our secure clinical record system.</p>
<p>We keep your records for 20 years after your last contact with us, in line with NHS records guidance. Then we securely destroy them.</p>
<p>You have the right to see the information we hold about you. Ask us in writing. We will reply within one month.</p>
<p>Your clinicians talk about their work with senior colleagues to make sure your care is safe and of good quality. This is called clinical supervision. They keep your identity private wherever possible.</p>
<p>We may use anonymous information (that cannot identify you) to check and improve the quality of our service, and to share with the NHS and regulators as required.</p>
<h3>Our AI note-taking assistant</h3>
<p>With your consent, our clinicians may use Heidi, an AI clinical scribe, to take notes during your appointments and draft parts of your letters and report. This lets your clinician give you their full attention. At the start of each appointment, your clinician will ask you, and anyone with you, for consent and record your answer. Your clinician reads, checks and corrects everything Heidi drafts before it is saved or sent. Heidi does not make any clinical decisions or suggest a diagnosis. If you say no, your clinician takes notes in the usual way and your care is not affected. This consent is about how your appointment is run. Our legal reasons for using your health information are explained in our Privacy Notice.</p>
<p>Our Privacy Notice has the full details: ${PRIVACY_LINK}.</p>

<h2>14. Safeguarding and sharing information</h2>
<h3>What safeguarding means</h3>
<p>Safeguarding means protecting people’s right to live safely, free from abuse and neglect. Everyone at Nurova Minds has a duty to help keep you, and anyone you tell us about, safe. This includes children and adults who may be at risk.</p>
<p>Abuse can take many forms. For example, it can be physical, emotional, sexual, financial or domestic abuse, neglect, exploitation or discrimination. It can also include coercive control, modern slavery and radicalisation.</p>
<h3>How we keep you safe</h3>
<ul>
<li>Our Designated Safeguarding Lead is James McAlpine. You can contact them at ${SAFEGUARDING_LEAD}. They make sure we deal with any concern properly.</li>
<li>All our staff have the right level of DBS (criminal record) check for their role. Our clinicians have enhanced checks, including the barred lists. We repeat these at least every 3 years.</li>
<li>All our staff are trained in safeguarding adults and children. They refresh this training at least every 3 years.</li>
<li>Our clinicians follow their professional codes of conduct and keep clear professional boundaries. They will never ask to meet you outside of appointments, contact you on personal social media, or ask you for money beyond our agreed fees.</li>
<li>You can ask for a chaperone or bring someone you trust to any appointment.</li>
</ul>
<h3>If we are worried about you or someone else</h3>
<p>Assessments can bring up difficult memories or feelings. If you tell us something that makes us worried about your safety or someone else’s, we will:</p>
<ul>
<li>listen to you and take you seriously</li>
<li>talk to you about our concern and, wherever possible, agree with you what happens next</li>
<li>respect your wishes as far as we safely can, because you have the right to make your own decisions</li>
<li>only share what is needed, with the people who need to know, such as your GP, the local authority adult or children’s safeguarding team, or, in an emergency, the police or ambulance service</li>
</ul>
<p>Sometimes we must share information even if you do not agree, for example if a child is at risk, if other people could be harmed, or if the law requires it. Wherever it is safe, we will tell you first.</p>
<h3>If you are worried about something</h3>
<p>If you are worried about your own safety, someone else’s safety, or how any member of our staff has behaved towards you, please tell us. Contact our Designated Safeguarding Lead, James McAlpine, at ${SAFEGUARDING_LEAD}. You can also contact your local council’s adult social care team directly. You can read our full Safeguarding Policy at ${POLICIES_LINK}.</p>
<h3>Who we share with</h3>
<p>We will ask your permission before sharing information about you, except in the situations described below. We usually share information with:</p>
<ul>
<li>your GP, so that your health records are complete</li>
<li>the person who gives information about your childhood, but only to ask them questions, not to tell them about your assessment</li>
<li>the NHS body that referred you, if the NHS is paying for your assessment</li>
</ul>
<h3>When we may share without your permission</h3>
<p>Very occasionally, we may need to share information without your permission. This would only be:</p>
<ul>
<li>if we believe you or someone else (especially a child or an adult at risk) is at risk of serious harm</li>
<li>if a court orders us to</li>
<li>if the law requires it, for example to prevent serious crime</li>
</ul>
<p>Wherever it is safe to do so, we will talk to you first and tell you what we are sharing and why.</p>
<h3>Driving</h3>
<p>Some conditions, and some medicines, can affect driving. If this applies to you, your clinician will explain your responsibility to tell the DVLA.</p>

<h2>15. Second opinions</h2>
<p>If you disagree with the outcome of your assessment, tell us. Our clinical lead will review your assessment and report. Where appropriate, your case will be discussed at a wider team review (a complex multidisciplinary team meeting), chaired by a senior clinician. This is free.</p>
<p>If you had an ADHD or autism assessment somewhere else in the last 12 months, we will not usually reassess you. This is because a repeat assessment so soon is unlikely to be reliable. Instead, we may be able to review the earlier report.</p>
<p>We cannot accept a diagnosis made by another provider without checking it meets national standards. If we have concerns about an earlier report, we will explain them to you.</p>

<h2>16. How we work together</h2>
<h3>What you can expect from us</h3>
<ul>
<li>to be treated with dignity, respect and kindness</li>
<li>clear information, in a format that works for you</li>
<li>to be listened to, and to have your experiences taken seriously</li>
<li>fair treatment, whatever your age, disability, sex, gender identity, race, religion or belief, sexual orientation, or any other part of who you are</li>
<li>replies to emails within 1 working day and to phone messages by the end of the next working day</li>
<li>regular updates while you wait, with the date of your next step and who to contact</li>
</ul>
<h3>What we ask of you</h3>
<ul>
<li>to give us honest and complete information, so that your assessment is accurate</li>
<li>to tell us if your contact details or health change</li>
<li>to tell us early if you cannot make an appointment</li>
<li>to treat our staff with respect</li>
</ul>
<p>We understand that assessments can be stressful, and that people sometimes feel upset or frustrated. We will always try to talk things through. But we will not accept threats, abuse or violence towards our staff. If this happens, we may end our service to you. We will tell you in writing and explain how to get support elsewhere. You will not get a refund of your fee.</p>

<h2>17. Feedback, concerns and complaints</h2>
<p>We want to hear from you, whether it is a compliment, a suggestion or a complaint. Raising a concern will never affect the care you get from us.</p>
<p>Talk to your clinician or our team at ${EMAIL} or ${PHONE}. Many things can be sorted out quickly this way.</p>
<p>If you want to make a formal complaint, you can do this in writing, by email, by phone, or in another way that works for you. We will acknowledge it within 3 working days and aim to give you a full reply within 20 working days.</p>
<p>Our full Feedback, Concerns and Complaints Policy is at ${POLICIES_LINK}.</p>
<h3>If you are not happy with our reply</h3>
<ul>
<li><strong>If your assessment was paid for by you or your insurer:</strong> an independent review by a senior reviewer from outside Nurova Minds, arranged by us at no cost to you. We have applied to join the Independent Sector Complaints Adjudication Service (ISCAS). Once our membership is confirmed, ISCAS will carry out this review instead, and we will update these terms.</li>
<li><strong>If your assessment was paid for by the NHS (for example, Right to Choose):</strong> the NHS body that referred you, or the Parliamentary and Health Service Ombudsman.</li>
</ul>
<p>You can also tell the Care Quality Commission about your experience at any time. The CQC does not investigate individual complaints, but it uses what people say to decide when and where to inspect.</p>
<p>If your concern is about the conduct of a particular clinician, you can contact their professional regulator (see section 2).</p>

<h2>18. Our responsibility to you</h2>
<p>We will provide our service with reasonable care and skill, and in line with professional standards and national guidance.</p>
<p>If we do not, tell us. We will try to put it right. If we cannot, you may be entitled to some or all of your money back. These are your rights under the Consumer Rights Act 2015.</p>
<p>We are not responsible for losses we could not have reasonably expected, or for losses caused by information you gave us that was wrong or incomplete.</p>
<p>Nothing in these terms limits our responsibility if our negligence causes death or personal injury, or for anything else the law does not let us limit.</p>
<p>Whether or not to act on our advice is your choice.</p>
<p>We hold professional indemnity insurance.</p>
<h3>Things outside our control</h3>
<p>Sometimes things happen that nobody can control, such as severe weather, a pandemic, or a major IT failure. If this affects your appointment, we will tell you as soon as we can and rebook you. If the delay is long and you no longer want to go ahead, we will refund you for anything you have not received.</p>

<h2>19. Changes to these terms</h2>
<p>We review these terms at least once a year, and when the law or regulation changes. If we make a change that affects you, we will tell you in writing before it applies. The terms that were in place when you booked will apply to your current assessment, unless the change is required by law or is in your favour.</p>

<h2>20. The legal bits</h2>
<ul>
<li>This agreement is between you and Nurova Minds. Nobody else can enforce it.</li>
<li>If a court decides that part of these terms is not valid, the rest still applies.</li>
<li>If we do not enforce a term straight away, we can still enforce it later.</li>
<li>These terms are governed by the law of England and Wales. If you live in Scotland or Northern Ireland, you can bring a claim in your local courts.</li>
</ul>

<h2>21. Words we use</h2>
<ul>
<li><strong>Assessment:</strong> the process a clinician uses to find out whether you meet the criteria for ADHD or autism, and what support might help.</li>
<li><strong>Clinician:</strong> a qualified, registered health professional, such as a psychiatrist, psychologist or specialist nurse.</li>
<li><strong>CQC:</strong> the Care Quality Commission, which regulates health and social care services in England.</li>
<li><strong>Informant:</strong> someone 18 or over who knows you well, ideally since childhood, and fills in a questionnaire about you.</li>
<li><strong>Initial screening call:</strong> a 30-minute video call, booked and paid for online, where our team goes through your initial screening form with you before your assessment is booked.</li>
<li><strong>Initial screening form:</strong> a short form you complete after booking, about you, your health, your safety and what would help you take part.</li>
<li><strong>NICE:</strong> the National Institute for Health and Care Excellence, which publishes national guidance on best practice.</li>
<li><strong>Pre-assessment pack:</strong> the questionnaires we send you, and your informant, before your assessment.</li>
<li><strong>Reasonable adjustment:</strong> a change we make so that you are not disadvantaged by a disability or difference.</li>
<li><strong>Right to Choose:</strong> your right in England to choose which provider the NHS refers you to for some assessments.</li>
<li><strong>Shared care:</strong> an agreement where your GP takes over prescribing medication that a specialist started.</li>
<li><strong>Titration:</strong> slowly adjusting the dose of a medicine, with regular check-ins, to find what works best and safely.</li>
</ul>

<h2>22. Your agreement</h2>
<p>When you book, we will ask you to confirm that:</p>
${TERMS_AGREEMENT}`;

export const PATIENT_PRIVACY_NOTICE = `<ul>
<li><strong>Document:</strong> Patient Privacy Notice</li>
<li><strong>Version:</strong> 1.0, 21 December 2026</li>
<li><strong>Reviewer:</strong> Philippa Shirtcliffe, Director of Quality and Improvement</li>
<li><strong>Owner:</strong> Ian Southerland, Managing Director (data protection lead)</li>
<li><strong>Next review:</strong> December 2027, or sooner if how we use information changes</li>
</ul>

<h2>1. About this notice</h2>
<p>This notice explains how Nurova Minds collects, uses, shares and protects your personal information when you use our online adult ADHD and autism assessment service. It covers people who book privately, people referred to us through the NHS (for example under Right to Choose), and the person you ask to complete an informant questionnaire about you.</p>
<p>We have written it in plain English. If you would like it in another format, such as large print, Easy Read or audio, email ${EMAIL} or call ${PHONE}.</p>
<p>Our website has a separate <a href="${POLICIES}/website-privacy-notice">Website Privacy Notice</a> and <a href="${POLICIES}/cookie-policy">Cookie Policy</a>, which cover using our website.</p>

<h2>2. Who we are</h2>
<p>Nurova Minds is the trading name of Nurova Minds Limited, a company registered in England and Wales, company number 14237618. Our registered office is Suite 1, Aqueous II, Aston Cross Business Park, Birmingham B6 5RQ.</p>
<p>Nurova Minds Limited is part of Marva Healthcare Group. Some services, such as IT support, are provided to us by other companies in the group, under written agreements that protect your information (see section 7).</p>
<p>Nurova Minds Limited is the controller of your personal information. This means we decide how and why it is used, and we are responsible for keeping it safe. We have applied to register with the Information Commissioner’s Office (ICO), application reference C211760.</p>
<p>You can contact us about your information at:</p>
<ul>
<li>email: ${EMAIL} (please put “Privacy” in the subject line)</li>
<li>phone: ${PHONE}</li>
<li>post: Data Protection, Nurova Minds Limited, Suite 1, Aqueous II, Aston Cross Business Park, Birmingham B6 5RQ</li>
</ul>
<p>We are not required to appoint a Data Protection Officer. Our data protection lead is Ian Southerland, Managing Director, who you can contact at <a href="mailto:ian.southerland@nurova.co.uk">ian.southerland@nurova.co.uk</a>.</p>

<h2>3. What information we collect</h2>
<ul>
<li><strong>Your details:</strong> name, the name you would like us to use, pronouns, date of birth, address, email, phone number, NHS number (if known) and GP practice.</li>
<li><strong>Your initial screening form:</strong> your answers about your referral, your safety, your health and support, and anything that would help you take part, including reasonable adjustments.</li>
<li><strong>Your assessment:</strong> your pre-assessment questionnaires, your background and developmental history, notes from your appointments, the clinician’s findings, your report and the letter to your GP.</li>
<li><strong>Information from other people:</strong> your informant’s questionnaire, and any reports or records you or others send us, such as school reports or letters from your GP or another service.</li>
<li><strong>Your referral (NHS patients):</strong> your referral from your GP or your Integrated Care Board, and information about NHS funding for your assessment.</li>
<li><strong>Payments (private patients):</strong> what you have paid, refunds and the payment method you used. Your full card details are handled by our payment provider and are not seen or stored by us.</li>
<li><strong>Contact with us:</strong> emails, messages, call notes, feedback and complaints.</li>
<li><strong>Information about offences:</strong> occasionally, information about offending or allegations, if it comes up in your history or in a safeguarding concern.</li>
</ul>
<p>Much of this is health information. The law treats health information as “special category” information and gives it extra protection. We only ask for what we need to assess you safely and well.</p>
<p>Information about criminal offences or allegations is also given extra protection by law. We only record it where it is relevant to your assessment or to keeping someone safe.</p>

<h2>4. Where we get your information</h2>
<ul>
<li><strong>From you:</strong> when you book, fill in our forms and questionnaires, and speak to us.</li>
<li><strong>From your informant:</strong> someone you choose who knows you well, often from childhood, who completes a questionnaire about you.</li>
<li><strong>From your GP, your referrer or the NHS:</strong> for example your referral, and information we ask for with your agreement to help with your assessment.</li>
<li><strong>From other services:</strong> for example school reports or records from another service, if you send them or agree to us asking for them.</li>
</ul>

<h2>5. How we use your information, and our legal reasons</h2>
<p>Data protection law says we must have a legal reason (a “lawful basis”) to use your information, and an extra condition for health information. For each use, these are:</p>
<h3>Checking eligibility, carrying out your assessment, writing your report and GP letter, and keeping your clinical record</h3>
<ul>
<li><strong>Lawful basis (UK GDPR Article 6):</strong> private patients: to perform our contract with you (6(1)(b)). NHS patients: to carry out a task in the public interest when providing NHS care (6(1)(e)).</li>
<li><strong>Condition for health information (Article 9):</strong> providing health care (9(2)(h)), with the safeguards in the Data Protection Act 2018, Schedule 1, paragraph 2.</li>
</ul>
<h3>Contacting you about appointments, forms and your assessment, including email and text reminders</h3>
<ul>
<li><strong>Lawful basis:</strong> as above.</li>
<li><strong>Condition for health information:</strong> as above, where a message includes health information.</li>
</ul>
<h3>Taking payments, giving refunds and keeping financial records (private patients)</h3>
<ul>
<li><strong>Lawful basis:</strong> to perform our contract (6(1)(b)) and to meet our legal duties on tax and accounts (6(1)(c)).</li>
<li><strong>Condition for health information:</strong> not needed: we do not use health information for this.</li>
</ul>
<h3>Keeping you and others safe, including safeguarding</h3>
<ul>
<li><strong>Lawful basis:</strong> our legal duties (6(1)(c)), public task (6(1)(e)), or protecting someone’s life (6(1)(d)) in an emergency.</li>
<li><strong>Condition for health information:</strong> providing health care (9(2)(h)), substantial public interest in safeguarding individuals at risk (9(2)(g), with DPA 2018 Schedule 1, paragraph 18), or protecting someone’s life (9(2)(c)).</li>
</ul>
<h3>Checking the quality and safety of our service, including clinical audit, the second-clinician check and supervision</h3>
<ul>
<li><strong>Lawful basis:</strong> public task for NHS patients (6(1)(e)); our legitimate interest in running a safe, good-quality service (6(1)(f)) for private patients.</li>
<li><strong>Condition for health information:</strong> providing health care and managing health services (9(2)(h)).</li>
</ul>
<h3>Reporting to the NHS (NHS patients only), including the Mental Health Services Data Set and activity reports to your Integrated Care Board</h3>
<ul>
<li><strong>Lawful basis:</strong> our legal and contractual duties (6(1)(c)) and public task (6(1)(e)).</li>
<li><strong>Condition for health information:</strong> managing health services (9(2)(h)) and public health (9(2)(i)).</li>
</ul>
<h3>Dealing with complaints, legal claims and requests from regulators such as the Care Quality Commission</h3>
<ul>
<li><strong>Lawful basis:</strong> our legal duties (6(1)(c)) and our legitimate interest in responding properly (6(1)(f)).</li>
<li><strong>Condition for health information:</strong> legal claims (9(2)(f)) and managing health services (9(2)(h)).</li>
</ul>
<p>If we record information about criminal offences or allegations, we rely on UK GDPR Article 10 and the Data Protection Act 2018, Schedule 1: paragraph 2 (health or social care purposes) for your clinical record, and paragraph 18 (safeguarding of children and individuals at risk) for safeguarding. Our Appropriate Policy Document explains how we protect this information and information used under paragraph 18. (Appropriate Policy Document to be completed by the Data Protection Officer.)</p>
<p>When we ask for your consent to an assessment, or to the use of our AI note-taking assistant, that is consent to your care. It is not the lawful basis we rely on to use your information, which is set out above.</p>
<p>We do not use your information for marketing. We will only send you news or offers if you separately agree to it, and you can stop at any time.</p>

<h2>6. Our AI note-taking assistant</h2>
<p>With your agreement, our clinicians may use Heidi, an AI clinical scribe, during your appointments. Heidi listens to the appointment and drafts notes, letters and parts of your report. This lets your clinician give you their full attention.</p>
<ul>
<li>At the start of each appointment, your clinician asks you, and anyone with you, whether you agree. If anyone says no, the clinician takes notes in the usual way and your care is not affected.</li>
<li>Your clinician reads, checks and corrects everything Heidi drafts before it is saved to your record or sent.</li>
<li>Heidi does not make decisions about you. It does not score questionnaires, decide whether you meet the criteria or suggest a diagnosis. Your clinician does that.</li>
<li>Heidi is used only through Nurova Minds accounts, under a contract that requires Heidi to use your information only on our instructions. Heidi does not use your information to train its AI models.</li>
<li>Heidi does not keep any audio. The transcript and draft notes are automatically deleted from Heidi after 21 days. Before then, your clinician checks the notes and saves them to your clinical record, where they are kept.</li>
</ul>

<h2>7. Who we share your information with</h2>
<p>We share only what is needed, with people who need it, and we use secure methods to do so.</p>
<ul>
<li><strong>Your GP:</strong> we send your report and a letter to your GP, unless you ask us not to. This helps your GP support you.</li>
<li><strong>Your referrer and the NHS (NHS patients):</strong> to confirm your referral and outcome, and to meet NHS reporting duties, including the Mental Health Services Data Set. Private patients are not included in this NHS reporting.</li>
<li><strong>Our clinicians:</strong> the clinicians who assess you, the second clinician who checks your report, and, where needed, our wider clinical team. Some of our clinicians are associates who work for us under contract and confidentiality terms.</li>
<li><strong>Other services, with your agreement:</strong> for example a service that already supports you, or a service we refer or signpost you to.</li>
<li><strong>Our suppliers:</strong> companies that provide services to us and may only use your information on our instructions: Semble (our clinical record, patient portal, video appointments, messages and payments), Stripe (card payments through Semble Pay), Heidi (AI note-taking), Microsoft (secure email and business systems), Marva Healthcare, our parent company (IT support) and, if you choose it, Klarna.</li>
<li><strong>Klarna (if you choose it):</strong> if you spread the cost with Klarna, Klarna becomes responsible for the information it collects to decide whether to lend to you. Klarna’s own privacy notice applies to that.</li>
<li><strong>Regulators and others when the law requires:</strong> for example the Care Quality Commission, the ICO, professional regulators, the courts or the police, where the law requires or allows it.</li>
<li><strong>Safeguarding:</strong> if we believe you or someone else is at risk of serious harm, we may share information with services such as the local authority, a crisis team or the police. Wherever it is safe to do so, we will talk to you first. Safeguarding information is kept in your clinical record in Semble.</li>
</ul>
<p>We never sell your information.</p>

<h2>8. If you are an informant</h2>
<p>If someone asks you to complete an informant questionnaire about them, we use your name, contact details and answers to help with their assessment. We use them because of our legitimate interest, and theirs, in a thorough assessment (6(1)(f)), and because they are needed to provide health care (9(2)(h)). Your answers are kept in the person’s clinical record and may be summarised in their report, which they will see. You have the same rights over your own information as set out in section 12.</p>

<h2>9. Where your information is stored</h2>
<p>Your clinical record, including any safeguarding information, is held in Semble, our secure clinical record system. It is stored in the UK and is not accessed from outside the UK. We aim to keep all your information in the UK. Where a supplier stores or accesses your information outside the UK, we make sure it is protected by a recognised safeguard, such as a UK adequacy regulation, the International Data Transfer Agreement or the UK Addendum.</p>

<h2>10. How long we keep your information</h2>
<ul>
<li><strong>Your clinical record, including your forms, notes, report and letters:</strong> 20 years after our last contact with you, or 10 years after death if sooner, in line with the NHS Records Management Code of Practice for mental health records.</li>
<li><strong>Heidi audio and transcripts:</strong> audio is not kept. Transcripts and draft notes are automatically deleted after 21 days.</li>
<li><strong>Payment and financial records:</strong> 6 years after the end of the financial year they relate to.</li>
<li><strong>Complaints:</strong> 10 years after the complaint is closed.</li>
<li><strong>Enquiries and bookings that do not go ahead:</strong> 2 years.</li>
</ul>
<p>At the end of these periods we securely delete or destroy the information. We may keep it longer if the law requires it, or while a complaint, claim or investigation is still open.</p>

<h2>11. How we keep your information safe</h2>
<ul>
<li>Only people who need your information to do their job can see it, and everyone who works for us has a duty of confidentiality.</li>
<li>Our systems use secure logins, including two-step verification, and your information is encrypted.</li>
<li>We send reports and letters by secure email or through our patient portal.</li>
<li>Our staff are trained in data protection and confidentiality, and we follow the Caldicott Principles.</li>
<li>We check our suppliers before we use them and have contracts that protect your information.</li>
<li>If something goes wrong, we act quickly, and we tell you and the ICO where the law requires it.</li>
</ul>

<h2>12. Your rights</h2>
<p>You have the right to:</p>
<ul>
<li><strong>see your information.</strong> Ask us for a copy of what we hold about you. This is free, and we will normally reply within one month.</li>
<li><strong>correct it.</strong> Ask us to correct anything that is wrong. We can correct factual mistakes. A clinician’s professional opinion will not change unless new information comes to light, but we can add your comments to your record.</li>
<li><strong>ask us to delete it.</strong> In some cases. We usually have to keep clinical records for the periods above.</li>
<li><strong>ask us to limit how we use it, or object to how we use it.</strong> In some cases, for example where we rely on legitimate interests.</li>
<li><strong>ask us to move it.</strong> Where we use it under our contract with you, you can ask for a copy in a format you can pass to another provider.</li>
<li><strong>withdraw your consent.</strong> Where we rely on your consent, such as for marketing, you can withdraw it at any time.</li>
</ul>
<p>To use any of these rights, contact us using the details in section 2. We may ask you to confirm your identity, or to tell us more about the information you are looking for. The one-month time limit is paused until you do. When you ask for a copy of your information, we carry out reasonable and proportionate searches to find it.</p>
<p>If you are an NHS patient, you can choose whether your confidential patient information is used for research and planning. Find out more at <a href="https://www.nhs.uk/your-nhs-data-matters" target="_blank" rel="noopener noreferrer">nhs.uk/your-nhs-data-matters</a>. Choosing to opt out does not affect your care.</p>

<h2>13. Decisions made by computer</h2>
<p>We do not make decisions about you using automated systems alone. Every decision about your eligibility, assessment and diagnosis is made by a person.</p>

<h2>14. Questions and complaints</h2>
<p>If you have a question about how we use your information, contact us using the details in section 2.</p>
<p>If you are unhappy with how we have used or looked after your information, you can complain to us by email, phone, post or another way that works for you. If you need help to make a complaint, or would like to complain in a different format, tell us. We will:</p>
<ul>
<li>acknowledge your complaint within 30 days</li>
<li>look into it properly and keep you updated on our progress</li>
<li>tell you the outcome and what we have done about it</li>
</ul>
<p>You can also complain to the Information Commissioner’s Office at any time, including if you are unhappy with our response: <a href="https://ico.org.uk/make-a-complaint" target="_blank" rel="noopener noreferrer">ico.org.uk/make-a-complaint</a> or <a href="tel:03031231113">0303 123 1113</a>.</p>

<h2>15. Changes to this notice</h2>
<p>We will update this notice if how we use your information changes. The latest version is always on our website at ${PRIVACY_LINK}. This version was last updated on 21 December 2026.</p>`;
