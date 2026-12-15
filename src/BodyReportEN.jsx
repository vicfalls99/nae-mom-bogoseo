import { useState, useRef } from "react";
import { SourceList, SafetyNote, AiSources, SourcesScreen } from "./HealthSources";

const T = {
  navy:"#1A2744", dk:"#111B33", lt:"#243260",
  teal:"#4ECDC4", gold:"#F7C948", white:"#F8F9FA",
  stone:"#8899AA", ember:"#E8734A",
};

const SESSIONS = {
  sleep: [
    {
      id:"sleep1", cat:"sleep", title:"Melatonin — The Darkness Hormone",
      science:"When it gets dark, the brain (pineal gland) makes melatonin. Melatonin helps set the body's 24-hour clock and supports sleep. Bright light at night can block it. Keep your nights dark.",
      formula:"Serotonin → Melatonin (C₁₃H₁₆N₂O₂) · Pineal gland · Made in darkness, suppressed by light at night",
      visual:"🌑",
      yoga:{name:"Legs Up the Wall + Shavasana", breath:"Inhale 4 counts / Exhale 8 counts", duration:90, cue:"Close your eyes. Darkness is the signal for melatonin."},
      craft:"Draw a crescent moon. The waxing and waning form — the rhythm of melatonin.",
      caution:"If you have glaucoma or high blood pressure, or are pregnant, check with your clinician before legs-up poses.",
      src:["nccih-melatonin", "cdc-sleep", "nccih-yoga"],
    },
    {
      id:"sleep2", cat:"sleep", title:"The Glymphatic System — Brain Cleanse",
      science:"In mouse studies, cerebrospinal fluid flowed through brain tissue during sleep and cleared waste such as β-amyloid faster. Research in humans is ongoing, and adults are advised to sleep 7 or more hours a night.",
      formula:"Non-REM sleep · Glymphatic flow · β-amyloid clearance (mouse study) · Adults: 7+ hours (7–9 depending on age)",
      visual:"💤",
      yoga:{name:"Yoga Nidra — Sleep Preparation", breath:"Completely natural breathing", duration:120, cue:"Release each body part one by one. You are preparing for restful sleep."},
      craft:"Draw rivers flowing through the brain. Glymphatic — the night's cleaning crew.",
      src:["xie-2013", "cdc-sleep", "nccih-relaxation"],
    },
  ],
  breath: [
    {
      id:"breath1", cat:"breath", title:"Diaphragm — The Engine of Breath",
      science:"Breathing is muscular work. When the diaphragm descends, air enters; when it rises, air leaves. Slow, deep belly breathing can evoke the relaxation response, slowing breathing and heart rate.",
      formula:"Dome-shaped muscle · Contract→flat→thorax↑ · Relax→dome→thorax↓",
      visual:"⌒",
      yoga:{name:"Diaphragmatic Breathing", breath:"Inhale — belly pushes out / Exhale — belly draws in", duration:90, cue:"Place hands on your belly. When the diaphragm drops, the belly expands."},
      craft:"Draw a dome rising and falling. The dance of the diaphragm.",
      src:["nccih-relaxation", "gerritsen-2018"],
    },
    {
      id:"breath2", cat:"breath", title:"Slow Breathing — Healing at 0.1Hz",
      science:"Studies show that breathing slower than 10 times a minute increases heart rate variability (HRV) and promotes relaxation. Inhale 5 seconds, exhale 5 seconds — six breaths a minute. The whole body becomes one slow wave.",
      formula:"Slow breathing (<10/min, e.g., 6/min) · Heart rate variability (HRV)↑ · Relaxation response",
      visual:"≋",
      yoga:{name:"Sama Vritti (Equal Breathing)", breath:"Inhale 5s / Exhale 5s · 6 per minute", duration:120, cue:"Feel your body settle with each breath. If you feel dizzy, return to normal breathing."},
      craft:"Draw one slow, large wave. The rhythm of resonance breathing.",
      caution:"If you feel dizzy or short of breath, return to normal breathing right away.",
      src:["zaccaro-2018", "nccih-relaxation"],
    },
  ],
  brain: [
    {
      id:"brain1", cat:"brain", title:"Synapse — Neurons in Dialogue",
      science:"Neurons don't connect directly. They release neurotransmitters into the synaptic cleft — this chemical conversation creates thoughts, emotions, and memories.",
      formula:"Action potential → Ca²⁺ influx → Vesicle release → Neurotransmitters → Excitatory/Inhibitory signals · Humming: nasal nitric oxide↑ (study)",
      visual:"—·—",
      yoga:{name:"Brahmari (Humming Bee Breath)", breath:"Inhale / Exhale with 'mmm' hum", duration:60, cue:"Gather your attention on the vibration inside your head. With the sound, the mind settles in one place."},
      craft:"Draw pre- and post-synaptic neurons with the gap between. The language of connection.",
      src:["ninds-neuron", "weitzberg-2002"],
    },
    {
      id:"brain2", cat:"brain", title:"Neuroplasticity — The Brain Changes",
      science:"When we learn and repeat, connections between neurons (synapses) can become stronger for a long time. This is called long-term potentiation (LTP), studied as a basis of learning and memory. Learning an unfamiliar movement is learning time for the brain too.",
      formula:"Long-term potentiation (LTP) · Hebb's rule · Hippocampus — a synaptic model of learning and memory",
      visual:"∞",
      yoga:{name:"Try One New Pose", breath:"Inhale — 'neuro' / Exhale — 'plasticity'", duration:60, cue:"This awkward, unfamiliar feeling — it's what learning something new feels like. Go slowly."},
      craft:"Draw ∞ in one stroke. The infinite capacity of the brain to change.",
      src:["bliss-1993", "ninds-neuron"],
    },
  ],
  gut: [
    {
      id:"gut1", cat:"gut", title:"Gut Microbes — A Small Ecosystem Within",
      science:"About 38 trillion bacteria live in your body, mostly in the gut — about as many as your own cells. In a study, people who ate more fermented foods developed a more diverse gut microbiome and lower inflammatory markers.",
      formula:"~38 trillion bacteria (70 kg adult estimate) · Mostly in the colon · Fermented foods → diversity↑ (study)",
      visual:"🦠",
      yoga:{name:"Apanasana (Knee-to-Chest)", breath:"Inhale / Exhale — draw knees to chest", duration:60, cue:"Gently draw your knees toward your chest. Feel a comfortable pressure on your belly."},
      craft:"Draw diverse microorganisms filling the intestine. Diversity is a living forest.",
      src:["sender-2016", "wastyk-2021"],
    },
    {
      id:"gut2", cat:"gut", title:"Serotonin — Born in the Gut",
      science:"More than 90% of the body's serotonin is made in the gut, not the brain. Gut serotonin helps with gut movement and platelet function, and gut bacteria help regulate its production. The gut–brain connection is an active field of research.",
      formula:"Tryptophan → 5-HTP → Serotonin (C₁₀H₁₂N₂O) · Enterochromaffin cells · Regulated by gut bacteria",
      visual:"≈",
      yoga:{name:"Sukhasana + Belly Breathing", breath:"Inhale — belly expands / Exhale — belly contracts", duration:90, cue:"Feel deep in your abdomen. Breathe in and out slowly and comfortably."},
      craft:"Draw a wave-like curve. The rhythm of a moving gut.",
      src:["yano-2015", "nccih-relaxation"],
    },
  ],
  movement: [
    {
      id:"move1", cat:"movement", title:"Muscle Hypertrophy — How Muscles Grow",
      science:"Resistance exercise puts mechanical tension and small damage on muscle fibers. As the body recovers, satellite cells activate and protein synthesis rises, so muscles can grow. Breaking down is the condition for growth.",
      formula:"Resistance training → Mechanical tension · micro-damage · metabolic stress → Satellite cells → Protein synthesis↑ · Strength training 2+ days/week (WHO)",
      visual:"↑M",
      yoga:{name:"Warrior II — Comfortable Hold", breath:"Inhale — 'damage' / Exhale — 'rebuild'", duration:90, cue:"Your thighs warm up — that's your muscles working. Stop right away if you feel sharp pain."},
      craft:"Draw a cracked line and a thicker line filling it. Damage and rebuilding.",
      caution:"Stop immediately if you feel sharp joint pain. Keep your front knee from moving past your toes.",
      src:["schoenfeld-2010", "who-guidelines-2020", "nccih-yoga"],
    },
    {
      id:"move2", cat:"movement", title:"Zone 2 — Exercise You Can Talk Through",
      science:"Moderate intensity means you can talk but not sing (the talk test). WHO recommends 150–300 minutes of moderate aerobic activity a week for adults. Regular activity lowers the risk of death, cardiovascular disease and type 2 diabetes.",
      formula:"Moderate = can talk, can't sing · 150–300 min/week (WHO) · Some activity is better than none",
      visual:"Z2",
      yoga:{name:"Sun Salutation — Zone 2 Pace", breath:"Easy nasal breathing · Conversational pace", duration:90, cue:"Sweating but still able to talk. If you're too out of breath, slow down."},
      craft:"Draw the talk test. Talking yes, singing no — that's Zone 2.",
      caution:"Stop and seek medical advice if you have chest pain, severe breathlessness or dizziness.",
      src:["who-activity", "who-guidelines-2020", "cdc-intensity"],
    },
  ],
  pain: [
    {
      id:"pain1", cat:"pain", title:"Fascia — The Body's Web",
      science:"Fascia is connective tissue made mostly of collagen. It surrounds and supports muscles, tendons, bones and organs and forms a web throughout the body. Everything is connected.",
      formula:"Collagen · Elastin · Ground substance · A continuous body-wide connective tissue layer",
      visual:"~",
      yoga:{name:"Body Scan Meditation", breath:"Inhale — 'connected' / Exhale — 'release'", duration:60, cue:"From feet to crown, one continuous web. Where does it pull? Where is it tight?"},
      craft:"Draw a body silhouette with connecting lines inside — the fascial map.",
      src:["cleveland-fascia", "nccih-meditation"],
    },
    {
      id:"pain2", cat:"pain", title:"Chronic Inflammation — The Root of Pain",
      science:"Chronic inflammation is low-grade inflammation that lingers in the body. It has been linked to chronic diseases such as cardiovascular disease, type 2 diabetes and cancer. Lifestyle factors such as inactivity, poor sleep and diet play a role.",
      formula:"Inflammatory markers such as CRP · Lifestyle factors: activity · sleep · diet · stress",
      visual:"🔥",
      yoga:{name:"Child's Pose + Long Exhale", breath:"Inhale 4 counts / Exhale 8 counts", duration:90, cue:"With each long exhale, feel your back and shoulders soften."},
      craft:"Draw a small flame burning low. Chronic inflammation — invisible, persistent.",
      src:["furman-2019", "nccih-relaxation"],
    },
  ],
  nutrition: [
    {
      id:"food1", cat:"nutrition", title:"Protein — Protecting Muscle",
      science:"Protein is the building material that protects muscle. We need more as we age, and experts recommend at least 1.0–1.2 g per kg of body weight a day for people over 65. Eating enough across the day matters more than the minutes right after exercise.",
      formula:"Over 65: ≥1.0–1.2 g/kg/day (PROT-AGE) · With strength training, benefit up to ~1.6 g/kg (meta-analysis) · Daily total matters more than timing",
      visual:"🥩",
      yoga:{name:"Sun Salutation + Protein Through the Day", breath:"A protein food at every meal", duration:60, cue:"Exercise signals your muscles. Include a protein food at each meal today."},
      craft:"Draw three plates for the day and mark the protein on each. Even sharing is strength.",
      caution:"If you have kidney disease, talk to your clinician before increasing protein.",
      src:["bauer-2013", "morton-2018", "schoenfeld-2013"],
    },
    {
      id:"food2", cat:"nutrition", title:"Blood Sugar — The Glucose Wave",
      science:"When blood sugar rises sharply after a meal, insulin rises too. Studies show that light walking instead of prolonged sitting after meals lowers post-meal glucose and insulin.",
      formula:"Normal ranges (CDC): Fasting glucose ≤99 mg/dL · A1C below 5.7% · 2-hour glucose tolerance ≤140 mg/dL",
      visual:"📈",
      yoga:{name:"Light Walk After Meals", breath:"Light and easy · Muscles absorb glucose", duration:60, cue:"Light movement after eating helps your muscles use glucose."},
      craft:"Draw a blood glucose graph. A sharp peak vs. a gentle curve — the difference a post-meal walk makes.",
      caution:"If you take diabetes medication or insulin, watch for low blood sugar symptoms (sweating, shakiness) during exercise.",
      src:["cdc-diabetes-testing", "buffey-2022"],
    },
  ],
  cardiovascular: [
    {
      id:"heart1", cat:"cardiovascular", title:"The Heart — An Engine That Never Stops",
      science:"The sinoatrial node generates electrical signals. The atria contract, then moments later the ventricles follow — this precise timing pumps blood efficiently.",
      formula:"SA node → AV node → Bundle of His → Purkinje fibers · Normal resting heart rate 60–100 bpm",
      visual:"♡",
      yoga:{name:"Hands on Heart — Feel the Beat", breath:"Inhale 4 / Exhale 4 · Sync with heartbeat", duration:60, cue:"Feel the heartbeat with your palm. The rhythm the SA node creates — never stopping since birth."},
      craft:"Draw an ECG waveform. P wave · QRS complex · T wave — the electrical language of the heart.",
      src:["nhlbi-heartbeat"],
    },
    {
      id:"heart2", cat:"cardiovascular", title:"Atherosclerosis — The Silent Narrowing",
      science:"Cholesterol, fat and other substances build up in artery walls as plaque. As plaque grows, arteries narrow, which can lead to heart attack or stroke. It can progress silently for years.",
      formula:"Cholesterol · fat · blood cells → Plaque → Narrowed arteries · Regular activity lowers cardiovascular risk",
      visual:"⬡",
      yoga:{name:"Sun Salutation — Conversational Pace", breath:"Can talk, can't sing · Build up gradually", duration:90, cue:"Set your intensity by whether you can talk, not by a heart-rate number."},
      craft:"Draw a normal vessel and a plaque-filled vessel cross-section. Silent narrowing.",
      caution:"Stop immediately and contact a clinician if you have chest pain, severe breathlessness or dizziness.",
      src:["nhlbi-atherosclerosis", "who-activity", "cdc-intensity"],
    },
  ],
  lifestyle: [
    {
      id:"life1", cat:"lifestyle", title:"Vagus Nerve — The Wandering Nerve",
      science:"The vagus nerve runs from the brainstem to the heart, lungs, stomach and intestines — the main pathway of the parasympathetic system. Researchers are studying the idea that slow belly breathing with long exhales stimulates it and calms the body.",
      formula:"Brainstem → Heart · Lungs · Stomach · Intestines · Parasympathetic · Slow breathing → HRV↑",
      visual:"〜",
      yoga:{name:"4-7-8 Breathing", breath:"Inhale 4 / Hold 7 / Exhale 8", duration:90, cue:"With the long exhale, feel your heart settle."},
      craft:"Draw a winding line from brain to intestines. The path of the wandering nerve.",
      caution:"If breath-holding feels uncomfortable or you get dizzy, skip the hold and breathe in for 4, out for 6. Avoid breath-holding if pregnant or if you have heart or lung disease.",
      src:["gerritsen-2018", "zaccaro-2018"],
    },
    {
      id:"life2", cat:"lifestyle", title:"Stress and Resilience",
      science:"Short-term stress helps us respond to challenges. But when it lasts, it can affect sleep and the immune, digestive and cardiovascular systems. Exercise, regular meals and sleep, and relaxation such as deep breathing help us cope.",
      formula:"HPA axis: CRH → ACTH → Cortisol · Coping: exercise · sleep · relaxation breathing",
      visual:"⇄",
      yoga:{name:"4-7-8 Breathing — Relaxation Practice", breath:"Inhale 4 / Hold 7 / Exhale 8", duration:90, cue:"Let your shoulders drop with each long exhale. If stress is disrupting daily life, talk to a professional."},
      craft:"Draw a stress curve. Short stress gives strength; stress that lasts too long wears the body down.",
      caution:"If breath-holding feels uncomfortable or you get dizzy, skip the hold and simply exhale slowly.",
      src:["nimh-stress", "nccih-relaxation"],
    },
  ],
  goals: [
    {
      id:"goal1", cat:"goals", title:"Healthspan — The Real Goal",
      science:"Healthy life expectancy is the expected number of years lived in full health, free of disease and disability. The gap between life expectancy and healthy life expectancy is time spent unwell. Closing that gap is the real goal.",
      formula:"Life expectancy − years lived in less than full health ≈ Healthy life expectancy (HALE, WHO)",
      visual:"◯",
      yoga:{name:"Mountain Pose — Standing in Health", breath:"Inhale — 'healthspan' / Exhale — 'starting now'", duration:60, cue:"Even this one posture is time spent caring for your body. The gap can begin to close today."},
      craft:"Draw two bar charts. Lifespan vs. Healthspan — the gap between them.",
      src:["who-hale", "who-activity"],
    },
    {
      id:"goal2", cat:"goals", title:"The Power of Lifestyle",
      science:"Chronic diseases arise from genetics, physiology, environment and lifestyle together. WHO names tobacco use, unhealthy diet, harmful alcohol use and physical inactivity as key risk factors we can change. You can't change your genes, but your habits are in your hands.",
      formula:"Modifiable risk factors (WHO): tobacco · diet · alcohol · physical activity",
      visual:"80%",
      yoga:{name:"Sun Salutation — Daily Axis", breath:"Same time, same breath, every day", duration:90, cue:"Daily repetition becomes habit. Today's one time is the start."},
      craft:"Draw two boxes: what you can't change and what you can. The trigger is in your hands.",
      src:["who-ncd", "who-activity"],
    },
  ],
};

