// All teacher-facing wording lives here. Australian spelling, plain words, no dashes as punctuation.
const STRANDS = [
  { k: 'steps', name: 'Plan the steps', q: 'Can they say what should happen, in order, before the robot moves?' },
  { k: 'code', name: 'Code the robot', q: 'Can they turn the plan into instructions the robot can follow?' },
  { k: 'sense', name: 'Sense and measure', q: 'Can they use what the robot detects, or what they measure, to make a decision?' },
  { k: 'fix', name: 'Test and fix', q: 'Can they find out why it went wrong and change one thing?' },
  { k: 'people', name: 'Work with people', q: 'Can they share the work and make something that helps someone?' }
];

const YEARS = [
{
  id: 0, short: 'P', label: 'Prep', robot: 'Tale-Bot Pro', bg: '#FFA245', ink: '#3D1B46', deep: '#F37024', light: true,
  head: 'Say it in order.',
  idea: 'A robot does exactly what it is told, in the order it is told.',
  intro: 'Tale-Bot has no screen: children press buttons on top of it to send it across a mat. The challenge is deciding which move comes first.',
  fresh: 'Order', end: 'Tell a short story by sending Tale-Bot through three pictures.',
  pins: [ { x: 44, y: 16, t: 'Forward', side: 't', l: 20, o: -9, m: -5 }, { x: 56, y: 11, t: 'Go', side: 't', l: 16, o: 3, m: 4 }, { x: 9, y: 60, t: 'The front', side: 'b', l: 25, o: -7 } ],
  skills: {
    steps: ['Put two to five moves in order to reach a place.', 'Children lay arrow cards on the mat and trace the path with a finger before anyone touches a button.'],
    code: ['Press the matching buttons in order, then press go.', 'They clear the old code first. One child reads the cards aloud while another presses.'],
    sense: ['Count the steps in a move and say which way the robot is facing.', 'They point to Tale-Bot\'s eyes before they choose a turn.'],
    fix: ['Notice when the robot goes off course and change one move.', '\"It turned too early.\" The child swaps one card and tries again.'],
    people: ['Take turns and tell a classmate where the robot is going and why.', 'Reader, presser and watcher swap roles after every run.']
  },
  lessons: [
    ['Be the robot', 'No robot yet. Tape squares on the floor. One child is the robot and can only follow \"forward\", \"turn left\" and \"turn right\". Leave an instruction out on purpose and see what happens.', 'Follow and give one clear instruction at a time.', 1],
    ['Meet Tale-Bot', 'Each group presses one button, then go, and draws what that button does. Hold the cross button to clear the code before each new attempt.', 'Match each button to the move it makes.'],
    ['Cards first, buttons second', 'Lay arrow cards for a path of two or three moves, trace it with a finger, then press the buttons and watch.', 'Plan a path before pressing anything.'],
    ['Turn, then go', 'A turn spins Tale-Bot on the spot, so it needs a forward step to leave the square. Children stand up and try this with their own bodies first.', 'Tell the difference between a turn and a step.'],
    ['Fix the path', 'Show a path with one wrong card. Groups act it out, find the card and swap it.', 'Find one wrong step and fix it.'],
    ['Tell it with Tale-Bot', 'Choose three pictures from a familiar story. Send Tale-Bot to each one in order while the group retells the story aloud.', 'Match a set of moves to the order of a story.']
  ],
  look: ['Presses buttons and watches what happens. Can say where the robot should go.', 'Lays out three or more moves, presses them in order and can point to the move that went wrong.', 'Plans a longer path with two turns, or finds a second way to the same square.'],
  mix: [['The child thinks a turn also moves the robot forward.', 'Stand up, turn on the spot, and ask: \"Have I left my square?\"'], ['The child keeps adding moves to fix a mistake.', 'Hold clear with the child for more than a second, then restart the whole path from the cards.']],
  words: ['forward', 'back', 'turn', 'order', 'clear', 'go'],
  groups: 'Groups of three: a reader, a presser and a watcher.',
  before: ['Charge every robot the day before.', 'Turn Tale-Bot on with the power button on its back, next to the charging port. To stop it while it is moving, press the orange play button.', 'Use a mat with 10 cm squares. One press of forward moves Tale-Bot 10 cm.', 'Show children how to clear: hold the cross button for more than a second. A quick press only removes the last move.', 'Put a sticky dot beside Tale-Bot\'s left side until children know left from right.'],
  care: 'Use Tale-Bot on the floor. The maker advises keeping it away from high places and edges, because a fall can damage it.',
  alt: 'A child presses the buttons on top of a Tale-Bot robot', photoCredit: 'MatataStudio',
  links: [['Tale-Bot Pro, from the maker', 'https://www.matatastudio.com/tale-bot-pro.html']],
  ac: ['AC9TDIFK01', 'AC9TDIFK02'], vc: ['VC2TDI2C02', 'VC2TDI2S01'],
  acNote: 'The Australian Curriculum does not require algorithms until Years 1 and 2. This is early practice through play.'
},
{
  id: 1, short: '1', label: 'Year 1', robot: 'Sphero Indi', bg: '#FFD157', ink: '#4F2759', deep: '#DFAB57', light: true,
  head: 'Colours are commands.',
  idea: 'A robot can read a signal, and each signal means one thing.',
  intro: 'Indi is a small car that reads the colour underneath it. Children lay coloured tiles on the floor as the code: blue turns right, pink turns left and purple sets off a celebration.',
  fresh: 'Signals', end: 'Design a road that delivers something, then swap it with another group to read.',
  pins: [ { x: 18, y: 72, t: 'Front lights', side: 'b', l: 20 }, { x: 49, y: 33, t: 'Top light shows the colour it read', side: 't', l: 31 }, { x: 49, y: 95, t: 'Colour sensor is underneath', side: 'b', l: 10 } ],
  skills: {
    steps: ['Plan a road of five to eight tiles with a start, two turns and an end.', 'Groups draw the road on grid paper before they collect any tiles.'],
    code: ['Use one colour per command and read a road of tiles aloud.', '\"Green go, blue right, green go, purple celebrate.\"'],
    sense: ['Explain that Indi reads the colour under it and reacts.', 'Children cover a tile and predict what Indi will do without it.'],
    fix: ['Find the tile that caused the problem and swap only that tile.', 'They start Indi again from green and stop at the first surprise.'],
    people: ['Build a road for someone else and check they can read it.', 'Another group predicts the route first, then runs it.']
  },
  lessons: [
    ['Traffic light bodies', 'No robot yet. Move around the hall and follow colour cards: green go, yellow slow, red stop, pink left, blue right. Then change what one colour means and discuss what goes wrong.', 'Explain why a signal must mean one thing.', 1],
    ['Meet Indi', 'Start on green. Add one new colour at a time and record what Indi does in a class colour key. Allow about five metres of clear floor.', 'Match at least four colours to their commands.'],
    ['Turn the corner', 'Use pink and blue to make an L shape, then a square. Crouch behind Indi so its left is your left.', 'Choose the correct turn from the robot\'s point of view.'],
    ['Read before you roll', 'Cover Indi with a cup. The group reads the road aloud and points to where it will finish. Then lift the cup and go.', 'Predict a route before running it.'],
    ['The mystery tile', 'One child changes a single tile in secret. The others run the road, spot the problem and put it right.', 'Find one mistake in a set of commands.'],
    ['Special delivery', 'Design a road that delivers something to someone, such as mail to the office or food to a pet. It must start on green, end on purple and turn at least twice.', 'Plan, build and test a road with a purpose.']
  ],
  look: ['Knows green starts Indi and red stops it. Lays tiles by trial and error.', 'Plans a road with two turns, predicts where it ends and fixes one wrong tile.', 'Predicts which way Indi will face as well as where it stops, or builds a different road to the same place.'],
  mix: [['The child picks left or right from where they are sitting.', 'Crouch behind Indi together: \"If you were driving, which hand?\"'], ['The child changes five tiles at once.', 'Ask: \"Which tile was Indi on when it surprised you?\" Change that one.']],
  words: ['signal', 'command', 'tile', 'left', 'right', 'predict'],
  groups: 'Two or three children to each Indi.',
  before: ['Charge every Indi the day before. The eyes show battery level: blue means charging, green means full and flashing red means it needs a charge.', 'Press the power button to turn Indi on. It reads the tiles straight away, with no app or screen.', 'Give each group only the colours needed for the task.', 'Every road starts with a green tile. If the next tile is too far away, Indi stops by itself, so move the tiles closer.', 'Keep the tiles out of direct sunlight. Faded colours confuse the sensor.', 'For children who cannot tell the colours apart, put a sticky note with the colour name beside each tile, clear of the road.'],
  care: 'Wipe or shake the tiles clean. Grit and shiny floors make the colours harder to read.',
  alt: 'Two children crouch on a library floor sending an Indi robot along coloured tiles', photoCredit: 'Sphero',
  links: [['Sphero Edu (Indi lessons and app)', 'https://edu.sphero.com/']],
  ac: ['AC9TDI2P02', 'AC9TDI2K02'], vc: ['VC2TDI2C02', 'VC2TDI2D01']
},
{
  id: 2, short: '2', label: 'Year 2', robot: 'Ozobot Ari', bg: '#FDAFBD', ink: '#4F2759', deep: '#FA7F95', light: true,
  head: 'Choose at the corner.',
  idea: 'A rule can decide what happens next, and people choose the rule.',
  intro: 'Ari follows a line drawn in marker. Small colour codes on the line tell it to speed up, slow down or turn. With no code at a corner, Ari chooses a direction at random. That is the teaching moment.',
  fresh: 'Choices', end: 'Draw a map that guides Ari to where someone needs to go.',
  pins: [ { x: 48, y: 10, t: 'Touchscreen', side: 't', l: 11 }, { x: 60, y: 57, t: 'Sensors that detect nearby objects', side: 'r', l: 42, w: 118 }, { x: 50, y: 98, t: 'Line and colour sensors are underneath', side: 'b' } ],
  skills: {
    steps: ['Plan a route with a choice in it: at this corner, go this way.', 'Children mark each junction on paper and write a direction beside it.'],
    code: ['Use colour codes for speed and direction, in the right place and order.', 'They can explain why "green, black, red" is not the same as "red, black, green".'],
    sense: ['Show that Ari follows a dark line and reads colours along it.', 'They test a thin line, a thick line and a gap, then describe what Ari can read.'],
    fix: ['Check the line, the colours and the spacing before changing the plan.', 'They redraw a wobbly code and keep the same plan.'],
    people: ['Make a route for a real person and explain each choice.', '\"We went past the toilets because Grandad needs to stop there.\"']
  },
  lessons: [
    ['Human crossroads', 'No robot yet. Tape a crossroads on the floor. Walk up to it with no sign and toss a coin to decide, then add a sign and walk it again. What changed?', 'Tell the difference between chance and a rule.', 1],
    ['What can Ari read?', 'Draw lines about 5 mm thick in black marker. Try curves, corners, gaps and thin lines. Make a class poster of lines that work.', 'Draw a line that Ari can follow from start to end.'],
    ['Fast and slow', 'Add codes for slow, cruise and fast. Time each one over the same distance.', 'Place a speed code and describe what it changed.'],
    ['Choose at the corner', 'Run Ari through a junction ten times with no code and tally where it goes. Add a direction code and tally ten more.', 'Use a code to replace a random choice.'],
    ['Check my map', 'Swap maps. Predict the route, run it, then help each other fix codes that are messy, crowded or in the wrong order.', 'Identify whether the problem is the line, the code or the plan.'],
    ['A map for someone', 'Choose a person who needs to get somewhere. Draw a route with at least two junctions and be ready to explain every code.', 'Design a route with choices suited to that person.']
  ],
  look: ['Draws a line Ari can follow and copies a code from the chart.', 'Uses direction codes at two junctions and explains what would happen without them.', 'Combines speed and direction codes and gives a reason for each one.'],
  mix: [['The child thinks Ari \"knew\" where to go when it guessed correctly.', 'Run it five more times. \"Is that knowing, or luck?\"'], ['The child thinks Ari is broken when a code does not work.', 'Check in this order: line thickness, code colours, space around the code, then the end Ari comes from. Ari must reach the first colour on the chart first.']],
  words: ['rule', 'choice', 'junction', 'code', 'random', 'route'],
  groups: 'Two children to each Ari: one draws, one drives, then they swap.',
  before: ['Turn Ari on by holding the side button for three seconds. When the eyes blink, swipe left, tap Computer Science and choose Color Codes.', 'Use Ozobot markers on white matte paper. Write the colour names on the markers and the code chart for children who cannot tell the colours apart.', 'Draw codes as small 5 mm squares that touch each other. Put them in a gap in the line, not over the black.', 'Keep codes about 5 cm apart, and 2.5 cm away from any corner or junction.', 'Draw every junction with straight lines that meet at right angles, like a T or a plus sign. Ozobot advises against slanted or curved junctions.', 'Have white sticker labels ready, so children can cover a code that did not work and draw it again. Test one with Ari first.'],
  care: 'Ari charges in about an hour and runs for about four. Dock the class set at recess.',
  alt: 'A hand steadies an Ozobot Ari on a thick black line', photoCredit: 'Ozobot',
  links: [['Colour code chart and drawing guide (PDF)', 'https://shop.ozobot.com/cdn/shop/files/Ari_Color_Codes_Guide.pdf'], ['Ozobot Ari', 'https://ozobot.com/ari/'], ['Ozobot lessons', 'https://classroom.ozobot.com/']],
  ac: ['AC9TDI2P02', 'AC9TDI2P01', 'AC9TDI2K02'], vc: ['VC2TDI2C02', 'VC2TDI2C01', 'VC2TDI2D01'],
  acNote: 'These lessons teach sequence and decisions. Add a short activity on repetition this year as well, such as a clapping pattern written as "repeat 4 times". This guide mostly leaves repetition until Year 3 (AC9TDI2P02, VC2TDI2C02).'
},
{
  id: 3, short: '3', label: 'Year 3', robot: 'Ozobot Ari', bg: '#D33252', ink: '#FFFFFF', deep: '#983859', light: false,
  head: 'Repeat steps, then let Ari decide.',
  idea: 'Code can repeat itself, and it can react without being told each time.',
  intro: 'Same robot, new language. Children leave the markers behind and drive Ari with blocks on a screen. A repeat block saves them writing the same steps again and again. An if block lets Ari respond to what is in front of it.',
  fresh: 'Loops and conditions', end: 'Code a helper robot that patrols and stops when something is in the way.',
  pins: [ { x: 25, y: 20, t: 'Touchscreen', side: 'l', l: 30 }, { x: 62, y: 80, t: 'Notices things nearby', side: 'b', l: 23.5 }, { x: 94, y: 42, t: 'Power button', side: 'r', l: 9, w: 70 } ],
  skills: {
    steps: ['Identify a repeating pattern and describe a choice as if, then, otherwise.', 'Children circle the repeated part of a clapping pattern before they see a repeat block.'],
    code: ['Build block code with a repeat and an if.', 'A square takes eight blocks the long way and three with a repeat.'],
    sense: ['Use the distance sensor to make Ari respond to something in front of it.', 'They hold a hand in front of Ari and say which part of the code is running.'],
    fix: ['Predict, run, then follow the code block by block to find the problem.', 'One child follows the blocks with a finger while a partner watches the robot.'],
    people: ['Code in pairs and check the robot is safe around other people\'s things.', 'One child has the mouse and the other has the plan. They swap every few minutes.']
  },
  lessons: [
    ['Shrink the song', 'No robot yet. Write out a clapping pattern or chorus in full. Find the part that repeats and rewrite it with \"repeat 4 times\". How much shorter is it?', 'Describe a repeated pattern as a loop.', 1],
    ['Same robot, new language', 'Connect Ari and code one move children made last year with markers. Compare the two ways of saying it.', 'Run block code and match each block to a move.'],
    ['Repeat to draw', 'Drive a square the long way, then code it with one repeat block. Try a triangle and a hexagon.', 'Use a loop in place of copied blocks.'],
    ['If something is there', 'Add a distance check. If something is close, stop and flash. Otherwise, keep driving.', 'Write one if with two outcomes.'],
    ['Keep checking', 'Put the if inside the repeat so Ari checks again and again. Then take it out and see why one check is not enough.', 'Explain why the check belongs inside the loop.'],
    ['Helper robot', 'Choose a place, such as the library or a corridor. Code a patrol that responds when an unexpected object appears.', 'Combine a loop and a condition for a real purpose.']
  ],
  look: ['Builds a sequence of blocks and copies a repeat with help.', 'Uses a repeat to make code shorter, and an if that gives two different results.', 'Puts an if inside a loop and explains what happens each time around.'],
  mix: [['The child thinks the robot keeps checking after a single if.', 'Read the code aloud together. \"Where does it say check again?\"'], ['The child puts the whole program in the repeat.', 'Ask: \"Which part should only happen once?\" Pull that part out.']],
  words: ['loop', 'repeat', 'condition', 'if', 'otherwise', 'sensor'],
  groups: 'Pairs: one drives the screen, one reads the plan.',
  before: ['Update every Ari well before the first lesson. Ozobot\'s support for older Ari software (versions starting with 0.2) ended on 31 December 2026, and Bluetooth needs the update too. It is installed by USB cable from Chrome, in two parts, with a restart after each. Then update Ari\'s apps to match.', 'To see which version an Ari has, swipe left on Ari, scroll down to System and open Settings, then General, then About. The version is beside Build Fingerprint.', 'On Ari, swipe left and choose Computer Science, then Blockly. In Ozobot Editor, open Devices and press +Ari.', 'On a laptop, use Chrome. If Ari is on WiFi, turn its WiFi off first. Choose \"Connect over BLE only\" (that is Bluetooth, with no WiFi needed), press Connect Ari and pick the name shown on Ari\'s screen. Ready means it is connected.', 'On an iPad, Ari must already be on WiFi, which takes a computer to set up. Choose \"Connect over WiFi\", press Connect Ari, switch to manual mode, type the 8-digit key on Ari\'s screen and press Connect.', 'Number each robot and match it to a device.', 'Lessons 5 and 6 build on earlier code. In Ozobot Editor, Download saves the code as a file and Share gives you a code to reopen it.'],
  care: 'Ari can sense objects up to about a metre away, but only in front. Start tests with a big, light-coloured box.',
  alt: 'An Ozobot Ari with a glowing star map on its screen, following a black line', photoCredit: 'Ozobot',
  links: [['Connect Ari, step by step', 'https://ozobot.com/ari-resources-page-editor-and-wifi/'], ['Update Ari, step by step', 'https://ozobot.com/blogs/news/update-ozobot-ari-bluetooth-no-wifi'], ['Update Ari\'s apps', 'https://ozobot.com/pages/install-and-update-ari-apps'], ['Ozobot Editor', 'https://editor.ozobot.com/'], ['Ozobot lessons', 'https://classroom.ozobot.com/']],
  ac: ['AC9TDI4P02', 'AC9TDI4P04', 'AC9TDI4K01'], vc: ['VC2TDI4C02', 'VC2TDI4C04', 'VC2TDI4S01'],
  acNote: 'These lessons use one robot and its app. Look at other digital systems as well, and what each one is for (AC9TDI4K01, VC2TDI4S01).'
},
{
  id: 4, short: '4', label: 'Year 4', robot: 'Sphero BOLT', bg: '#2F60C7', ink: '#FFFFFF', deep: '#4242A1', light: false,
  head: 'Measure it, then change it.',
  idea: 'Small changes in direction, speed and time can be measured, recorded and improved.',
  intro: 'BOLT is a robotic ball controlled by three numbers: heading, speed and time. It does not always stop exactly where students expect, and measuring that difference brings in the maths and the science.',
  fresh: 'Values and fair tests', end: 'Roll a three-part rescue route, with data to back up every number in the code.',
  pins: [ { x: 45, y: 34, t: 'Lights that show words, pictures or data', side: 't', l: 39, o: -18 }, { x: 82, y: 72, t: 'Motors drive the ball from inside', side: 'b', l: 18 }, { x: 78, y: 10, t: 'Sealed, waterproof shell', side: 'r', l: 12.5 } ],
  skills: {
    steps: ['Break a route into parts and give each part a direction, a speed and a time.', 'Students label a sketch: 90 degrees, speed 60, 2 seconds.'],
    code: ['Change the values in a block and explain what each one controls.', '\"If I only change the time, it keeps the same heading.\"'],
    sense: ['Measure, record and graph BOLT\'s runs, and use the graph to make predictions.', 'The class graphs distance against time and reads off the next value.'],
    fix: ['Run the same code three times and change one value at a time.', 'They record all three results, including the unusual one.'],
    people: ['Share roles in a test team and argue from the evidence.', '\"We chose 2.4 seconds because our three rolls averaged 118 cm.\"']
  },
  lessons: [
    ['Walk the angle', 'No robot yet. Mark 0, 90, 180 and 270 degrees on the floor. Walk at a steady pace for a counted number of seconds and measure the distance.', 'Link direction, speed and time to distance.', 1],
    ['Aim and roll', 'Aim BOLT so it knows which way is forward. Roll it with a heading and speed for two seconds, then mark where it stops.', 'Run a roll block and explain its three values.'],
    ['Change one thing', 'Keep speed and heading the same and roll for 1, 2, 3 and 4 seconds. Measure each distance and graph the results.', 'Run a fair test and record the results.'],
    ['Same code, three times', 'Run exactly the same code three times. Do the results match? Discuss why, and calculate the average.', 'Explain why one result is not enough.'],
    ['Predict and hit', 'Call out a new distance. Groups use their graph to choose a time, then get two attempts.', 'Use data to make and test a prediction.'],
    ['Rescue route', 'Plan a route with three legs to reach someone in trouble. Justify each value in the code.', 'Build a program from measured values.']
  ],
  look: ['Changes values and notices how the roll changes. Measures with support.', 'Changes one value at a time, records three trials and uses a graph to choose the next value.', 'Uses a graph to choose a time for a new distance, then explains why the actual result differed slightly.'],
  mix: [['The student assumes doubling the time must exactly double the distance.', 'Test it, then look at the graph. Let the data answer.'], ['The student changes speed, time and heading all at once.', 'Cover two of the three values with a sticky note so only one can change.']],
  words: ['value', 'heading', 'speed', 'seconds', 'trial', 'average'],
  groups: 'Groups of three: coder, measurer, recorder.',
  before: ['A flat BOLT takes about six hours to charge, so start the night before.', 'Solid blue lights on the case mean BOLT is charged. A full charge gives at least two hours of rolling.', 'Aim BOLT again before every run so its blue tail light faces you.', 'BOLT connects by Bluetooth. Use the Sphero Edu app on an iPad, or open Sphero Edu in Chrome or Edge on a laptop. Safari and Firefox will not connect.', 'Hold the device near BOLT. In the app, choose Connect Robot, then BOLT, then the name shown on BOLT\'s lights (starting with SB). If BOLT is not listed, place it in its charging cradle until the light sequence finishes, then try again.'],
  care: 'Roll BOLT on carpet or a mat, using books as walls. It is waterproof, but it must be dry before going back in the case.',
  alt: 'Students use tablets to drive BOLT robots across a large floor map', photoCredit: 'Sphero',
  links: [['Connect BOLT, step by step', 'https://help.sphero.com/sphero-support/connecting-bolt'], ['Sphero Edu', 'https://edu.sphero.com/']],
  ac: ['AC9TDI4P01', 'AC9TDI4P04', 'AC9TDI4K03'], vc: ['VC2TDI4C01', 'VC2TDI4C04', 'VC2TDI4D01', 'VC2TDI4D02'],
  acNote: 'Students draw their graphs by hand in these lessons. To use software as well, have them graph the same results in a spreadsheet and use it to predict (VC2TDI4D02). Loops and conditions are taught in Year 3 (AC9TDI4P04, VC2TDI4C04). User stories need a separate lesson (AC9TDI4P01).'
},
{
  id: 5, short: '5', label: 'Year 5', robot: 'LEGO Computer Science & AI', plus: 'CoDrone EDU', bg: '#86C791', ink: '#3A1844', deep: '#6E9D60', light: true,
  head: 'Teach it with examples.',
  idea: 'Some machines follow rules we write. Others find patterns in examples we choose.',
  intro: 'Students build and code a LEGO model, then train a small AI model by showing it examples. When it makes mistakes, they work out which examples were missing.',
  fresh: 'Variables and training data', end: 'Design a helper, and explain which parts should follow rules and which should learn.',
  pins: [ { x: 37, y: 34, t: 'Double motor', side: 't', l: 13 }, { x: 24, y: 72, t: 'Colour sensor', side: 'b', l: 6, o: 3 }, { x: 80, y: 55, t: 'Connection card', side: 'b', l: 14, o: -14 } ],
  skills: {
    steps: ['Decide which parts of a task need a rule and which need examples.', 'Students sort a helper robot\'s tasks into two lists and defend the tricky ones.'],
    code: ['Use events, loops, conditions and a variable that keeps count.', 'The score goes up by one each time the colour sensor sees red.'],
    sense: ['Collect varied examples to train a model, then test it with new ones.', 'They hold some examples back so the test is fair.'],
    fix: ['Find a pattern in the mistakes and add the examples that were missing.', '\"It only knew poses with our arms up.\"'],
    people: ['Ask who was missing from the examples, and what a person should check.', 'It only learned from adults, so it might not recognise a child.']
  },
  lessons: [
    ['Guess my rule', 'No robot yet. One group sorts picture cards by a secret rule while another works out the rule from the examples alone. Repeat with unfair examples.', 'Explain that a pattern depends on the examples you see.', 1, 'Teach it just before LEGO\'s AI & Data unit.'],
    ['Break your own model', 'Try to fool it: new people, unusual angles, different lighting. Record results as right or wrong in a table, add what was missing and test again.', 'Use results to improve the training data.', 0, 'Teach it straight after Copy That.'],
    ['Rule or example?', 'Design a helper for someone at school. Decide what should be a rule, what should be learned and where a person must check.', 'Justify when AI is, and is not, the right tool.', 0, 'Teach it last, before a unit project.']
  ],
  look: ['Builds and runs a model with support. Says AI \"just knows\".', 'Trains a model with varied examples, tests it with new ones and explains a mistake using the data.', 'Spots who or what is missing from the examples, and argues when a plain rule would be better.'],
  mix: [['The student thinks the AI understands what it sees.', 'Show it something unrelated. It still gives an answer. \"What is it really matching?\"'], ['The student adds more of the same examples.', 'Ask: \"What kind of example have we never shown it?\"']],
  words: ['variable', 'event', 'train', 'example', 'pattern', 'fair'],
  groups: 'Groups of four with one kit: builder, coder, tester, data keeper.',
  before: ['Create a free LEGO account. All but one of these lessons ask you to log in. Students do not need an account.', 'Each group needs one device: an iPad with the Coding Canvas app, or a laptop with Chrome or Edge. It needs Bluetooth, and a camera for the AI lessons. Test the setup before the first lesson.', 'Each lesson has a PIN on its slides. Students type it in to open that lesson.', 'Charge the motor and the colour sensor. A full charge takes up to 40 minutes and lasts at least two lessons in a row. A red flash means the part needs charging.', 'Set out the first bag of parts in trays. There are 321 pieces in a kit.'],
  care: 'LEGO says the AI runs on the device, deletes the camera images straight away and collects no personal data. Still, tell students and families what the camera is for.',
  alt: 'Students gather around a laptop and a LEGO model they have built', photoCredit: 'LEGO Education',
  links: [['LEGO Computer Science & AI lessons', 'https://teach.legoeducation.com/en-au/computer-science/lessons'], ['LEGO Education', 'https://education.lego.com/en-au/']],
  ac: ['AC9TDI6P02', 'AC9TDI6P05', 'AC9TDI6P06'], vc: ['VC2TDI6C02', 'VC2TDI6C04', 'VC2TDI6C05', 'VC2TDI6D02'],
  acNote: 'Our extra lessons do not use spreadsheets. Students could enter and sort the ten test results from "Break your own model" in a spreadsheet (VC2TDI6D02).'
},
{
  id: 6, short: '6', label: 'Year 6', robot: 'LEGO SPIKE Prime', plus: 'CoDrone EDU', bg: '#4F2759', ink: '#FFFFFF', deep: '#341640', light: false,
  head: 'Build it. Test it. Prove it.',
  idea: 'A good machine is one you can prove works, for the person who needs it.',
  intro: 'Students engineer something for a real person. They write down what it must do, build it, code it and run it enough times to show that it works. This is the year everything comes together.',
  fresh: 'Systems and evidence', end: 'Present a working machine to the person it was made for, with the test results.',
  pins: [ { x: 36, y: 10, t: 'Hub: the brain of the machine', side: 't' }, { x: 80, y: 68, t: 'Motors and wheels', side: 'b', l: 21, o: -14 }, { x: 13, y: 72, t: 'Sensor end', side: 'b', l: 10 } ],
  skills: {
    steps: ['Turn a person\'s need into a short list of requirements for the machine.', '\"It must stop between 5 and 10 cm from the wall, four times out of five.\"'],
    code: ['Combine loops, conditions, variables and your own blocks in one program.', 'Speed and stopping distance each live in a variable, so one change updates them everywhere.'],
    sense: ['Choose a sensor limit using real readings, not a guess.', 'They read the sensor at five distances before writing the if condition.'],
    fix: ['Work out whether the build, the sensor or the code is at fault.', 'They roll the robot by hand first. If it drifts then, the code is not the problem.'],
    people: ['Tell the class what your machine does well and what it still gets wrong.', 'The final presentation includes one honest limitation and what they would change next.']
  },
  lessons: [
    ['Write the brief', 'No robot yet. Interview someone with a real need. Write three requirements for the machine, each with a number.', 'Turn a need into something you can test.', 1],
    ['A base you can trust', 'Build a driving base on wheels and run it one metre, five times. Record how far it drifts sideways. Fix the build before touching the code.', 'Tell a building problem from a coding problem.'],
    ['Sense, then decide', 'Read the sensor live at five distances. Use the readings to choose a limit, then make the robot stop before the wall.', 'Set a sensor limit from real data.'],
    ['Give it a name', 'Store speed and distance in variables, which are named places that hold a number. Make your own block for a task you repeat.', 'Write code that is easy to change.'],
    ['Prove it', 'Run it ten times and graph the results. Change one thing and run it ten more.', 'Compare two versions with evidence.'],
    ['Show the evidence', 'Present to the person you designed for: what it does, how often it works, where it fails and what comes next.', 'Evaluate a solution honestly.']
  ],
  look: ['Builds from instructions and changes values by trial and error.', 'Sets a goal that can be tested, uses sensor readings to choose values and improves the machine using results.', 'Weighs up two designs with data and explains the trade-offs to someone who is not a coder.'],
  mix: [['The student rewrites the code when a wheel is loose.', 'Push it by hand first. \"Would any code fix that?\"'], ['The student says it works after one good run.', 'Ask: "Would you trust it to work again next time?" Run ten trials.']],
  words: ['brief', 'system', 'variable', 'limit', 'evidence', 'trade-off'],
  groups: 'Groups of three: engineer, coder, tester.',
  before: ['Charge every hub the day before. It takes two to five hours, depending on the charger. A flashing orange button means the battery is under 20 per cent.', 'The SPIKE app runs on iPads, laptops and Chromebooks, and there is a web version. Update the app and hubs a week ahead, using a laptop with a USB cable for the hubs, as iPads cannot update them.', 'To connect, turn on Bluetooth on the device, open a project in the app and tap the hub icon. Hold the hub\'s centre button to turn it on, press its Bluetooth button, then pick it from the list and approve the pairing if asked. It plays a sound when it connects. To turn it off, hold the button for 10 seconds, until the light goes out.', 'Number the kits and check that all motors and sensors are present.', 'Give each group the same device every lesson, because SPIKE does not save projects online. In the iPad app, projects are under My programs, and the web version downloads them as files.', 'Leave half-built models on a labelled shelf. Rebuilding uses up lesson time.', 'Charge the hubs before you store them over a long break, and at least every six months. LEGO says not to put a drained battery into storage.'],
  care: 'LEGO stopped selling SPIKE Prime directly on 30 June 2026. The app is supported until 30 June 2031 and the lessons stay online until then, so you can keep using the sets you own for several years. LEGO is keeping spare parts until 30 June 2028, but it says those are for warranty repairs, so do not count on buying them.',
  alt: 'Two students laugh as they test a robotic arm built from LEGO SPIKE Prime', photoCredit: 'LEGO Education',
  links: [['Connect the SPIKE hub, step by step', 'https://education.lego.com/en-us/product-resources/spike-prime/troubleshooting/bluetooth-connectivity/'], ['Build LEGO\'s driving base', 'https://education.lego.com/en-au/lessons/prime-competition-ready/training-camp-1-driving-around/'], ['LEGO\'s SPIKE update', 'https://education.lego.com/en-au/spike-update-2026/'], ['SPIKE lessons', 'https://education.lego.com/en-au/lessons/']],
  ac: ['AC9TDI6P01', 'AC9TDI6P02', 'AC9TDI6P05', 'AC9TDI6P06'], vc: ['VC2TDI6C01', 'VC2TDI6C02', 'VC2TDI6C04', 'VC2TDI6C05', 'VC2TDI6S01'],
  acNote: 'Students use the SPIKE hub but do not look inside it. Plan a separate lesson on the main parts inside a digital system and what each one does (VC2TDI6S01). The brief in lesson 1 is a good place to write a user story (AC9TDI6P01).'
}
];

