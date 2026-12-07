// Offline cache. Bump VERSION whenever you change any file so phones pick up the new version.
const VERSION = 'rebuild-v2';
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icons/icon-180.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'img/ex/Arm_Circles_0.jpg',
  'img/ex/Arm_Circles_1.jpg',
  'img/ex/Barbell_Glute_Bridge_0.jpg',
  'img/ex/Barbell_Glute_Bridge_1.jpg',
  'img/ex/Butt_Lift_Bridge_0.jpg',
  'img/ex/Butt_Lift_Bridge_1.jpg',
  'img/ex/Butterfly_0.jpg',
  'img/ex/Butterfly_1.jpg',
  'img/ex/Cat_Stretch_0.jpg',
  'img/ex/Cat_Stretch_1.jpg',
  'img/ex/Childs_Pose_0.jpg',
  'img/ex/Childs_Pose_1.jpg',
  'img/ex/Crunches_0.jpg',
  'img/ex/Crunches_1.jpg',
  'img/ex/Dead_Bug_0.jpg',
  'img/ex/Dead_Bug_1.jpg',
  'img/ex/Dumbbell_Bicep_Curl_0.jpg',
  'img/ex/Dumbbell_Bicep_Curl_1.jpg',
  'img/ex/Dumbbell_Shoulder_Press_0.jpg',
  'img/ex/Dumbbell_Shoulder_Press_1.jpg',
  'img/ex/Hammer_Curls_0.jpg',
  'img/ex/Hammer_Curls_1.jpg',
  'img/ex/Hamstring_Stretch_0.jpg',
  'img/ex/Hamstring_Stretch_1.jpg',
  'img/ex/Incline_Dumbbell_Press_0.jpg',
  'img/ex/Incline_Dumbbell_Press_1.jpg',
  'img/ex/Leg_Press_0.jpg',
  'img/ex/Leg_Press_1.jpg',
  'img/ex/Leverage_Chest_Press_0.jpg',
  'img/ex/Leverage_Chest_Press_1.jpg',
  'img/ex/Lying_Leg_Curls_0.jpg',
  'img/ex/Lying_Leg_Curls_1.jpg',
  'img/ex/Mountain_Climbers_0.jpg',
  'img/ex/Mountain_Climbers_1.jpg',
  'img/ex/Plank_0.jpg',
  'img/ex/Plank_1.jpg',
  'img/ex/Pushups_0.jpg',
  'img/ex/Pushups_1.jpg',
  'img/ex/Seated_Bent-Over_Rear_Delt_Raise_0.jpg',
  'img/ex/Seated_Bent-Over_Rear_Delt_Raise_1.jpg',
  'img/ex/Seated_Cable_Rows_0.jpg',
  'img/ex/Seated_Cable_Rows_1.jpg',
  'img/ex/Seated_Calf_Raise_0.jpg',
  'img/ex/Seated_Calf_Raise_1.jpg',
  'img/ex/Shoulder_Circles_0.jpg',
  'img/ex/Shoulder_Circles_1.jpg',
  'img/ex/Side_Bridge_0.jpg',
  'img/ex/Side_Bridge_1.jpg',
  'img/ex/Side_Lateral_Raise_0.jpg',
  'img/ex/Side_Lateral_Raise_1.jpg',
  'img/ex/Standing_Hip_Circles_0.jpg',
  'img/ex/Standing_Hip_Circles_1.jpg',
  'img/ex/Thigh_Abductor_0.jpg',
  'img/ex/Thigh_Abductor_1.jpg',
  'img/ex/Triceps_Pushdown_-_Rope_Attachment_0.jpg',
  'img/ex/Triceps_Pushdown_-_Rope_Attachment_1.jpg',
  'img/ex/Walking_Treadmill_0.jpg',
  'img/ex/Walking_Treadmill_1.jpg',
  'img/ex/Wide-Grip_Lat_Pulldown_0.jpg',
  'img/ex/Wide-Grip_Lat_Pulldown_1.jpg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Serve from cache straight away, refresh the cache in the background.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || ![location.origin, 'https://fonts.googleapis.com', 'https://fonts.gstatic.com'].includes(new URL(e.request.url).origin)) return;
  e.respondWith(
    caches.open(VERSION).then(async (cache) => {
      const hit = await cache.match(e.request, { ignoreSearch: true });
      const net = fetch(e.request)
        .then((res) => { if (res.ok || res.type === 'opaque') cache.put(e.request, res.clone()); return res; })
        .catch(() => hit);
      return hit || net;
    })
  );
});