const CATS = [
  {id:"sleep",       color:"#7B9EA8", emoji:"🌙", label:"Sleep"},
  {id:"breath",      color:"#8BAF8B", emoji:"🌿", label:"Breath"},
  {id:"brain",       color:"#9B8DB4", emoji:"🧠", label:"Brain"},
  {id:"gut",         color:"#C4956A", emoji:"🌱", label:"Gut Health"},
  {id:"movement",    color:"#7BA89B", emoji:"🔥", label:"Movement"},
  {id:"pain",        color:"#B47B7B", emoji:"🦴", label:"Pain"},
  {id:"nutrition",   color:"#A8A87B", emoji:"🌾", label:"Nutrition"},
  {id:"cardiovascular",color:"#B47B8B",emoji:"❤️",label:"Heart"},
  {id:"lifestyle",   color:"#7B8BA8", emoji:"🌊", label:"Lifestyle"},
  {id:"goals",       color:"#A89B7B", emoji:"✨", label:"Goals"},
];
const CAT_KEYS = CATS.map(c=>c.id);

const QS = {
  sleep:[
    {q:"How long does it take you to fall asleep?",type:"choice",options:["Under 5 min","10-20 min","30+ min","Over an hour"],scores:[4,3,2,1]},
    {q:"Do you wake up during the night?",type:"choice",options:["Rarely","1-2 times","3+ times"],scores:[4,2,1]},
    {q:"How do you feel when you wake up?",type:"choice",options:["Refreshed","Okay","Heavy","Hate getting up"],scores:[4,3,2,1]},
    {q:"How many hours do you sleep per night on average?",type:"choice",options:["Under 5hrs","5-6hrs","7-8hrs","9+ hrs"],scores:[1,2,4,3]},
    {q:"How often do you feel tired even after sleeping?",type:"choice",options:["Rarely","Sometimes","Often","Almost always"],scores:[4,3,2,1]},
    {q:"Do you snore or experience breathing pauses during sleep?",type:"choice",options:["No","Not sure","Yes"],scores:[4,2,1]},
    {q:"Does daytime sleepiness interfere with your daily life?",type:"choice",options:["No","Sometimes","Yes"],scores:[4,2,1]},
    {q:"How much time do you spend on your phone before bed?",type:"choice",options:["None","Under 30min","Over an hour"],scores:[4,2,1]},
    {q:"Are your sleep and wake times consistent?",type:"choice",options:["Very regular","Mostly","Irregular"],scores:[4,2,1]},
    {q:"What bothers you most about your sleep right now?",type:"text"},
  ],
  breath:[
    {q:"How would you describe your typical breathing?",type:"choice",options:["Deep & comfortable","Shallow","Often tight","Not sure"],scores:[4,2,1,2]},
    {q:"Do you get breathless climbing stairs or walking fast?",type:"choice",options:["Not at all","A little","Quite breathless","Can't do it"],scores:[4,3,2,1]},
    {q:"Do you feel chest tightness or pressure?",type:"choice",options:["Rarely","Sometimes","Often","Almost daily"],scores:[4,3,2,1]},
    {q:"Do you breathe through your nose or mouth?",type:"choice",options:["Mainly nose","Mixed","Mainly mouth"],scores:[4,2,1]},
    {q:"How does your breathing change under stress?",type:"choice",options:["No change","Gets faster","Feels like it stops","Not sure"],scores:[4,2,1,2]},
    {q:"Do you intentionally take deep breaths during the day?",type:"choice",options:["Often","Sometimes","Rarely"],scores:[4,2,1]},
    {q:"Do you have nasal congestion or allergic rhinitis?",type:"choice",options:["No","Seasonal","Yes"],scores:[4,2,1]},
    {q:"How long can you comfortably hold your breath?",type:"choice",options:["Over 1 min","30s-1min","Under 30s"],scores:[4,3,1]},
    {q:"Do you practice meditation or breathwork?",type:"choice",options:["Regularly","Sometimes","No"],scores:[4,2,1]},
    {q:"What concerns you most about your breathing right now?",type:"text"},
  ],
  brain:[
    {q:"When do you concentrate best during the day?",type:"choice",options:["Morning","Afternoon","Evening","Varies a lot"],scores:[4,3,3,1]},
    {q:"How long can you stay in a state of deep focus?",type:"choice",options:["Over 1 hour","About 30 min","Under 10 min","Can't start"],scores:[4,3,2,1]},
    {q:"How often do you forget things or feel forgetful?",type:"choice",options:["Rarely","Sometimes","Often","Daily"],scores:[4,3,2,1]},
    {q:"How do you feel when learning something new?",type:"choice",options:["Absorb quickly","Average","Takes time","Feels overwhelming"],scores:[4,3,2,1]},
    {q:"Do you experience brain fog?",type:"choice",options:["Rarely","Sometimes","Often","Almost daily"],scores:[4,3,2,1]},
    {q:"Do emotional swings affect your mental clarity?",type:"choice",options:["Not at all","A little","Significantly"],scores:[4,2,1]},
    {q:"Which feels most natural to you?",type:"choice",options:["Reading","Writing","Speaking","All similar"],scores:[3,3,3,4]},
    {q:"Do racing thoughts at night interfere with sleep?",type:"choice",options:["Rarely","Sometimes","Often"],scores:[4,2,1]},
    {q:"When do creative ideas come to you most?",type:"choice",options:["Morning","While moving","In the shower","At night","Unpredictably"],scores:[3,4,3,3,2]},
    {q:"What is your brain most tired of right now?",type:"text"},
  ],
  gut:[
    {q:"How many bowel movements do you have per day?",type:"choice",options:["1-2 times","3+ times","Every other day","Less than every 3 days"],scores:[4,3,2,1]},
    {q:"How would you describe your stool consistency?",type:"choice",options:["Soft & normal","Hard","Loose","Varies a lot"],scores:[4,2,2,1]},
    {q:"Do you feel bloated or gassy after meals?",type:"choice",options:["Rarely","Sometimes","Often","Almost always"],scores:[4,3,2,1]},
    {q:"Do you experience abdominal pain or cramping?",type:"choice",options:["No","Sometimes","When stressed","Often"],scores:[4,3,2,1]},
    {q:"Do you feel an urgent need to use the bathroom after eating?",type:"choice",options:["No","Sometimes","Often"],scores:[4,2,1]},
    {q:"Does any specific food cause gut discomfort?",type:"choice",options:["No","Dairy","Wheat/Gluten","Fatty foods","Several things"],scores:[4,2,2,2,1]},
    {q:"Do you feel your gut is sensitive to stress?",type:"choice",options:["No","A little","Very much so"],scores:[4,2,1]},
    {q:"Do you eat fermented foods regularly?",type:"choice",options:["Daily","Often","Sometimes","Rarely"],scores:[4,3,2,1]},
    {q:"Does your gut health affect your mood or energy?",type:"choice",options:["No","A little","Significantly"],scores:[4,2,1]},
    {q:"What is most uncomfortable about your gut health right now?",type:"text"},
  ],
  movement:[
    {q:"How many times per week do you exercise?",type:"choice",options:["Daily","3-4 times","1-2 times","Rarely"],scores:[4,3,2,1]},
    {q:"What type of exercise do you mainly do?",type:"choice",options:["Strength","Cardio","Walking","Yoga/Stretching","None"],scores:[4,4,3,3,1]},
    {q:"How long is a typical workout session?",type:"choice",options:["Over 1 hour","20-30 min","Under 10 min","Don't exercise"],scores:[4,3,2,1]},
    {q:"How do you feel after exercising?",type:"choice",options:["Energized","Okay","Very tired","Don't know"],scores:[4,3,2,1]},
    {q:"How does your strength compare to before?",type:"choice",options:["Improved","About the same","Feels weaker","Clearly weaker"],scores:[4,3,2,1]},
    {q:"How many hours per day do you spend sitting?",type:"choice",options:["Under 4 hrs","4-6 hrs","8+ hrs"],scores:[4,2,1]},
    {q:"Do you stretch or work on flexibility?",type:"choice",options:["Regularly","Sometimes","Rarely"],scores:[4,2,1]},
    {q:"Do you feel motivated to exercise?",type:"choice",options:["Very much","Somewhat","Not really","Not at all"],scores:[4,3,2,1]},
    {q:"What is the biggest barrier to your exercise?",type:"choice",options:["None (I exercise)","No time","Physical pain","No motivation","Don't know what to do"],scores:[4,2,2,1,1]},
    {q:"What kind of movement does your body crave right now?",type:"text"},
  ],
  pain:[
    {q:"Do you have any chronic pain areas?",type:"choice",options:["No","Neck/Shoulders","Lower back","Knees/Joints","Multiple areas"],scores:[4,2,2,2,1]},
    {q:"How would you rate your pain intensity?",type:"choice",options:["No pain","Mild (manageable)","Moderate (noticeable)","Severe (disruptive)"],scores:[4,3,2,1]},
    {q:"When does the pain worsen?",type:"choice",options:["No pain","Morning","After long sitting","With movement","Evening/Night"],scores:[4,2,2,2,2]},
    {q:"Do you feel stiff when you wake up?",type:"choice",options:["Rarely","A little","Quite stiff","Very stiff daily"],scores:[4,3,2,1]},
    {q:"Is it difficult to maintain certain postures for long?",type:"choice",options:["No problem","Sitting is hard","Standing is hard","Walking is hard"],scores:[4,2,2,1]},
    {q:"Do you get muscle cramps or spasms often?",type:"choice",options:["Rarely","Sometimes","Often"],scores:[4,2,1]},
    {q:"Do your joints click, pop, or feel swollen?",type:"choice",options:["No","Just clicking","Sometimes swollen","Often"],scores:[4,3,2,1]},
    {q:"Does pain disrupt your sleep or daily activities?",type:"choice",options:["No","Sometimes","Often","Daily"],scores:[4,3,2,1]},
    {q:"What are you doing to manage your pain?",type:"choice",options:["Stretching","Massage","Medication","Nothing"],scores:[4,3,2,1]},
    {q:"What pain or discomfort concerns you most right now?",type:"text"},
  ],
  nutrition:[
    {q:"How many meals do you eat per day?",type:"choice",options:["3 meals","2 meals","1 meal","Irregular"],scores:[4,3,2,1]},
    {q:"Do you eat vegetables and fruit daily?",type:"choice",options:["Plenty","Some","Occasionally","Rarely"],scores:[4,3,2,1]},
    {q:"Do you include protein in each meal?",type:"choice",options:["Every meal","Once a day","Sometimes","Rarely"],scores:[4,3,2,1]},
    {q:"How often do you eat processed or fast food?",type:"choice",options:["Rarely","1-2x per week","Often","Almost daily"],scores:[4,3,2,1]},
    {q:"How much water do you drink per day?",type:"choice",options:["2+ liters","1-1.5 liters","Under 1 liter"],scores:[4,3,1]},
    {q:"How fast do you eat?",type:"choice",options:["Slow & mindful","Average","Fairly fast","Very fast"],scores:[4,3,2,1]},
    {q:"Do you feel sluggish or foggy after meals?",type:"choice",options:["Rarely","Sometimes","Often","Almost always"],scores:[4,3,2,1]},
    {q:"Do you take supplements regularly?",type:"choice",options:["Yes, regularly","Sometimes","No"],scores:[4,2,1]},
    {q:"Is there tension between what you want to eat and what you should?",type:"choice",options:["Rarely","Sometimes","Often"],scores:[4,2,1]},
    {q:"What would you most like to change about your eating habits?",type:"text"},
  ],
  cardiovascular:[
    {q:"Do you feel your heart racing or pounding unexpectedly?",type:"choice",options:["Rarely","Sometimes","Often","Almost daily"],scores:[4,3,2,1]},
    {q:"Have you experienced sudden dizziness or blacking out?",type:"choice",options:["Never","Sometimes","Often"],scores:[4,2,1]},
    {q:"Do you feel chest tightness when climbing stairs or walking fast?",type:"choice",options:["No","Sometimes","Often"],scores:[4,2,1]},
    {q:"Do your hands or feet often feel cold or numb?",type:"choice",options:["Rarely","Cold hands/feet","Numbness","Both"],scores:[4,2,2,1]},
    {q:"Do you know your blood pressure?",type:"choice",options:["Normal","Low","High","Don't know"],scores:[4,3,2,1]},
    {q:"Have you had your cholesterol or blood glucose checked?",type:"choice",options:["Within past year","A few years ago","Never"],scores:[4,2,1]},
    {q:"How much alcohol do you drink?",type:"choice",options:["None","1-2x/week","3x/week","Almost daily"],scores:[4,3,2,1]},
    {q:"Do you smoke?",type:"choice",options:["No","Former smoker","Current smoker"],scores:[4,2,1]},
    {q:"Is there cardiovascular disease in your family history?",type:"choice",options:["No","Not sure","Yes"],scores:[4,2,1]},
    {q:"What concerns you most about your heart or vascular health?",type:"text"},
  ],
  lifestyle:[
    {q:"How much sunlight do you get daily?",type:"choice",options:["30+ min","10-30 min","Barely any"],scores:[4,2,1]},
    {q:"How would you rate your average stress level?",type:"choice",options:["Low","Moderate","High","Very high"],scores:[4,3,2,1]},
    {q:"Do you have effective ways to relieve stress?",type:"choice",options:["Exercise","Nature/Walking","Talking","Being alone","None"],scores:[4,4,3,3,1]},
    {q:"Do you have time alone for yourself each day?",type:"choice",options:["Enough","A little","Almost none"],scores:[4,2,1]},
    {q:"How many hours per day do you spend on digital devices?",type:"choice",options:["Under 2 hrs","2-4 hrs","6+ hrs"],scores:[4,2,1]},
    {q:"Do you spend time in nature? (ocean, forest, earth)",type:"choice",options:["Daily","Often","Sometimes","Rarely"],scores:[4,3,2,1]},
    {q:"Do relationships give you energy or drain you?",type:"choice",options:["Mostly give energy","Mixed","Mostly drain me"],scores:[4,2,1]},
    {q:"Does your life's rhythm feel aligned with your body?",type:"choice",options:["Very aligned","Mostly","Not really","Very out of sync"],scores:[4,3,2,1]},
    {q:"Is your body sensitive to seasonal changes?",type:"choice",options:["Rarely","A little","Very much"],scores:[4,2,1]},
    {q:"What would you most like to change in your lifestyle for your body?",type:"text"},
  ],
  goals:[
    {q:"If you had to rate your current body condition out of 10?",type:"slider",min:1,max:10},
    {q:"What physical state do you want to be in 6 months from now?",type:"text"},
    {q:"What is your top health priority?",type:"choice",options:["Energy & vitality","Resolving pain","Mental health","Weight & body composition","Disease prevention"],scores:[4,3,3,3,3]},
    {q:"What is one thing you can do for your health starting today?",type:"text"},
    {q:"What is the biggest challenge in managing your health?",type:"choice",options:["Lack of willpower","No time","Lack of information","Doing it alone","Cost"],scores:[2,2,3,2,2]},
    {q:"If you had support, what would you ask for?",type:"text"},
    {q:"Which is harder right now — body or mind?",type:"choice",options:["Both okay","Body is harder","Mind is harder","Both are hard"],scores:[4,2,2,1]},
    {q:"What's the first thing you want to do when you're healthy?",type:"text"},
    {q:"What do you want to say to your body right now?",type:"text"},
    {q:"Starting this journey today — what's one word for yourself?",type:"text"},
  ],
};