// LEGO's own lessons for the Year 3 to 6 Computer Science & AI kit, checked on the Teacher Portal on 23 December 2026. Goals are in our words.
// [name, page, goal, 1 if no computer is needed, 1 if it is on the short path]. The fifth in each unit is a design challenge of two 45-minute sessions.
const LEGO = [
  ['Basics', 'Break a task into steps and see how the parts work together.', [
    ['Castle Quest', 'castle-quest', 'Break a problem into steps and put them in order.', 1, 1],
    ['Get the Gold', 'get-the-gold', 'Order the steps to finish a task.', 0, 1],
    ['Choreograph with Colour', 'choreograph-with-color', 'Describe how the parts work together.', 1],
    ['Dance Designer', 'dance-designer', 'Connect the model and code to make a sequence.', 0],
    ['Island Explorers', 'island-explorers', 'Design a machine that takes an input and produces a response.', 1]
  ]],
  ['Events', 'Trigger an action when something happens.', [
    ['Bee-haviour', 'beehavior', 'Act out how an event works.', 1],
    ['Buzz and Bloom', 'buzz-and-bloom', 'Use events to start different actions.', 0, 1],
    ['Spin a Song', 'spin-a-song', 'Fix and code events for keys and colours.', 0],
    ['Rhythm Rescue', 'rhythm-rescue', 'Find and fix problems in code.', 0],
    ['Putt and Play', 'putt-and-play', 'Code with events and explain your choices.', 0]
  ]],
  ['Loops', 'Repeat code without writing it again.', [
    ['Gold Patrol', 'gold-patrol', 'Use a forever loop.', 0, 1],
    ['Dragon Defence', 'dragon-defense', 'Use a repeat loop.', 0],
    ['Winning Waterslide', 'winning-waterslide', 'Fix and improve code that uses loops.', 0],
    ['Slide Signal', 'slide-signal', 'Explain how parts of the code send messages to each other.', 0],
    ['Sensory Symphony', 'sensory-symphony', 'Make a repeating rhythm that more people can enjoy.', 0]
  ]],
  ['Conditionals', 'Let the code choose what to do.', [
    ['Secret Solver', 'secret-solver', 'Use a condition and link it to keeping things secure.', 0, 1],
    ['Password Problem', 'password-problem', 'Use if and then to make safer passwords.', 0],
    ['Sailing to Safety', 'sailing-to-safety', 'Use if and then with the keyboard.', 0],
    ['All Hands on Deck', 'all-hands-on-deck', 'Add an else to the code.', 0],
    ['Ride Rush', 'ride-rush', 'Break a larger problem into smaller parts.', 0]
  ]],
  ['Variables', 'Store a number and change it as the code runs.', [
    ['Space Scanner', 'space-scanner', 'Store a number and change it.', 0, 1],
    ['Counting Creatures', 'counting-creatures', 'Use more than one variable and show the data.', 0],
    ['Feed and Play', 'feed-and-play', 'Change and fix code that uses variables.', 0],
    ['Happy Pet', 'happy-pet', 'Make a variable from scratch.', 0],
    ['Dinner Decider', 'dinner-decider', 'Collect data and use feedback to improve.', 0]
  ]],
  ['AI & Data', 'Train a small AI model with examples.', [
    ['Monster Maze', 'monster-maze', 'Use a model that is already trained to start events.', 0],
    ['Monster Snack Time', 'monster-snack-time', 'Build code around a model that is already trained.', 0],
    ['Strike a Pose', 'strike-a-pose', 'Train a model with your own poses.', 0, 1],
    ['Copy That', 'copy-that', 'Train a model, then improve it.', 0, 1],
    ['Story Studio', 'story-studio', 'Tell a story with AI, using examples the group collected.', 0]
  ]]
];