// ── Basic analysis report (computed from scores, always shown) ──
function buildBasicReport(sc) {
  const keys = CAT_KEYS.filter(k=>sc[k]!==undefined);
  if(!keys.length) return "";
  const sorted = [...keys].sort((a,b)=>sc[b]-sc[a]);
  const top = sorted.slice(0,2);
  const bottom = sorted.slice(-2).reverse();
  const overall = Math.round(keys.reduce((s,k)=>s+sc[k],0)/keys.length);
  const name = k=>CATS.find(c=>c.id===k)?.label||k;
  const tag = k=>`${CATS.find(c=>c.id===k)?.emoji||""}${name(k)}(${sc[k]})`;
  return [
    "[ My Body Landscape ]",
    `Your body is burning at ${overall} points right now.`,
    "Some areas glow brightly — others await their spark.",
    "",
    `[ Where You Shine ] ${top.map(tag).join(", ")}`,
    "These are the pillars holding you up. Trust this flame.",
    "",
    `[ Where Care is Needed ] ${bottom.map(tag).join(", ")}`,
    "The flame is small here — not judgment, just an invitation to tend it.",
    "",
    "[ One Step Starting Today ]",
    `① ${name(bottom[0])} — Try one recommended session below today.`,
    `② ${name(bottom[1])} — Give this area 5 mindful minutes daily.`,
    "③ Return to these 100 questions in 30 days. The body remembers what you give it.",
    "",
    "[ A Word to Your Body ]",
    "Like glucose meeting oxygen to become flame,\nyour body is burning right now — in this very moment.\nSlow, but unceasing.",
    "",
    "※ A lifestyle check calculated from your scores — not a medical diagnosis.",
  ].join("\n");
}