// CoDrone EDU sits inside the Year 5 and Year 6 pages (droneSection in app.js).
const DRONE = {
  robot: 'CoDrone EDU', bg: '#CBDAFF', ink: '#4F2759', deep: '#7CA3FF', tint: '#E8EEFF',
  pins: [ { x: 18, y: 20, t: 'Guards around the propellers', side: 't', o: -11 }, { x: 45, y: 35, t: 'Light you can code', side: 't', l: 26 }, { x: 76.5, y: 67, t: 'Four motors keep it level', side: 'b', l: 13, o: 0 } ],
  5: {
    head: 'Take it off the ground.',
    why: 'Year 5 students already code direction, distance and turns. A drone adds height, and you cannot just pick it up and reset it when something goes wrong, so safe habits start here. Fit it in once the LEGO units are under way.',
    skills: [['Plan the steps', 'Plan a flight in three directions, with a safe way to end it.'], ['Code the robot', 'Code take-off, hover, move and land, then combine them into a path.'], ['Work with people', 'Run a flight crew of four: pilot, coder, spotter and safety officer.']],
    lessons: [
      ['Ground school', 'No drone yet. Learn the crew roles, mark the flying area and practise the emergency stop until it is automatic.', 'Carry out each crew role safely.', 1],
      ['Up, wait, down', 'Code a take-off, a three-second hover and a landing. Watch how still it holds.', 'Run a short flight that ends under control.'],
      ['Fly a shape', 'Fly a square, then change the height halfway round. Compare it with the square they coded in Year 3.', 'Combine direction, distance and height.']
    ]
  },
  6: {
    head: 'Fly a mission, then prove it.',
    why: 'In Year 6, the drone is another machine that must meet a brief. Students plan a mission, use the height reading and show how often it lands where it should. Crews who flew in Year 5 can lead. If your campus is flying for the first time, start with the Year 5 Ground school lesson.',
    skills: [['Sense and measure', 'Use height and distance readings to check the flight matches the plan.'], ['Test and fix', 'Land, stop and discuss what happened before changing anything, then adjust one value.'], ['Work with people', 'Swap safety plans with another crew and improve them.']],
    lessons: [
      ['Mission brief', 'Put a large map on the floor. Each crew writes where the drone must go, how high and how close to the pad it must land.', 'Write a flight plan with specific numbers.', 1],
      ['Read the height', 'Hover at a set height and compare the drone\'s height reading with a marker on the wall. How close is it?', 'Use sensor data to check a flight.'],
      ['Land it five times', 'Fly the mission five times and measure how far each landing is from the centre of the pad. Change one value and fly five more.', 'Prove a flight works with evidence.']
    ]
  },
  look: ['Performs each crew role. Runs a take-off and landing with support.', 'Codes a flight with height and direction, and lands on or near the pad.', 'Adjusts for drift using results, and improves another crew\'s safety plan.'],
  first: ['Every crew has completed Ground school, the first Year 5 drone lesson. In Year 6, teach it first if students have not flown before.', 'Every pilot can show you how to land and perform an emergency stop.'],
  before: ['Get permission from your campus first, and check the current CASA rules. The maker lists this drone for ages 12 and up.', 'Fly indoors in a space the drone cannot leave, with doors and windows shut. Avoid concrete, dark carpet and shiny floors.', 'Update the drone and its controller well before the first flight. The maker says both should be kept up to date.', 'Charge every battery the day before, and stay with them while they charge. Each one lasts 7 to 8 minutes and takes an hour to charge. Never charge or use one that is damaged or swollen.', 'Crews of four: pilot, coder, spotter and safety officer. Keep only a few drones in the air at once.', 'Code on a laptop or Chromebook with Chrome and a USB-A port, not an iPad. Open codrone.robolink.com/edu/blockly, click CoDrone EDU and plug in the controller with the cable from the kit. It should switch to LINK. If not, press its power button once. Stay on the Blockly tab while code is running, because leaving it tells the drone to land.', 'Tie back long hair and stand behind a marked line. An adult supervises every flight. Nobody walks in until every drone has landed and its motors have stopped.'],
  words: ['hover', 'height', 'drift', 'spotter', 'emergency stop'],
  links: [['Code the drone with Blockly', 'https://docs.robolink.com/docs/CoDroneEDU/Blockly/Getting-Started'], ['Update the drone', 'https://codrone.robolink.com/edu/updater'], ['CoDrone EDU', 'https://www.robolink.com/products/codrone-edu'], ['CoDrone EDU manual', 'https://docs.robolink.com/docs/CoDroneEDU/Resources/Digital-User-Manual/'], ['CASA rules for drones in schools', 'https://www.casa.gov.au/drones/drone-rules/drones-education']]
};

// Units where a robot helps with the unit's own questions. fit: good, or part when it only covers some of the unit (limit says what it leaves out).
// c: campus 0 Elsternwick, 1 Glen Waverley, 2 St Kilda Road. u: id in units.json. No terms on purpose: the 2027 timetable may differ.
const FITS = [
  { c: 0, y: 0, u: 2, fit: 'good', title: 'Test the trip',
    why: 'Children can predict, test, count and test again. That is the method scientists use, and the squares on the mat show what happened.',
    idea: 'Which goes further, two forward presses or four? Predict first. Run both from the same starting point and count the squares. Then run them again. Did the same thing happen?' },
  { c: 0, y: 1, u: 7, fit: 'good', title: 'Pattern roads',
    why: 'A repeating colour pattern becomes a path on the floor. Children can read the pattern, predict the shape and see whether they were right.',
    idea: 'Make a road from a repeating colour pattern. Read it, predict the shape it will draw on the floor, then roll the robot.' },
  { c: 0, y: 2, u: 13, fit: 'part', title: 'Does it need a push?',
    why: 'Children can run the same robot on a flat surface and a slope, time both and talk about the forces at work.', limit: 'It tests one powered robot. The laws of motion need other examples too.',
    idea: 'Use speed codes on a flat line and on a gentle slope. Time both and talk about what slows Ari down.' },
  { c: 0, y: 3, u: 19, fit: 'part', title: 'Test the stopping gap',
    why: 'Students can test a claim about Ari as scientists do, by taking the same measurement more than once.', limit: 'It leaves out how scientific discoveries change what people do.',
    idea: 'Code Ari to stop before a box. Predict the gap, run Ari from the same line three times and measure the gap each time. What can you say for sure, and what would you test next?' },
  { c: 0, y: 4, u: 25, fit: 'good', title: 'One change at a time',
    why: 'BOLT gives students real measurements to graph and debate, matching what the unit asks them to do with evidence.',
    idea: 'Use BOLT for a full fair test. Change only one variable: the surface, the time or the speed. Present the graph, not an opinion.' },
  { c: 0, y: 4, u: 24, fit: 'good', title: 'The connected city',
    why: 'Sharing one floor shows how a change in one part of a system holds up the rest. Students can time the trips, make a change and time them again.',
    idea: 'Each group codes one route in a transport network, and the routes share a crossing. Time every trip, then make one BOLT leave late. Which other trips have to change so that nobody crashes?' },
  { c: 0, y: 5, u: 31, fit: 'good', title: 'Design for the wild',
    why: 'Students build, test and adjust a design, using the test to see whether it works.',
    idea: 'Build a LEGO device that responds to a natural hazard, such as a gate that closes when the sensor detects a warning colour.' },
  { c: 0, y: 6, u: 37, fit: 'good', title: 'Follow the energy',
    why: 'Students can see stored energy turn into movement, then measure how a heavier load affects it.',
    idea: 'Build a SPIKE machine that turns stored energy into movement. Run the motor for the same time in every test. Change only the load or only the speed, and measure how far it travels.' },
  { c: 0, y: 6, u: 36, fit: 'part', title: 'A working prototype for Exhibition',
    why: 'It fits when a student\'s issue needs something built and tested for a real person. Many issues will not need this.',
    idea: 'Offer SPIKE as one way to act on an Exhibition issue. A student with a real user and a test plan has a strong case. A student who only wants to use a robot should start from what a person needs instead.' },
  { c: 1, y: 0, u: 43, fit: 'good', title: 'Bumpy, smooth, slippery',
    why: 'The code stays the same and only the surface changes, so children can see how each material affects the robot\'s movement.',
    idea: 'Run the same Tale-Bot code over carpet, card, foil and a towel. Count the squares it actually moves. Which material changes the trip?' },
  { c: 1, y: 1, u: 48, fit: 'part', title: 'The bin truck run',
    why: 'Changing one street affects every stop after it, so children can see that the parts of a system depend on each other.', limit: 'It leaves out the people who make a community work.',
    idea: 'Lay a tile road that visits every house once. Change one street and see what happens to the whole system.' },
  { c: 1, y: 1, u: 49, fit: 'good', title: 'Ramp it up',
    why: 'Children can change the height of a ramp, predict what will happen and check their prediction with a moving object.',
    idea: 'Roll Indi up and down ramps of different heights. Does the yellow tile still slow it enough?' },
  { c: 1, y: 3, u: 60, fit: 'part', title: 'Ari has something to say',
    why: 'Students use code to express an idea, then find out whether other people understand it.', limit: 'It leaves out how texts and images work together.',
    idea: 'Code Ari to send a message using only movement, light and sound. Another pair says what they think it means. Change one thing and try again. Keep the code short.' },
  { c: 1, y: 3, u: 61, fit: 'good', title: 'The helper we need',
    why: 'Students start with a real need, build something to address it and find out whether it helps.',
    idea: 'Find a small annoyance at school. Code Ari as a helper that repeats a job and stops when someone is in the way.' },
  { c: 1, y: 4, u: 70, fit: 'part', title: 'Plot the voyage',
    why: 'Small errors in heading and time add up to a missed landing, showing why navigation was so hard for explorers.', limit: 'It leaves out why people explored and what happened because of it.',
    idea: 'BOLT is the ship. Give it headings and times to cross a large map, then work out how far off course it drifted and why that mattered to real explorers.' },
  { c: 1, y: 4, u: 68, fit: 'part', title: 'Which surface wins?',
    why: 'Students measure how each material performs in use to see what it is suited for before weighing its environmental cost.', limit: 'The robot cannot show harm to the natural world. That needs other evidence.',
    idea: 'Test paths made of different materials. Compare how well BOLT rolls on each, then weigh that up against what each material costs the planet.' },
  { c: 1, y: 5, u: 72, fit: 'good', title: 'Made for you',
    why: 'Students design for a real person and test a working model with them.',
    idea: 'Interview a younger student and build a LEGO helper for them. Decide which parts follow rules and which parts learn from examples. Let the student try it, then make one change they ask for.' },
  { c: 1, y: 5, u: 74, fit: 'part', title: 'Can it see in the dark?',
    why: 'The unit looks at how light is used in science and technology. Students can test how much a sensor and a camera depend on it.', limit: 'It leaves out living things, weathering and erosion.',
    idea: 'Code the colour sensor and a pose model from LEGO\'s AI lessons. Try both in bright light, then in dim light. Which one copes, and what does each one need light for?' },
  { c: 1, y: 6, u: 80, fit: 'good', title: 'Prove me wrong',
    why: 'The unit is about testing claims. A robot can repeat a test closely enough for another group to check it.',
    idea: 'One group publishes a claim about their SPIKE robot. A second group repeats the test and tries to disprove it. Compare the data.' },
  { c: 2, y: 2, u: 97, fit: 'part', title: 'Safe crossing',
    why: 'Children can test how speed and road rules affect traffic through a habitat.', limit: 'It cannot show how real animals respond.',
    idea: 'Draw a road through an animal habitat. Use slow codes near the crossings. Is a slow code enough, or should the road move?' },
  { c: 2, y: 3, u: 106, fit: 'part', title: 'The city that thinks',
    why: 'A blocked street shows how a city\'s layout determines who can reach a hospital or a park.', limit: 'It leaves out how cities grow over time.',
    idea: 'Each group builds a block of a floor city, with homes, a park and one hospital to share. Code Ari to drive from the homes to the hospital, then block a street. Who can still get there? What would you move, and why?' },
  { c: 2, y: 3, u: 102, fit: 'part', title: 'Say it without words',
    why: 'Children can send a message with only light, sound and movement, then find out what people understood.', limit: 'It leaves out spoken and written language.',
    idea: 'Code Ari to send a message with light, sound and movement. Test it with someone who has not seen the code. What did they understand?' },
  { c: 2, y: 4, u: 110, fit: 'good', title: 'Will it hold?',
    why: 'BOLT provides a moving load at a repeatable speed, so students can tell whether their changes made the bridge move less.',
    idea: 'Build a bridge for BOLT. Drive BOLT over it at three speeds and record what moves. Strengthen the weak point, then run the same three tests again.' },
  { c: 2, y: 5, u: 116, fit: 'good', title: 'Invent the next one',
    why: 'Students redesign an invention for a current need, then test whether it meets that need.',
    idea: 'Choose an old invention and build the LEGO version that today\'s user needs. Explain what changed: the need, the materials or the technology.' },
  { c: 2, y: 6, u: 122, fit: 'part', title: 'A machine that keeps time',
    why: 'A moving model lets students set the timing of the Earth and Moon and compare it with real data.', limit: 'It leaves out how different cultures understand the sky, and it does not explain tides or seasons.',
    idea: 'Build a SPIKE model of the Earth and Moon. Our lessons do not teach this build, so allow extra time for it. Use variables for the speed of each turn, then check the model against real data.' },
  { c: 2, y: 6, u: 123, fit: 'part', title: 'Nature\'s alarm',
    why: 'Students use real readings to decide when a warning should trigger, then ask whether it changes how people respond.', limit: 'It cannot measure the health of an ecosystem.',
    idea: 'Build a monitor that warns when something is out of balance, such as a bin that is nearly full. Set the limit using real readings. Then try it in a classroom. Do people act differently when the warning goes off?' },
  { c: 0, y: 5, drone: 1, u: 31, fit: 'part', title: 'Drone: the flood route',
    why: 'Crews design a flight path, test it and use their measurements to improve it.', limit: 'It does not show what a drone could do in a real flood.',
    idea: 'Use tape to mark a flooded area on the floor between two landing pads. Crews plan a flight across it, predict where the drone will land, measure how close they came, change one distance and try again.' },
  { c: 1, y: 6, drone: 1, u: 80, fit: 'good', title: 'Drone: test the claim',
    why: 'Crews test a claim with repeated flights, change only one thing and let the measurements decide.',
    idea: 'The claim: longer flights land further from the target. Choose two safe distances and fly each one three times. Measure every landing. Do the results support the claim?' },
  { c: 2, y: 5, drone: 1, u: 116, fit: 'part', title: 'Drone: no ladder needed',
    why: 'Crews design for a real need, checking high places without climbing, and test whether the drone can reach each height and hold it.', limit: 'It leaves out the history of inventions and the global goals.',
    idea: 'Mark three points at different heights that someone might need a ladder to check. Crews code a flight that hovers at each one. A spotter behind the line checks each hover against its mark. The crew then changes one thing.' }
];
// Units we looked at where the robot would only be decoration, and why.
const LEAVE = [
  { c: 0, y: 0, u: 0, why: 'Children can put pictures in order and retell the story on paper. The robot adds movement, but nothing about how stories are shared.' },
  { c: 0, y: 0, u: 3, why: 'The unit is about what living things do in nature. Time in the garden and close observation will teach more than a route on a mat.' },
  { c: 0, y: 1, u: 6, why: 'Children need to meet the people behind local services. A route to the hospital works just as well on paper.' },
  { c: 0, y: 2, u: 15, why: 'The stories and the places matter here. A paper map and a storyteller are all you need.' },
  { c: 0, y: 3, u: 18, why: 'Rules, rights and responsibilities are about people and judgement. Children can discuss them without any code.' },
  { c: 0, y: 3, u: 21, why: 'The unit asks why people explore and what changed because of it. Finding an object under a sheet does not help answer that.' },
  { c: 0, y: 5, u: 29, why: 'Students need to look closely at real messages and who they are aimed at. Sorting examples works on paper.' },
  { c: 1, y: 0, u: 46, why: 'Children learn who helps them by walking around the school and meeting those people.' },
  { c: 1, y: 2, u: 54, why: 'Picture cards show what happens when a step goes missing, and they are quicker to change than a robot\'s path.' },
  { c: 1, y: 2, u: 53, why: 'The unit is about how words, pictures and other forms carry meaning. A paper story map can branch just as well.' },
  { c: 1, y: 3, u: 64, why: 'The unit is about how people see and value places, including First Nations connections to Country. Driving across a map does not help with that.' },
  { c: 1, y: 6, u: 81, why: 'The questions are about what we buy and who it affects. Sorting packages with a machine does not answer them.' },
  { c: 2, y: 0, u: 85, why: 'Children learn more from talking to the people who do these jobs. Picture cards cover the order of a day.' },
  { c: 2, y: 0, u: 87, why: 'A real clean-up, or a look at a real creek, teaches this better than a robot on a mat.' },
  { c: 2, y: 1, u: 95, why: 'The unit is about feelings, friends and fairness in games. Any good game will bring those out.' },
  { c: 2, y: 1, u: 91, why: 'A picture path from farm to shop shows the same steps, with more time to talk about each one.' },
  { c: 2, y: 2, u: 100, why: 'The unit is about what people learn from their journeys. Stories and conversation explore that better than a drawn road.' },
  { c: 2, y: 4, u: 112, why: 'The big questions are why people explored and what it meant for the people already there. Steering BOLT does not help with those.' },
  { c: 2, y: 5, u: 114, why: 'Unfair examples in AI make a good comparison, but the unit is about people. Keep that comparison for a conversation, and teach the AI lessons on their own.' }
];
const CAMPUS = ['Elsternwick', 'Glen Waverley', 'St Kilda Road'];