const AI_ERROR_MSG = {
  rate_limited_ip_hour: "This network (Wi-Fi) has reached this hour's AI report limit. Please try again a little later.\nMeanwhile, the basic analysis report above is yours to read.",
  rate_limited_ip_day: "Today's AI reports from this network (Wi-Fi) are used up. See you tomorrow.\nThe basic analysis report above is always available.",
  rate_limited_global: "Today's AI reports at breathe&books are all used up. Please try again tomorrow.\nThe basic analysis report above is always available.",
  default: "The AI report can't be created right now. Please try again later.\nThe basic analysis report above is always available.",
};

// 서술형 답변 속 연락처·주민번호 같은 식별 정보는 보내기 전에 가린다
function maskPII(t) {
  return String(t||"")
    .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g,"[*]")
    .replace(/\d{6}\s*-\s*\d{7}/g,"[*]")
    .replace(/\+?\d[\d\s-]{7,}\d/g,"[*]");
}

// Consent notice for the AI report (states plainly that masking is not perfect)
const AI_CONSENT = {
  main: "To create your AI report, your survey responses need to be sent to Anthropic's AI servers (USA).\n\n• Sent: your 10 area scores, and the question and chosen answer for each item you answered\n• Not sent: items you left unanswered. This app never asks for or sends your name, age or contact details.\n\nYour responses describe your health, such as sleep, pain and digestion. What is sent is handled under Anthropic's privacy policy, and breathe&books does not store your responses.\n\nIf you don't send them, the basic analysis report above stays available. Send?",
  text: "Include your written answers too?\n\nThey make the report deeper, but text you wrote yourself may contain details that identify you. Phone numbers and emails are masked automatically, but masking is not perfect.\n\nIf you wrote anything identifying, such as a name, address, workplace or clinic, press 'Cancel' and only your multiple-choice responses will be sent.\n(Written answers are sent up to 1,000 characters each.)",
};