const MOVES = [
  ['Start without the robot', 'Every year in this guide opens with a lesson that uses bodies, cards or tape. Children can make mistakes without using up robot time, and nobody is waiting for a turn.', '<p><b>Do unplugged activities help?</b> A 2023 review pooled 13 studies and found a large average gain in computational thinking, including in primary classes. Results varied widely, and these were programs of a week or more, not single lessons. A 2025 review of 37 studies found smaller gains. In primary classes, unplugged and plugged activities (on a computer or with a robot) gave similar gains.</p><p><b>Which should come first?</b> This is not settled. In a study of 121 first graders at one school in China, the classes that did both on-screen and unplugged coding gained more than those that did only one. The order made no clear difference to average gains. It was a small study, with one class for each approach and no robots.</p><p><b>Our judgement.</b> Plan activities with and without the robot. Research has not settled which should come first, so opening without it is our choice.</p>', ['Chen and others, 2023', 'https://doi.org/10.1186/s40594-023-00434-7'], ['Wang, Fan and Yu, 2025', 'https://doi.org/10.1007/s11423-025-10522-w'], ['Sun and Liu, 2023', 'https://doi.org/10.1007/s11423-023-10312-2']],
  ['Predict, then press', 'Before any run, ask: "Where will it stop?" Pointing is enough in Prep. By Year 4, students should be writing a number down.', 'Lessons that begin with a prediction (the PRIMM method) helped in a study of 493 students aged 11 to 14. It tested the whole method, not predicting alone, and we could not find a test of the method with primary children. It costs nothing to try.', ['Sentance, Waite and Kallia, 2019', 'https://doi.org/10.1080/08993408.2019.1608781']],
  ['Give everyone a job', 'One child drives, one reads the plan, one watches and records. Swap after every run, not every lesson. When the jobs rotate, no one child can take over the robot.', 'This is classroom practice, not a curriculum requirement. Clear roles can also help a group that is struggling to work together.'],
  ['Change one thing', 'When something goes wrong, children want to change everything. Ask them to follow the code one step at a time and point to the first step that goes wrong. Then they change one thing and run it again, so they have a better idea of what that change did.', 'This advice is classroom practice, and the closest study we found is small. It asked 55 children in Grades 1 and 3 at one US school to work out the missing command in short programs. When the first one was missing, children often chose a command that fitted the next step, and were less likely to check the rest. The authors suggest encouraging children who struggle to trace the code, but they did not test that.', ['Bofferding and Aqazade, 2023', 'https://doi.org/10.22318/icls2023.141794']],
  ['Teach the thinking out loud', 'A robot can keep a class busy without teaching them much. Stop twice a lesson and ask someone to explain what the code is doing.', '<p><b>Reviews disagree on whether robots build computational thinking.</b> A 2025 overview lists three reviews that found a medium average gain, though results varied widely between studies. A 2024 review of 21 studies found robots helped learning and attitudes. Only four of those studies measured computational thinking, and together they showed no clear gain.</p><p><b>Children up to about six.</b> Another 2024 review pooled 10 studies and found a large average gain. Results varied widely, and its authors warn that weaker results may never have been published.</p><p><b>Primary classes.</b> A 2023 review pooled eight studies of robots with 567 primary children. It found a medium average gain in thinking skills compared with usual lessons, and most of the studies measured computational thinking. Its authors warn that eight studies are too few for firm conclusions.</p><p><b>Two lessons with Ozobots.</b> A 2025 trial with 40 primary schools in Iraq gave Grade 4 students in some of those schools two 45-minute lessons. On their own, those lessons made no clear difference to computational thinking overall. Girls who began with lower maths scores did gain.</p><p><b>A longer program in Grade 2.</b> A trial published in 2026 involved 207 public schools in Paraguay. About half were given a program of 18 activities, planned over 11 weeks, that included a card-coded robot and training for their teachers. About a month after the program, the average gain in computational thinking was very small, and chance could not be ruled out. Students in the program scored slightly lower on finding and fixing mistakes, but that could also be chance. Schools that did most of the activities and all of the training gained more, but those schools may have differed in other ways.</p><p><b>What the teacher does.</b> A 2026 overview of 49 reviews of programming and robotics in schools concluded that the benefits are not automatic. They depend on the task, the tool and how the teacher guides the learning. Most of the reviews were of medium quality, and many did not say which teaching methods worked best. The overview could not separate primary from secondary results.</p><p><b>Our judgement.</b> Few reviews focus on primary children, so do not rely on the robot to teach the thinking, or to teach children how to find a mistake, and do not expect one or two lessons to be enough.</p>', ['Zhang and others, 2025 (the overview)', 'https://doi.org/10.3390/jintelligence13120157'], ['Ouyang and Xu, 2024', 'https://doi.org/10.1186/s40594-024-00469-4'], ['Alonso-García and others, 2024 (young children)', 'https://doi.org/10.1016/j.heliyon.2024.e33249'], ['Mukhasheva and others, 2023 (primary)', 'https://doi.org/10.12973/eu-jer.12.4.1683'], ['Shimizutani and others, 2025 (Ozobots)', 'https://doi.org/10.1371/journal.pone.0323166'], ['Näslund-Hadley and others, 2026 (Grade 2)', 'https://doi.org/10.1007/s11423-026-10675-2'], ['Forsström, Bond and Njå, 2026 (teaching)', 'https://doi.org/10.1002/rev3.70231'], ['Zhang and others, 2021 (in the overview)', 'https://doi.org/10.1177/0735633121994070']],
  ['Make it for someone', 'A maze only holds interest for so long. A delivery, a rescue or a helper for a Prep buddy gives students a reason to keep improving their work. It can also draw in children who do not see robotics as something for them.', 'This advice is classroom practice, and the closest study we found is small. Six-year-old girls who had spent 20 minutes programming a robot were keener on programming and felt better at using robots straight afterwards than girls who had not. It did not test making something for someone, or whether the interest lasted.', ['Master and others, 2017', 'https://doi.org/10.1016/j.jecp.2017.03.013']]
];

// Under the Year 2 mix-ups. Whole paper read 2027-01-02, notes in the loop's RESEARCH.md.
const STUDY2 = ['What children asked for help with',
  'Researchers in Germany gave 116 children aged 8 to 10 a 90-minute workshop with Ozobot Evo (not Ari), mostly using colour codes. Children most often needed help to understand the task. Other common problems were drawing the wrong code and working out which end of a code to start from. Children given a hint tended to enjoy the activity slightly more, and children told exactly what to do slightly less. It was one short workshop, with three or four helpers in the room. It measured enjoyment, not learning. Our advice: show the whole class what to do first, then give a hint before you give an answer.',
  ['Greifenstein and others, 2022', 'https://doi.org/10.1145/3556787.3556860']];

// Beside our Year 5 extras. Whole paper read 2026-12-29, notes in the loop's RESEARCH.md.
const STUDY5 = ['A study with this kit',
  'In 2026, 46 Grade 3 students at one school in Türkiye spent eight weeks building with this LEGO kit. They kept asking if each machine followed a rule or learned from examples. By the end they explained AI much better than 47 students in two other classes, who had their usual lessons with no AI. It was a small study. One of the two researchers, a robotics expert, taught the lessons. They also wrote the test of what students understood, so your results may differ.',
  ['Erbaş and Topçubaşı, 2026', 'https://doi.org/10.3390/jintelligence14100257']];