const AI_INCOMPLETE = {
  top: "⚠️ Incomplete report\nThe AI report hit its length limit before it could finish. Below is what was written so far.\n\n",
  bottom: "\n\n— The report was cut off here —\n※ This is an incomplete report and not a medical diagnosis. Please read it together with the basic analysis report above.",
};

function getStatus(p) {
  if(p>=75) return {label:"Good",color:"#4ECDC4",dot:"🟢"};
  if(p>=50) return {label:"Fair",color:"#F7C948",dot:"🟡"};
  return {label:"Needs Care",color:"#E8734A",dot:"🔴"};
}

function Wave() {
  return (
    <svg viewBox="0 0 400 24" style={{width:"100%",display:"block",margin:"8px 0"}}>
      <path d="M0,12 C50,0 100,24 150,12 C200,0 250,24 300,12 C350,0 400,24 400,12"
        fill="none" stroke="#4ECDC4" strokeWidth="2.5" opacity="0.4"/>
    </svg>
  );
}

function Radar({scores}) {
  const keys = CAT_KEYS.slice(0,9);
  const n=keys.length, cx=140, cy=140, r=100;
  const xy=(i,v)=>{
    const a=(Math.PI*2*i/n)-Math.PI/2, rt=v/100;
    return [cx+r*rt*Math.cos(a), cy+r*rt*Math.sin(a)];
  };
  return (
    <svg viewBox="0 0 280 280" style={{width:"100%",maxWidth:280}}>
      {[25,50,75,100].map(g=>(
        <polygon key={g}
          points={keys.map((_,i)=>xy(i,g).join(",")).join(" ")}
          fill="none" stroke="rgba(78,205,196,0.15)" strokeWidth="1"/>
      ))}
      {keys.map((_,i)=>{
        const [x,y]=xy(i,100);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="rgba(78,205,196,0.15)" strokeWidth="1"/>;
      })}
      <polygon
        points={keys.map((k,i)=>xy(i,scores[k]||0).join(",")).join(" ")}
        fill="rgba(78,205,196,0.2)" stroke="#4ECDC4" strokeWidth="2"/>
      {keys.map((k,i)=>{
        const [x,y]=xy(i,scores[k]||0);
        return <circle key={k} cx={x} cy={y} r="4" fill="#4ECDC4"/>;
      })}
      {keys.map((k,i)=>{
        const [x,y]=xy(i,118);
        const cat=CATS.find(c=>c.id===k);
        return (
          <text key={k} x={x} y={y} textAnchor="middle" dominantBaseline="middle"
            fontSize="11" fill="#F8F9FA">{cat.emoji}</text>
        );
      })}
    </svg>
  );
}

function Timer({duration, cue, onDone}) {
  const [s, setS] = useState(duration);
  const [going, setGoing] = useState(false);
  const [fin, setFin] = useState(false);
  const iv = useRef(null);
  const start = () => {
    if(going||fin) return;
    setGoing(true);
    iv.current = setInterval(()=>setS(x=>{
      if(x<=1){clearInterval(iv.current);setGoing(false);setFin(true);onDone();return 0;}
      return x-1;
    }),1000);
  };
  const r=48, c=2*Math.PI*r, pct=((duration-s)/duration)*100;
  return (
    <div style={{textAlign:"center"}}>
      <div style={{position:"relative",width:120,height:120,margin:"0 auto 14px"}}>
        <svg width="120" height="120" style={{transform:"rotate(-90deg)"}}>
          <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(78,205,196,0.15)" strokeWidth="1.5"/>
          <circle cx="60" cy="60" r={r} fill="none" stroke="#4ECDC4" strokeWidth="2"
            strokeDasharray={c} strokeDashoffset={c*(1-pct/100)}
            style={{transition:"stroke-dashoffset 1s linear"}}/>
        </svg>
        <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",
          fontFamily:"monospace",fontSize:"1.8rem",color:fin?"#4ECDC4":"#F8F9FA"}}>{s}</div>
      </div>
      <p style={{fontSize:"0.82rem",color:"#8899AA",lineHeight:1.8,fontStyle:"italic",marginBottom:14}}>{cue}</p>
      {!going&&!fin&&(
        <button onClick={start} style={{border:"1px solid #4ECDC4",background:"none",color:"#4ECDC4",
          padding:"10px",cursor:"pointer",width:"100%",fontSize:"0.88rem",borderRadius:10}}>
          Start Breathing
        </button>
      )}
      {fin&&<p style={{color:"#4ECDC4",letterSpacing:"0.1em"}}>Body remembered ◯</p>}
    </div>
  );
}