const SCHOOLS = [
  ['International School of Amsterdam', 'Netherlands, Grade 2', 'Built a whole city for Ozobots as part of a PYP unit on community systems. The mayor came to open it.', 'Borrow this for Year 2: one shared floor city, with each group in charge of a block.', 'https://www.isa.nl/mayor-of-amstelveen-visits-grade-2-for-grand-opening-of-2msville/'],
  ['Pakenham Springs Primary School', 'Victoria', 'Noticed students were using robots without really knowing what the code blocks meant. Their advice: teach the first coding ideas before the robots come out.', 'This is why every year in this guide starts without a robot.', 'https://dltv.vic.edu.au/case-study-pakenham-springs'],
  ['Mackellar Primary School', 'Victoria', 'Classroom teachers run the lessons, with a digital coach and a STEM specialist alongside them.', 'Ask for a coach in the first lesson with the robot. It settles everyone, teachers included.', 'https://dltv.vic.edu.au/case-study-mackellar-primary-school'],
  ['Poly Prep', 'Brooklyn, Grade 4', 'Older students teach younger ones to use robots, Tale-Bot included.', 'Year 4 students make excellent Tale-Bot helpers for Prep.', 'https://www.polyprep.org/news/life-is-a-boolean-logic-statement-inside-a-conditional/'],
  ['Quarry Bay School', 'Hong Kong, Year 3', 'Students coded their own step counters with micro:bits and displayed them in a Body Health Museum to finish their Who We Are unit.', 'Let the unit set the problem. The technology is there to answer it.', 'https://www.qbs.esf.edu.hk/en/', 'School website (December 2026 news)'],
  ['Wheatley Primary School', 'England, Years 1 to 6', 'Floor robots first, then loops in Years 3 and 4, then conditions and sensors in Years 5 and 6.', 'The order matches ours. We bring conditions in a little earlier because Ari can sense distance.', 'https://www.wheatley.oxon.sch.uk/programming/']
];