export default function BodyReportEN({onBack=()=>{}}) {
  const [screen, setScreen] = useState("home");
  const [catIdx, setCatIdx] = useState(0);
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [scores, setScores] = useState({});
  const [aiReport, setAiReport] = useState("");
  const [aiSources, setAiSources] = useState([]); // 서버가 검증한 출처 id만 담긴다
  const [aiError, setAiError] = useState("");   // 실패 안내는 보고서와 따로 둔다
  const [aiLoading, setAiLoading] = useState(false);
  const aiBusy = useRef(false);
  const [sliderVal, setSliderVal] = useState(5);
  const [recSessions, setRecSessions] = useState([]);
  const [activeSess, setActiveSess] = useState(null);
  const [learnStep, setLearnStep] = useState("sci");
  const [yd, setYd] = useState(false);
  const [done, setDone] = useState({});

  const cat = CAT_KEYS[catIdx];
  const qs = QS[cat]||[];
  const q = qs[qIdx];
  const totalQ = CAT_KEYS.reduce((s,k)=>s+(QS[k]?.length||0),0);
  const doneQ = CAT_KEYS.slice(0,catIdx).reduce((s,k)=>s+(QS[k]?.length||0),0)+qIdx;
  const surveyPct = Math.round((doneQ/totalQ)*100);

  const save = (v) => setAnswers(p=>({...p,[`${cat}_${qIdx}`]:v}));

  function calcScores() {
    const r={};
    CAT_KEYS.forEach(k=>{
      const qs2=QS[k]||[]; let tot=0, mx=0;
      qs2.forEach((q2,i)=>{
        if(q2.type==="choice"){const a=answers[`${k}_${i}`];if(a!==undefined){tot+=q2.scores[a];mx+=4;}}
        else if(q2.type==="slider"){tot+=answers[`${k}_${i}`]??5;mx+=10;}
        else{mx+=4;tot+=2;}
      });
      r[k]=mx>0?Math.round((tot/mx)*100):0;
    });
    return r;
  }

  function buildRecs(sc) {
    const sorted = [...CAT_KEYS].sort((a,b)=>(sc[a]||0)-(sc[b]||0));
    const recs = [];
    sorted.forEach(k=>{
      (SESSIONS[k]||[]).forEach(s=>recs.push(s));
    });
    return recs.slice(0,10);
  }

  function surveyNext() {
    const key=`${cat}_${qIdx}`;
    if(q.type==="slider"&&answers[key]===undefined) save(sliderVal);
    if(qIdx<qs.length-1) setQIdx(qIdx+1);
    else if(catIdx<CAT_KEYS.length-1){setCatIdx(catIdx+1);setQIdx(0);}
    else {
      const sc = calcScores();
      setScores(sc);
      setAiReport(""); setAiSources([]);
      setAiError("");
      setRecSessions(buildRecs(sc));
      setScreen("result");
    }
  }

  function surveyPrev() {
    if(qIdx>0) setQIdx(qIdx-1);
    else if(catIdx>0){
      const p=CAT_KEYS[catIdx-1];
      setCatIdx(catIdx-1);
      setQIdx((QS[p]?.length||1)-1);
    }
  }

  async function getAI() {
    if(aiBusy.current) return;                 // 연속 탭으로 인한 중복 요청 방지
    if(!window.confirm(AI_CONSENT.main)) return;
    // 서술형 답변은 직접 쓴 글이라 따로 동의를 받는다 (민감정보 최소 전송)
    const hasText = CAT_KEYS.some(k=>(QS[k]||[]).some((q2,i)=>
      q2.type==="text" && String(answers[`${k}_${i}`]||"").trim()));
    const withText = hasText ? window.confirm(AI_CONSENT.text) : false;
    aiBusy.current = true;
    setAiError("");
    setAiReport(""); setAiSources([]);
    setAiLoading(true);
    // 실제로 응답한 문항만 빠짐없이 담는다. 미응답 문항은 채우지 않고 보내지 않는다
    const items = [];
    CAT_KEYS.forEach(k=>(QS[k]||[]).forEach((q2,i)=>{
      const v = answers[`${k}_${i}`];
      if(v===undefined||v===null) return;
      if(q2.type==="choice") {
        const o = q2.options[v];
        if(o!==undefined) items.push({cat:k, t:"c", q:q2.q, a:String(o)});
      } else if(q2.type==="slider") {
        items.push({cat:k, t:"s", q:q2.q, a:`${v}/${q2.max||10}`});
      } else if(q2.type==="text" && withText) {
        const a = maskPII(String(v).trim()).slice(0,1000);
        if(a) items.push({cat:k, t:"t", q:q2.q, a});
      }
    }));
    try {
      const res = await fetch("/api/report",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({lang:"en", scores, items, count:items.length, textIncluded:withText}),
      });
      const d = await res.json().catch(()=>({}));
      if(!res.ok) {
        const key = d.error==="rate_limited" ? `rate_limited_${d.scope}` : "default";
        setAiError(AI_ERROR_MSG[key]||AI_ERROR_MSG.default);
      } else if(!d.report) {
        setAiError(AI_ERROR_MSG.default);
      } else if(d.complete===false) {
        // 길이 제한으로 끊긴 보고서는 미완성임을 위아래에 분명히 표시한다
        setAiReport(AI_INCOMPLETE.top + d.report + AI_INCOMPLETE.bottom);
        setAiSources(Array.isArray(d.sources) ? d.sources : []);
      } else {
        setAiReport(d.report);
        setAiSources(Array.isArray(d.sources) ? d.sources : []);
      }
    } catch(e) {
      setAiError(AI_ERROR_MSG.default);
    }
    aiBusy.current = false;
    setAiLoading(false);
  }

  function openSess(s) {
    setActiveSess(s);
    setLearnStep("sci");
    setYd(false);
    setScreen("session");
  }

  function finishSess() {
    setDone(d=>({...d,[activeSess.id]:true}));
    setLearnStep("done");
  }

  const base = {minHeight:"100vh",background:T.navy,fontFamily:"'Noto Sans KR',sans-serif",color:T.white};
  const card = (bc) => ({background:T.lt,borderRadius:14,padding:"18px",marginBottom:10,
    border:`1px solid ${bc||"rgba(78,205,196,0.1)"}`});
  const bigBtn = (primary) => ({display:"block",width:"100%",padding:"15px",borderRadius:12,
    border:"none",cursor:"pointer",fontSize:15,fontWeight:700,marginBottom:8,
    background:primary?T.teal:T.lt, color:primary?T.navy:T.stone});
  const outBtn = {width:"100%",padding:"12px",background:"none",
    border:`1px solid ${T.teal}`,color:T.teal,cursor:"pointer",
    fontSize:"0.88rem",borderRadius:10,marginBottom:8};
  const lbl = {fontSize:"0.6rem",color:T.stone,letterSpacing:"0.2em",marginBottom:8,display:"block"};

  if(screen==="sources") return <SourcesScreen lang="en" onBack={()=>setScreen("home")}/>;

  if(screen==="home") return (
    <div style={base}>
      <div style={{padding:"60px 24px 16px",textAlign:"center"}}>
        <div style={{fontSize:48,marginBottom:12}}>🌊</div>
        <div style={{fontSize:36,fontWeight:900,letterSpacing:"-1px",lineHeight:1.1,marginBottom:8}}>
          My Body Report
        </div>
        <div style={{fontSize:17,color:T.teal,fontWeight:700,marginBottom:4}}>100 Questions to Read Your Body</div>
        <div style={{fontSize:12,color:T.stone,marginBottom:20}}>breathe&books · Goseong, Korea</div>
        <Wave/>
      </div>
      <div style={{padding:"0 20px 60px"}}>
        <button style={{...bigBtn(true),fontSize:18,padding:"18px",display:"flex",
          alignItems:"center",justifyContent:"center",gap:10}}
          onClick={()=>setScreen("survey")}>
          ▶ Start
        </button>
        <Wave/>
        <div style={{fontSize:12,color:T.stone,textAlign:"center",margin:"12px 0"}}>What this app does</div>
        {[
          {emoji:"📋",title:"100-Question Self Assessment",sub:"Sleep · Breath · Brain · Gut · Movement · Pain · Nutrition · Heart · Lifestyle · Goals",color:T.teal},
          {emoji:"📊",title:"Radar Chart Results",sub:"10 area scores · Strengths · Areas needing care",color:T.gold},
          {emoji:"✨",title:"AI Body Report",sub:"Your body story in scientific and poetic language",color:"#C4956A"},
          {emoji:"🔥",title:"Personalized Practice Sessions",sub:"Know · Move · Create · Record — based on your scores",color:"#9B8DB4"},
        ].map((item,i)=>(
          <div key={i} style={{...card(item.color+"33"),display:"flex",gap:12,alignItems:"flex-start",marginBottom:8}}>
            <div style={{fontSize:24,flexShrink:0}}>{item.emoji}</div>
            <div>
              <div style={{fontSize:14,fontWeight:700,color:item.color,marginBottom:2}}>{item.title}</div>
              <div style={{fontSize:12,color:T.stone,lineHeight:1.5}}>{item.sub}</div>
            </div>
          </div>
        ))}
        <button style={{...outBtn,marginTop:6}} onClick={()=>setScreen("sources")}>📚 Evidence & Sources</button>
        <div style={{textAlign:"center",marginTop:20,fontSize:12,color:T.stone,lineHeight:2}}>
          Like a horoscope reads the moment of your birth,<br/>
          these questions read the state of your body <em>right now</em>.<br/>
          <span style={{color:T.teal,fontSize:11}}>The more honest your answers, the deeper the report.</span>
        </div>
      </div>
    </div>
  );

  if(screen==="survey") {
    const catObj = CATS.find(c=>c.id===cat);
    const ansKey = `${cat}_${qIdx}`;
    const curAns = answers[ansKey];
    return (
      <div style={base}>
        <div style={{background:T.dk,padding:"16px 20px 0"}}>
          <div style={{height:4,background:"rgba(78,205,196,0.1)",borderRadius:2,overflow:"hidden",marginBottom:6}}>
            <div style={{height:"100%",width:`${surveyPct}%`,background:T.teal,borderRadius:2,transition:"width 0.3s"}}/>
          </div>
          <div style={{display:"flex",justifyContent:"space-between",padding:"4px 0 12px",fontSize:12,color:T.stone}}>
            <span style={{color:catObj.color,fontWeight:700}}>{catObj.emoji} {catObj.label}</span>
            <span>{doneQ}/{totalQ}</span>
          </div>
        </div>
        <div style={{padding:"16px 20px 40px"}}>
          <div style={card()}>
            <div style={{display:"inline-flex",alignItems:"center",gap:6,
              background:catObj.color+"22",color:catObj.color,
              borderRadius:20,padding:"4px 12px",fontSize:12,fontWeight:700,marginBottom:14}}>
              {catObj.emoji} {catObj.label}
            </div>
            <div style={{fontSize:16,fontWeight:600,lineHeight:1.6,marginBottom:18}}>{q.q}</div>
            {q.type==="choice"&&q.options.map((opt,i)=>(
              <button key={i} style={{display:"block",width:"100%",textAlign:"left",
                padding:"12px 14px",borderRadius:10,
                border:`2px solid ${curAns===i?T.teal:"rgba(78,205,196,0.15)"}`,
                background:curAns===i?"rgba(78,205,196,0.1)":T.lt,
                color:curAns===i?T.teal:T.white,
                fontSize:14,cursor:"pointer",marginBottom:7,fontWeight:curAns===i?700:400}}
                onClick={()=>save(i)}>{opt}</button>
            ))}
            {q.type==="text"&&(
              <textarea style={{width:"100%",minHeight:86,background:T.navy,
                border:`2px solid rgba(78,205,196,0.2)`,borderRadius:10,
                padding:"12px",fontSize:14,resize:"vertical",outline:"none",
                fontFamily:"inherit",boxSizing:"border-box",color:T.white}}
                placeholder="Write freely..."
                value={curAns||""} onChange={e=>save(e.target.value)}/>
            )}
            {q.type==="slider"&&(
              <div>
                <div style={{textAlign:"center",fontSize:44,fontWeight:900,color:T.teal,marginBottom:6}}>
                  {answers[ansKey]??sliderVal}
                  <span style={{fontSize:18,color:T.stone}}>/10</span>
                </div>
                <input type="range" min={1} max={10} value={answers[ansKey]??sliderVal}
                  style={{width:"100%",accentColor:T.teal}}
                  onChange={e=>{const v=Number(e.target.value);setSliderVal(v);save(v);}}/>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:11,color:T.stone,marginTop:4}}>
                  <span>1 (Very poor)</span><span>10 (Excellent)</span>
                </div>
              </div>
            )}
            <div style={{display:"flex",gap:8,marginTop:18}}>
              {(catIdx>0||qIdx>0)&&(
                <button style={{...bigBtn(false),flex:1,marginBottom:0}} onClick={surveyPrev}>← Back</button>
              )}
              <button style={{...bigBtn(true),flex:2,marginBottom:0}} onClick={surveyNext}
                disabled={q.type==="choice"&&curAns===undefined}>
                {catIdx===CAT_KEYS.length-1&&qIdx===qs.length-1?"Complete ✓":"Next →"}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if(screen==="result") {
    const overall = Math.round(Object.values(scores).reduce((a,b)=>a+b,0)/Object.values(scores).length);
    const st = getStatus(overall);
    const sorted = [...CAT_KEYS].sort((a,b)=>(scores[b]||0)-(scores[a]||0));
    return (
      <div style={base}>
        <div style={{background:T.dk,padding:"40px 24px 28px",textAlign:"center"}}>
          <div style={{fontSize:11,color:T.stone,marginBottom:6}}>My Body Map</div>
          <div style={{fontSize:70,fontWeight:900,color:st.color,lineHeight:1}}>{overall}</div>
          <div style={{fontSize:12,color:T.stone,marginBottom:10}}>/ 100</div>
          <div style={{display:"inline-block",background:st.color+"22",color:st.color,
            borderRadius:20,padding:"5px 18px",fontSize:13,fontWeight:700}}>
            {st.dot} {st.label}
          </div>
          <Wave/>
        </div>
        <div style={{padding:"0 20px 40px"}}>
          <div style={{...card(),textAlign:"center",paddingTop:20}}>
            <Radar scores={scores}/>
          </div>
          <div style={card()}>
            <div style={{fontSize:13,fontWeight:700,color:T.teal,marginBottom:14}}>Scores by Category</div>
            {sorted.map(k=>{
              const p=scores[k]||0, s=getStatus(p), c=CATS.find(x=>x.id===k);
              return (
                <div key={k} style={{display:"flex",alignItems:"center",marginBottom:10}}>
                  <div style={{fontSize:12,color:T.white,width:90}}>{c.emoji} {c.label}</div>
                  <div style={{flex:1,height:6,background:"rgba(255,255,255,0.06)",
                    borderRadius:3,margin:"0 8px",overflow:"hidden"}}>
                    <div style={{height:"100%",width:`${p}%`,background:c.color,borderRadius:3}}/>
                  </div>
                  <div style={{fontSize:12,fontWeight:700,color:s.color,width:26,textAlign:"right"}}>{p}</div>
                </div>
              );
            })}
          </div>
          <div style={card()}>
            <div style={{fontSize:13,fontWeight:700,color:T.teal,marginBottom:14}}>Basic Analysis Report</div>
            <div style={{fontSize:14,lineHeight:2,color:T.white,whiteSpace:"pre-wrap"}}>{buildBasicReport(scores)}</div>
          </div>
          <div style={card()}>
            {aiLoading?(
              <div style={{textAlign:"center",padding:"32px 0"}}>
                <div style={{fontSize:32,marginBottom:10}}>🌿</div>
                <div style={{fontSize:14,color:T.teal}}>Reading the language of your body...</div>
              </div>
            ):aiError?(
              <div role="alert" style={{border:`1px solid ${T.ember}`,background:"rgba(232,115,74,0.08)",borderRadius:10,padding:"16px"}}>
                <div style={{fontSize:14,fontWeight:700,color:T.ember,marginBottom:6}}>⚠️ The AI report could not be created</div>
                <div style={{fontSize:12,color:T.stone,marginBottom:10}}>What follows is not an AI report.</div>
                <div style={{fontSize:13,lineHeight:1.9,color:T.white,whiteSpace:"pre-wrap",marginBottom:14}}>{aiError}</div>
                <button style={{...outBtn,borderColor:T.ember,color:T.ember,marginBottom:0}} onClick={getAI}>↻ Try again</button>
              </div>
            ):aiReport?(
              <div>
                <div style={{fontSize:13,fontWeight:700,color:T.teal,marginBottom:14}}>✨ AI Body Report</div>
                <div style={{fontSize:14,lineHeight:2,color:T.white,whiteSpace:"pre-wrap"}}>{aiReport}</div>
                <AiSources items={aiSources} lang="en"/>
              </div>
            ):(
              <button style={bigBtn(true)} onClick={getAI}>✨ Get My AI Body Report</button>
            )}
          </div>
          <Wave/>
          <div style={{fontSize:13,fontWeight:700,color:T.teal,margin:"16px 0 8px"}}>
            🔥 Recommended Practice Sessions
          </div>
          <div style={{fontSize:12,color:T.stone,marginBottom:12}}>
            Ordered by areas needing most care
          </div>
          <SafetyNote lang="en"/>
          {recSessions.map(s=>{
            const c = CATS.find(x=>x.id===s.cat);
            const isDone = done[s.id];
            return (
              <div key={s.id} onClick={()=>openSess(s)}
                style={{...card(isDone?T.teal+"44":c?.color+"33"),cursor:"pointer",
                  borderLeft:`3px solid ${isDone?T.teal:c?.color||T.teal}`}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                  <div style={{flex:1}}>
                    <div style={{fontSize:11,color:c?.color,marginBottom:4,fontWeight:700}}>
                      {c?.emoji} {c?.label}
                    </div>
                    <div style={{fontSize:14,fontWeight:600,marginBottom:4}}>{s.title}</div>
                    <div style={{fontSize:12,color:T.stone}}>{s.yoga.name}</div>
                    <div style={{fontSize:11,color:T.teal,marginTop:4}}>📚 sources {(s.src||[]).length}</div>
                  </div>
                  <div style={{fontSize:20,marginLeft:12,flexShrink:0,color:isDone?T.teal:T.stone}}>
                    {isDone?"◯":s.visual}
                  </div>
                </div>
              </div>
            );
          })}
          <Wave/>
          <button style={bigBtn(false)} onClick={()=>setScreen("home")}>← Home</button>
          <button style={bigBtn(false)} onClick={()=>{setScreen("survey");setCatIdx(0);setQIdx(0);setAnswers({});}}>
            Start Over
          </button>
        </div>
      </div>
    );
  }

  if(screen==="session"&&activeSess) {
    const s = activeSess;
    const c = CATS.find(x=>x.id===s.cat);
    const bc = c?.color||T.teal;
    const phases = ["sci","yoga","craft","done"];
    const pLabel = {sci:"Know",yoga:"Move",craft:"Create",done:"Record"};
    return (
      <div style={base}>
        <div style={{background:T.dk,padding:"16px 20px 0"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
            <div style={{fontSize:11,color:T.stone,cursor:"pointer"}}
              onClick={()=>setScreen("result")}>← Report</div>
            <div style={{display:"flex",gap:10}}>
              {phases.map((p,i)=>(
                <div key={p} style={{textAlign:"center"}}>
                  <div style={{width:5,height:5,borderRadius:"50%",margin:"0 auto 3px",
                    background:learnStep===p?bc:phases.indexOf(learnStep)>i?"#7a6540":"rgba(255,255,255,0.1)"}}/>
                  <div style={{fontSize:"0.5rem",color:learnStep===p?bc:T.stone}}>{pLabel[p]}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{padding:"16px 20px 40px"}}>
          <div style={{display:"inline-flex",alignItems:"center",gap:6,
            background:bc+"22",color:bc,borderRadius:20,padding:"4px 12px",
            fontSize:12,fontWeight:700,marginBottom:14}}>
            {c?.emoji} {c?.label}
          </div>
          <div style={{fontSize:"1.1rem",fontWeight:700,lineHeight:1.5,marginBottom:14}}>{s.title}</div>

          {learnStep==="sci"&&(
            <div>
              <div style={{textAlign:"center",fontSize:"2.5rem",color:bc,marginBottom:14}}>{s.visual}</div>
              <div style={{...card(bc+"33"),padding:"16px"}}>
                <span style={lbl}>SCIENCE</span>
                <div style={{fontSize:"0.86rem",lineHeight:1.9,marginBottom:10,color:T.white}}>{s.science}</div>
                <div style={{fontFamily:"monospace",fontSize:"0.75rem",color:T.stone,lineHeight:1.6}}>{s.formula}</div>
              </div>
              <SourceList ids={s.src} lang="en"/>
              <p style={{fontSize:"0.72rem",color:T.stone,fontStyle:"italic",lineHeight:1.8,marginBottom:14}}>
                Read this aloud three times. The lips remember first.
              </p>
              <button style={{...outBtn,borderColor:bc,color:bc}}
                onClick={()=>setLearnStep("yoga")}>Got it → Move</button>
            </div>
          )}

          {learnStep==="yoga"&&(
            <div>
              <span style={lbl}>TODAY'S PRACTICE</span>
              <div style={{fontSize:"1.1rem",fontWeight:600,marginBottom:5}}>{s.yoga.name}</div>
              <div style={{fontSize:"0.8rem",color:bc,lineHeight:1.8,marginBottom:18}}>{s.yoga.breath}</div>
              <SafetyNote text={s.caution} lang="en"/>
              <Timer duration={s.yoga.duration} cue={s.yoga.cue} onDone={()=>setYd(true)}/>
              <SourceList ids={s.src} lang="en"/>
              {yd&&(
                <button style={{...outBtn,borderColor:bc,color:bc,marginTop:14}}
                  onClick={()=>setLearnStep("craft")}>Body remembered → Create</button>
              )}
            </div>
          )}

          {learnStep==="craft"&&(
            <div>
              <span style={lbl}>TODAY'S DRAWING / CALLIGRAPHY</span>
              <div style={{...card(bc+"22"),padding:"18px",marginBottom:14}}>
                <div style={{fontSize:"0.95rem",lineHeight:1.9}}>{s.craft}</div>
              </div>
              <p style={{fontSize:"0.72rem",color:T.stone,fontStyle:"italic",lineHeight:1.9,marginBottom:18}}>
                Pick up a pen or brush.<br/>Don't think.<br/>Your body already knows.
              </p>
              <button style={{...outBtn,background:bc,color:T.navy,borderColor:bc}}
                onClick={finishSess}>One stroke made — Complete</button>
            </div>
          )}

          {learnStep==="done"&&(
            <div style={{textAlign:"center",paddingTop:28}}>
              <div style={{fontSize:"2.5rem",color:bc,marginBottom:10}}>◯</div>
              <div style={{fontSize:"1rem",fontWeight:600,marginBottom:4}}>{s.title}</div>
              <div style={{fontSize:"0.72rem",color:T.stone,lineHeight:2,marginBottom:6}}>Know → Move → Create</div>
              <div style={{fontSize:"0.68rem",color:T.stone,marginBottom:24}}>
                The body remembers. Tomorrow the flame burns on.
              </div>
              <button style={bigBtn(true)} onClick={()=>setScreen("result")}>← Back to Report</button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return <div style={base}/>;
}