const CHECKS = [
  ['SPIKE Prime for Year 6', 'LEGO stopped selling it directly on 30 June 2026. Count your sets and list any missing parts now. LEGO says the spare parts it keeps are for warranty repairs, so do not rely on buying more. The app is supported until 30 June 2031. LEGO has not named a direct replacement, but it now directs schools to its Computer Science & AI kits.', 1],
  ['Ari and WiFi', 'Update every Ari before Term 1, because Ozobot\'s support for its older software (versions starting with 0.2) ended on 31 December 2026. iPads can only connect to Ari over WiFi, and initial setup needs a computer. Laptops with Chrome can use Bluetooth instead once each Ari has been updated. Ari can only join a 2.4 GHz network, so let ICT know that first. Ask them to test one robot on the school network before you buy or hand out the class set.', 1],
  ['CoDrone EDU', 'The maker lists this drone for ages 12 and up, and most Year 5 and 6 students are younger than that. Agree on whether your students will fly it and who approves flying at each campus. Check the current CASA rules as well. Nothing leaves the ground until that is in writing. Crews also need a laptop or Chromebook to code it, because iPads will not work.', 1],
  ['Tale-Bot Pro', 'The maker\'s guide says one step is 10 cm and one turn is a quarter turn, so check that your mats have 10 cm squares. Tale-Bot turns itself off after an hour without use, and it will not run while it is charging.'],
  ['BOLT', 'Sphero now sells BOLT+ in place of the original. Both suit this sequence, but the charging cases are different, so do not mix them.'],
  ['Time with the robots', 'Six lessons fill about half a term. LEGO\'s full Year 5 set is much longer: 36 sessions of 45 minutes. If campuses share kits, agree before the year starts on who has them and when.']
];

const AC = {
  AC9TDIFK01: 'recognise and explore digital systems (hardware and software) for a purpose',
  AC9TDIFK02: 'represent data as objects, pictures and symbols',
  AC9TDI2K02: 'represent data as pictures, symbols, numbers and words',
  AC9TDI2P01: 'investigate simple problems for known users that can be solved with digital systems',
  AC9TDI2P02: 'follow and describe algorithms involving a sequence of steps, branching (decisions) and iteration (repetition)',
  AC9TDI4K01: 'explore and describe a range of digital systems and their peripherals for a variety of purposes',
  AC9TDI4K03: 'recognise different types of data and explore how the same data can be represented differently depending on the purpose',
  AC9TDI4P01: 'define problems with given design criteria and by co-creating user stories',
  AC9TDI4P02: 'follow and describe algorithms involving sequencing, comparison operators (branching) and iteration',
  AC9TDI4P04: 'implement simple algorithms as visual programs involving control structures and input',
  AC9TDI6P01: 'define problems with given or co-developed design criteria and by creating user stories',
  AC9TDI6P02: 'design algorithms involving multiple alternatives (branching) and iteration',
  AC9TDI6P05: 'implement algorithms as visual programs involving control structures, variables and input',
  AC9TDI6P06: 'evaluate existing and student solutions against the design criteria and user stories and their broader community impact',
  VC2TDI2C01: 'investigate simple problems for known users that can be solved with digital systems',
  VC2TDI2C02: 'follow, describe and represent algorithms involving a sequence of steps, branching (decisions) and iteration (repetition) needed to solve simple problems',
  VC2TDI2D01: 'explore patterns in data and represent data as objects, pictures, symbols, numbers and words',
  VC2TDI2S01: 'identify and explore digital systems including hardware and software components for a purpose',
  VC2TDI4C01: 'define simple problems with teacher-provided requirements',
  VC2TDI4C02: 'follow, describe and represent algorithms involving sequencing, comparison operators (branching) and iteration',
  VC2TDI4C04: 'implement simple algorithms as visual programs involving control structures and input',
  VC2TDI4D01: 'recognise different types of data and explore how the same data can be represented differently depending on the purpose',
  VC2TDI4D02: 'collect, organise and present different types of data using software tools to create information and solve problems',
  VC2TDI4S01: 'explore and describe a range of digital systems and their peripherals for a variety of purposes',
  VC2TDI6C01: 'define problems with teacher-provided or co-developed functional requirements',
  VC2TDI6C02: 'design and represent algorithms involving multiple alternatives (branching) and iteration',
  VC2TDI6C04: 'implement algorithms as visual programs involving control structures, variables and input',
  VC2TDI6C05: 'evaluate existing and student-created solutions against the requirements and their broader community impact',
  VC2TDI6D02: 'acquire and manipulate different types of data from a range of sources using software tools, including spreadsheets',
  VC2TDI6S01: 'investigate the main internal components of common digital systems and their function'
};
