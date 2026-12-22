// All teacher-facing wording lives here. Australian spelling, plain words, no dashes as punctuation.
const STRANDS = [
  { k: 'steps', name: 'Plan the steps', q: 'Can they say what should happen, in order, before the robot moves?' },
  { k: 'code', name: 'Code the robot', q: 'Can they turn the plan into something the robot understands?' },
  { k: 'sense', name: 'Sense and measure', q: 'Can they use what the robot notices, or what they measure, to make a choice?' },
  { k: 'fix', name: 'Test and fix', q: 'Can they find out why it went wrong and change one thing?' },
  { k: 'people', name: 'Work with people', q: 'Can they share the work, and make something that helps someone?' }
];

const YEARS = [
{
  id: 0, short: 'P', label: 'Prep', robot: 'Tale-Bot Pro', bg: '#FFA245', ink: '#3D1B46', deep: '#F37024', light: true,
  head: 'Say it in order.',
  idea: 'A robot does exactly what it is told, in the order it is told.',
  intro: 'Children press buttons on top of Tale-Bot to send it across a mat. There is no screen. The hard part is the thinking: deciding which move comes first.',
  fresh: 'Order', end: 'Tell a short story by sending Tale-Bot through three pictures.',
  pins: [ { x: 60, y: 5, t: 'Forward', side: 'r', l: 10 }, { x: 50, y: 11, t: 'Go', side: 't', l: 15 }, { x: 17, y: 64, t: 'Its eyes show the way it is facing', side: 'b', l: 15, o: -9 } ],
  skills: {
    steps: ['Put two to five moves in order to reach a place.', 'Children lay arrow cards on the mat and walk the path with a finger before anyone touches a button.'],
    code: ['Press the matching buttons in order, then press go.', 'They clear the old code first. One child reads the cards aloud while another presses.'],
    sense: ['Count the steps in a move and say which way the robot is facing.', 'They point to Tale-Bot\'s eyes before they choose a turn.'],
    fix: ['Notice when the robot goes somewhere else, and change one move.', '\"It turned too early.\" The child swaps one card and tries again.'],
    people: ['Take turns, and tell a friend where the robot is going and why.', 'Reader, presser and watcher swap jobs after every run.']
  },
  lessons: [
    ['Be the robot', 'No robot yet. Tape squares on the floor. One child is the robot and can only follow \"forward\", \"turn left\" and \"turn right\". Leave an instruction out on purpose and see what happens.', 'Follow and give one clear instruction at a time.', 1],
    ['Meet Tale-Bot', 'Each group presses one button, then go, and draws what that button does. Clear the code before each new try.', 'Match each button to the move it makes.'],
    ['Cards first, buttons second', 'Lay arrow cards for a path of two or three moves. Trace it with a finger. Then press it in and watch.', 'Plan a path before pressing anything.'],
    ['Turn, then go', 'A turn spins Tale-Bot on the spot. It needs another forward to leave the square. Children stand up and try this with their own bodies first.', 'Tell the difference between a turn and a step.'],
    ['Fix the path', 'Show a path with one wrong card. Groups act it out, find the card and swap it.', 'Find one wrong step and fix it.'],
    ['Tell it with Tale-Bot', 'Choose three pictures from a story you know well. Send Tale-Bot to each one in order while the group retells the story out loud.', 'Put a story and a set of moves in the same order.']
  ],
  look: ['Presses buttons and watches what happens. Can say where the robot should go.', 'Lays out three or more moves, presses them in order and can point to the move that went wrong.', 'Plans a longer path with two turns, or finds a second way to the same square.'],
  mix: [['The child thinks a turn also moves the robot forward.', 'Stand up, turn on the spot, and ask: \"Have I left my square?\"'], ['The child keeps adding buttons to fix a mistake.', 'Press clear together. Start the whole path again from the cards.']],
  words: ['forward', 'back', 'turn', 'order', 'clear', 'go'],
  groups: 'Groups of three: a reader, a presser and a watcher.',
  before: ['Charge every robot the day before.', 'Check that one step matches one square on your mat.', 'Put a sticky dot beside Tale-Bot\'s left side until children know left from right.'],
  care: 'Use the floor or a low table with clear edges. Tale-Bot will happily drive off a desk.',
  alt: 'A child presses the buttons on top of a Tale-Bot robot', photoCredit: 'MatataStudio',
  links: [['MatataStudio', 'https://matatastudio.com/']],
  ac: ['AC9TDIFK01', 'AC9TDIFK02'], vc: ['VC2TDI2C02', 'VC2TDI2S01'],
  acNote: 'The Australian Curriculum does not ask for algorithms until Years 1 and 2. This is early practice, through play.'
},
{
  id: 1, short: '1', label: 'Year 1', robot: 'Sphero indi', bg: '#FFD157', ink: '#4F2759', deep: '#DFAB57', light: true,
  head: 'Colours are commands.',
  idea: 'A robot can read a signal, and each signal means one thing.',
  intro: 'indi is a little car that reads the colour underneath it. Children lay coloured tiles on the floor and the tiles are the code. Blue turns right. Pink turns left. Purple throws a party.',
  fresh: 'Signals', end: 'Design a road that delivers something, then swap it with another group to read.',
  pins: [ { x: 18, y: 72, t: 'Front lights', side: 'b', l: 17 }, { x: 49, y: 33, t: 'Top light shows the colour it read', side: 't', l: 27 }, { x: 49, y: 95, t: 'Colour sensor is underneath', side: 'b', l: 10 } ],
  skills: {
    steps: ['Plan a road of five to eight tiles with a start, two turns and an end.', 'Groups draw the road on grid paper before they collect any tiles.'],
    code: ['Use one colour for one command, and read a road of tiles aloud.', '\"Green go, blue right, green go, purple celebrate.\"'],
    sense: ['Explain that indi reads the colour under it and reacts.', 'Children cover a tile and predict what indi will do without it.'],
    fix: ['Find the tile that caused the problem, and swap only that tile.', 'They start indi again from green and stop at the first surprise.'],
    people: ['Build a road for someone else and check they can read it.', 'Another group predicts the route first, then runs it.']
  },
  lessons: [
    ['Traffic light bodies', 'No robot yet. Move around the hall and follow colour cards: green go, yellow slow, red stop, pink left, blue right. Then change what one colour means and talk about the chaos.', 'Explain why a signal must mean one thing.', 1],
    ['Meet indi', 'Start on green. Add one new colour at a time and record what indi does in a class colour key. Allow about five metres of clear floor.', 'Match at least four colours to their commands.'],
    ['Turn the corner', 'Use pink and blue to make an L shape, then a square. Crouch behind indi so its left is your left.', 'Choose the correct turn from the robot\'s point of view.'],
    ['Read before you roll', 'Cover indi with a cup. The group reads the road aloud and points to where it will finish. Then lift the cup and go.', 'Predict a route before running it.'],
    ['The mystery tile', 'One partner changes a single tile in secret. The other runs the road, spots the problem and puts it right.', 'Track down one mistake in a set of commands.'],
    ['Special delivery', 'Design a road that takes something to someone: mail to the office, food to a pet. It must start on green, end on purple and turn at least twice.', 'Plan, build and test a road with a purpose.']
  ],
  look: ['Knows green starts indi and red stops it. Lays tiles by trial and error.', 'Plans a road with two turns, predicts where it ends and fixes one wrong tile.', 'Uses the 45-degree tiles, or finds a shorter road to the same place.'],
  mix: [['The child picks left or right from where they are sitting.', 'Crouch behind indi together: \"If you were driving, which hand?\"'], ['The child changes five tiles at once.', 'Ask: \"Which tile was indi on when it surprised you?\" Change that one.']],
  words: ['signal', 'command', 'tile', 'left', 'right', 'predict'],
  groups: 'Two or three children to each indi.',
  before: ['Give each group only the colours they need today.', 'Every road starts with a green tile.', 'Keep the tiles out of direct sun. Faded colours confuse the sensor.'],
  care: 'Wipe or shake the tiles clean. Grit and shiny floors make the colours harder to read.',
  alt: 'Two children crouch on a library floor sending an indi robot along coloured tiles', photoCredit: 'Sphero',
  links: [['Sphero Edu (indi lessons and app)', 'https://edu.sphero.com/']],
  ac: ['AC9TDI2P02', 'AC9TDI2K02'], vc: ['VC2TDI2C02', 'VC2TDI2D01']
},
{
  id: 2, short: '2', label: 'Year 2', robot: 'Ozobot Ari', bg: '#FDAFBD', ink: '#4F2759', deep: '#FA7F95', light: true,
  head: 'Choose at the corner.',
  idea: 'A rule can decide what happens next, and people choose the rule.',
  intro: 'Ari follows a line drawn in marker. Small colour codes on the line tell it to speed up, slow down or turn. With no code at a corner, Ari picks a way at random. That is the moment to teach.',
  fresh: 'Choices', end: 'Draw a map that gets Ari to a place someone needs to go.',
  pins: [ { x: 48, y: 10, t: 'Touchscreen', side: 't' }, { x: 60, y: 57, t: 'Sensors that notice things nearby', side: 'r', l: 42, w: 118 }, { x: 50, y: 98, t: 'Line and colour sensors are underneath', side: 'b' } ],
  skills: {
    steps: ['Plan a route with a choice in it: at this corner, go this way.', 'Children mark each junction on paper and write a direction beside it.'],
    code: ['Use colour codes for speed and direction, in the right place and order.', 'They can say why \"green, black, red\" is not the same as \"red, black, green\".'],
    sense: ['Show that Ari follows a dark line and reads colours along it.', 'They test a thin line, a thick line and a gap, then describe what Ari can read.'],
    fix: ['Check the line, the colours and the spacing before changing the plan.', 'A wobbly code gets redrawn. The idea stays the same.'],
    people: ['Make a route for a real person and explain each choice.', '\"We went past the toilets because Grandad needs to stop there.\"']
  },
  lessons: [
    ['Human crossroads', 'No robot yet. Tape a crossroad on the floor. Walk up to it with no sign and toss a coin to decide. Add a sign and walk it again. What changed?', 'Tell the difference between chance and a rule.', 1],
    ['What can Ari read?', 'Draw lines about 5 mm thick in black marker. Try curves, corners, gaps and thin lines. Make a class poster of lines that work.', 'Draw a line that Ari can follow from start to end.'],
    ['Fast and slow', 'Add codes for slow, cruise and fast. Time each one over the same distance.', 'Place a speed code and describe what it changed.'],
    ['Choose at the corner', 'Run Ari through a junction ten times with no code and tally where it goes. Add a direction code and tally ten more.', 'Use a code to replace a random choice.'],
    ['Check my map', 'Swap maps. Predict the route, run it, then help each other fix codes that are messy, crowded or in the wrong order.', 'Find out whether the line, the code or the plan is the problem.'],
    ['A map for someone', 'Choose a person who needs to get somewhere. Draw a route with at least two junctions and be ready to explain every code.', 'Design a route with choices that suit a person.']
  ],
  look: ['Draws a line Ari can follow. Copies a code from the chart.', 'Uses direction codes at two junctions and explains what would happen without them.', 'Combines speed and direction codes, and can give a reason for each one.'],
  mix: [['The child thinks Ari \"knew\" where to go when it guessed correctly.', 'Run it five more times. \"Is that knowing, or luck?\"'], ['The child thinks Ari is broken when a code does not work.', 'Check in this order: line thickness, code colours, space around the code.']],
  words: ['rule', 'choice', 'junction', 'code', 'random', 'route'],
  groups: 'Two children to each Ari. One draws, one drives, then swap.',
  before: ['Use Ozobot markers on white matte paper.', 'Draw codes as small 5 mm squares that touch each other.', 'Keep codes about 5 cm apart, and 2.5 cm away from any corner or junction.'],
  care: 'Ari charges in about an hour and runs for about four. Dock the class set at recess.',
  alt: 'A hand steadies an Ozobot Ari on a thick black line', photoCredit: 'Ozobot',
  links: [['Ozobot Ari', 'https://ozobot.com/ari/'], ['Ozobot lessons', 'https://classroom.ozobot.com/']],
  ac: ['AC9TDI2P02', 'AC9TDI2P01', 'AC9TDI2K02'], vc: ['VC2TDI2C02', 'VC2TDI2C01', 'VC2TDI2D01']
},
{
  id: 3, short: '3', label: 'Year 3', robot: 'Ozobot Ari', bg: '#D33252', ink: '#FFFFFF', deep: '#983859', light: false,
  head: 'Repeat it. Then let it decide.',
  idea: 'Code can repeat itself, and it can react without being told each time.',
  intro: 'Same robot, new language. Children leave the markers behind and drive Ari with blocks on a screen. Repeat saves them writing the same thing again and again. If lets Ari respond to what is in front of it.',
  fresh: 'Loops and conditions', end: 'Code a helper robot that patrols, and stops when something is in the way.',
  pins: [ { x: 25, y: 20, t: 'Touchscreen', side: 'l', l: 30 }, { x: 62, y: 80, t: 'Notices things nearby', side: 'b', l: 17 }, { x: 94, y: 42, t: 'Power button', side: 'r', l: 9, w: 70 } ],
  skills: {
    steps: ['Spot a pattern that repeats, and describe a choice as if, then, otherwise.', 'Children circle the repeated part of a clapping pattern before they see a repeat block.'],
    code: ['Build block code with a repeat and an if.', 'A square takes eight blocks the long way and three with a repeat.'],
    sense: ['Use the distance sensor to make Ari respond to something in front of it.', 'They hold a hand in front of Ari and say which part of the code is running.'],
    fix: ['Predict, run, then follow the code block by block to find the problem.', 'A finger moves down the blocks while a partner watches the robot.'],
    people: ['Code in pairs, and check the robot is safe around other people\'s things.', 'One child has the mouse and the other has the plan. They swap every few minutes.']
  },
  lessons: [
    ['Shrink the song', 'No robot yet. Write out a clapping pattern or chorus in full. Find the part that repeats and rewrite it with \"repeat 4 times\". How much shorter is it?', 'Describe a repeated pattern as a loop.', 1],
    ['Same robot, new language', 'Connect Ari and code one move they made last year with markers. Compare the two ways of saying it.', 'Run block code and match each block to a move.'],
    ['Repeat to draw', 'Drive a square the long way. Then do it with one repeat block. Try a triangle and a hexagon.', 'Use a loop in place of copied blocks.'],
    ['If something is there', 'Add a distance check. If something is close, stop and flash. Otherwise, keep driving.', 'Write one if with two outcomes.'],
    ['Keep checking', 'Put the if inside the repeat so Ari checks again and again. Then take it out and see why one check is not enough.', 'Explain why the check belongs inside the loop.'],
    ['Helper robot', 'Choose a place, such as the library or a corridor. Code a patrol that copes when a surprise object appears.', 'Combine a loop and a condition for a real purpose.']
  ],
  look: ['Builds a list of blocks in order. Copies a repeat with help.', 'Uses a repeat to make code shorter, and an if that gives two different results.', 'Puts an if inside a loop, and explains what happens each time around.'],
  mix: [['The child thinks the robot keeps checking after a single if.', 'Read the code aloud together. \"Where does it say check again?\"'], ['The child puts the whole program in the repeat.', 'Ask: \"Which part should only happen once?\" Pull that part out.']],
  words: ['loop', 'repeat', 'condition', 'if', 'otherwise', 'sensor'],
  groups: 'Pairs: one drives the screen, one reads the plan.',
  before: ['iPads connect to Ari over WiFi only.', 'Setting up Ari\'s WiFi the first time needs a computer. Do it before the first lesson.', 'Number each robot and match it to a device.'],
  care: 'Ari sees up to about a metre ahead, but only in front. Start tests with a big, light-coloured box.',
  alt: 'An Ozobot Ari with a glowing star map on its screen, following a black line', photoCredit: 'Ozobot',
  links: [['Ozobot Editor', 'https://editor.ozobot.com/'], ['Ozobot lessons', 'https://classroom.ozobot.com/']],
  ac: ['AC9TDI4P02', 'AC9TDI4P04', 'AC9TDI4K01'], vc: ['VC2TDI4C02', 'VC2TDI4C04', 'VC2TDI4S01']
},
{
  id: 4, short: '4', label: 'Year 4', robot: 'Sphero BOLT', bg: '#2F60C7', ink: '#FFFFFF', deep: '#4242A1', light: false,
  head: 'Measure it, then change it.',
  idea: 'Small changes in direction, speed and time can be measured, recorded and improved.',
  intro: 'BOLT is a ball that goes exactly as far as its numbers say, or nearly. The gap between the code and the carpet is where the maths and the science live.',
  fresh: 'Values and fair tests', end: 'Roll a three-part rescue route, with data to back up every number in the code.',
  pins: [ { x: 45, y: 34, t: 'Lights that show words, pictures or data', side: 't', l: 39, o: -18 }, { x: 82, y: 72, t: 'Motors drive the ball from inside', side: 'b', l: 18 }, { x: 78, y: 10, t: 'Sealed, waterproof shell', side: 'r' } ],
  skills: {
    steps: ['Break a route into parts and give each part a direction, a speed and a time.', 'Children label a sketch: 90 degrees, speed 60, 2 seconds.'],
    code: ['Change the values in a block and say what each one controls.', '\"If I only change the time, it keeps the same heading.\"'],
    sense: ['Measure, record and graph what BOLT does, and use the graph to predict.', 'The class plots time against distance and reads off the next answer.'],
    fix: ['Run the same code three times and change one value at a time.', 'They record all three results, including the odd one.'],
    people: ['Share jobs in a test team and argue from the evidence.', '\"We chose 2.4 seconds because our three rolls averaged 118 cm.\"']
  },
  lessons: [
    ['Walk the angle', 'No robot yet. Mark 0, 90, 180 and 270 degrees on the floor. Walk for a counted number of seconds at a steady pace and measure how far you went.', 'Link direction, speed and time to distance.', 1],
    ['Aim and roll', 'Aim BOLT so it knows which way is forward. Roll with a heading, a speed and two seconds. Mark where it stops.', 'Run a roll block and explain its three numbers.'],
    ['Change one thing', 'Keep speed and heading the same. Roll for 1, 2, 3 and 4 seconds. Measure each one and make a graph.', 'Run a fair test and record the results.'],
    ['Same code, three times', 'Run exactly the same code three times. Are the results the same? Talk about why, and find the average.', 'Explain why one result is not enough.'],
    ['Predict and hit', 'Call out a new distance. Groups use their graph to choose a time, then get two attempts.', 'Use data to make and test a prediction.'],
    ['Rescue route', 'Plan a route with three legs to reach someone in trouble. Each number in the code needs a reason.', 'Build a program from measured values.']
  ],
  look: ['Changes numbers and sees that the roll changes. Measures with help.', 'Changes one value at a time, records three trials and uses them to choose the next value.', 'Predicts a new distance from a graph, then explains why the real result was a little different.'],
  mix: [['The child thinks doubling the speed must double the distance.', 'Test it, then look at the graph. Let the data answer.'], ['The child changes speed, time and heading in one go.', 'Cover two of the three values with a sticky note. Only one can move.']],
  words: ['value', 'heading', 'speed', 'seconds', 'trial', 'average'],
  groups: 'Groups of three: coder, measurer, recorder.',
  before: ['A flat BOLT takes about six hours to charge, so start the night before.', 'Solid blue lights on the case mean charged.', 'Aim BOLT again before every run.'],
  care: 'Roll on carpet or a mat with walls of books. BOLT is waterproof, but it must be dry before it goes back in the case.',
  alt: 'Students use tablets to drive BOLT robots across a large floor map', photoCredit: 'Sphero',
  links: [['Sphero Edu', 'https://edu.sphero.com/']],
  ac: ['AC9TDI4P01', 'AC9TDI4P04', 'AC9TDI4K03'], vc: ['VC2TDI4C01', 'VC2TDI4C04', 'VC2TDI4D01', 'VC2TDI4D02']
},
{
  id: 5, short: '5', label: 'Year 5', robot: 'LEGO Computer Science & AI', plus: 'CoDrone EDU', bg: '#86C791', ink: '#3A1844', deep: '#6E9D60', light: true,
  head: 'Teach it with examples.',
  idea: 'Some machines follow rules we write. Others find patterns in examples we choose.',
  intro: 'Students build and code a model, then train a small AI model by showing it examples. When it gets things wrong, they go looking for what they forgot to show it.',
  fresh: 'Variables and training data', end: 'Design a helper, and explain which parts should follow rules and which should learn.',
  pins: [ { x: 37, y: 34, t: 'Double motor', side: 't', l: 8 }, { x: 24, y: 72, t: 'Colour sensor', side: 'b', l: 5 }, { x: 80, y: 55, t: 'Connection card', side: 'b', l: 14, o: -14 } ],
  skills: {
    steps: ['Decide which parts of a job need a rule and which need examples.', 'Students sort a helper robot\'s jobs into two lists and defend the tricky ones.'],
    code: ['Use events, loops, conditions and a variable that keeps count.', 'The score goes up by one each time the colour sensor sees red.'],
    sense: ['Collect varied examples to train a model, then test it with new ones.', 'They keep some examples back so the test is honest.'],
    fix: ['Find a pattern in the mistakes and add the examples that were missing.', '\"It only knew poses with our arms up.\"'],
    people: ['Ask who a machine might get wrong, and what a person should check.', 'Groups test with people who were not in their training set.']
  },
  lessons: [
    ['Guess my rule', 'No robot yet. One group sorts picture cards by a secret rule. Another group works out the rule from the examples alone. Then try it with unfair examples.', 'Explain that a pattern depends on the examples you see.', 1],
    ['Build it, start it', 'Build a small model and make it move when something happens, such as a key press or a colour.', 'Use an event to start a motor.'],
    ['Keep count', 'Make a variable called score. Add one each time the sensor sees a chosen colour. Show it on screen.', 'Use a variable that changes while the code runs.'],
    ['Train it', 'Use a lesson from LEGO\'s AI and Data unit. Strike a Pose is a good first one. Collect examples for each group, train the model and try it.', 'Train a model with clear, varied examples.'],
    ['Break your own model', 'Try to fool it: new people, odd angles, different light. Record right and wrong in a table. Add what was missing and test again.', 'Use results to improve the training data.'],
    ['Rule or example?', 'Design a helper for someone at school. Decide what should be a rule, what should be learned and where a person must check.', 'Justify when AI is, and is not, the right tool.']
  ],
  look: ['Builds and runs a model with support. Says AI \"just knows\".', 'Trains a model with varied examples, tests it with new ones and explains a mistake using the data.', 'Spots who or what is missing from the examples, and argues when a plain rule would be better.'],
  mix: [['The student thinks the AI understands what it sees.', 'Show it nonsense. It still gives an answer. \"What is it really matching?\"'], ['The student adds more of the same examples.', 'Ask: \"What kind of example have we never shown it?\"']],
  words: ['variable', 'event', 'train', 'example', 'pattern', 'fair'],
  groups: 'Groups of four, one kit. Builder, coder, tester, data keeper.',
  before: ['Open the Coding Canvas on your school devices before the first lesson.', 'Students join with a PIN. They do not need an account.', 'Set out the first bag of parts in trays. There are 321 pieces in a kit.'],
  care: 'LEGO says the AI runs on the device and no images are collected. Still, tell students and families what the camera is for.',
  alt: 'Students gather around a laptop and a LEGO model they have built', photoCredit: 'LEGO Education',
  links: [['LEGO Computer Science & AI lessons', 'https://teach.legoeducation.com/en-au/computer-science'], ['LEGO Education', 'https://education.lego.com/en-au/']],
  ac: ['AC9TDI6P02', 'AC9TDI6P05', 'AC9TDI6P06'], vc: ['VC2TDI6C02', 'VC2TDI6C04', 'VC2TDI6C05', 'VC2TDI6D02']
},
{
  id: 6, short: '6', label: 'Year 6', robot: 'LEGO SPIKE Prime', plus: 'CoDrone EDU', bg: '#4F2759', ink: '#FFFFFF', deep: '#341640', light: false,
  head: 'Build it. Test it. Prove it.',
  idea: 'A good machine is one you can prove works, for the person who needs it.',
  intro: 'Students engineer something for a real person. They write what it must do, build it, code it and run it enough times to show that it works. This is the year everything comes together.',
  fresh: 'Systems and evidence', end: 'Present a working machine to the person it was made for, with the test results.',
  pins: [ { x: 36, y: 10, t: 'Hub: the brain of the machine', side: 't' }, { x: 80, y: 68, t: 'Motors and wheels', side: 'b', l: 18, o: -14 }, { x: 13, y: 72, t: 'Sensor end', side: 'b', l: 10 } ],
  skills: {
    steps: ['Turn a person\'s need into a short list of things the machine must do.', '\"It must stop between 5 and 10 cm from the wall, four times out of five.\"'],
    code: ['Combine loops, conditions, variables and your own blocks in one program.', 'Speed and stopping distance each live in a variable, so one change fixes them everywhere.'],
    sense: ['Choose a sensor limit using real readings, not a guess.', 'They read the sensor at five distances before they write the if.'],
    fix: ['Work out whether the build, the sensor or the code is at fault.', 'They roll the robot by hand first. If it drifts then, the code is not the problem.'],
    people: ['Report what works, what does not and who it might leave out.', 'The final talk includes one honest limit and the next thing they would change.']
  },
  lessons: [
    ['Write the brief', 'No robot yet. Interview someone with a real need. Write three things the machine must do, with a number in each one.', 'Turn a need into something you can test.', 1],
    ['A base you can trust', 'Build a driving base and run it one metre, five times. Record the drift. Fix the build before touching the code.', 'Tell a building problem from a coding problem.'],
    ['Sense, then decide', 'Read the sensor live at five distances. Use the readings to choose a limit, then make the robot stop before the wall.', 'Set a sensor limit from real data.'],
    ['Give it a name', 'Put speed and distance into variables. Make your own block for a job you do more than once.', 'Write code that is easy to change.'],
    ['Prove it', 'Run it ten times. Graph the results. Change one thing and run it ten more.', 'Compare two versions with evidence.'],
    ['Show the evidence', 'Present to the person you designed for: what it does, how often it works, where it fails and what comes next.', 'Evaluate a solution honestly.']
  ],
  look: ['Builds from instructions and changes values by trial and error.', 'Sets a goal that can be tested, uses sensor readings to choose values and improves the machine using results.', 'Weighs up two designs with data, and explains the trade-offs to someone who is not a coder.'],
  mix: [['The student rewrites the code when a wheel is loose.', 'Push it by hand first. \"Would any code fix that?\"'], ['The student says it works after one good run.', 'Ask: \"Would you bet your lunch on the next one?\" Run ten.']],
  words: ['brief', 'system', 'variable', 'limit', 'evidence', 'trade-off'],
  groups: 'Groups of three: engineer, coder, tester.',
  before: ['Update the hub and the app a week ahead.', 'Number the kits and check the motors and sensors are all there.', 'Leave half-built models on a labelled shelf. Rebuilding eats lessons.'],
  care: 'Good news and bad news on this kit. LEGO stopped selling SPIKE Prime directly on 30 June 2026. The app is supported until 30 June 2031 and spare parts until 30 June 2028, so the sets you own have years left in them.',
  alt: 'Two students laugh as they test a robotic arm built from LEGO SPIKE Prime', photoCredit: 'LEGO Education',
  links: [['LEGO\'s SPIKE update', 'https://education.lego.com/en-au/spike-update-2026/'], ['SPIKE lessons', 'https://education.lego.com/en-au/lessons/']],
  ac: ['AC9TDI6P01', 'AC9TDI6P02', 'AC9TDI6P05', 'AC9TDI6P06'], vc: ['VC2TDI6C01', 'VC2TDI6C02', 'VC2TDI6C04', 'VC2TDI6C05', 'VC2TDI6S01']
}
];

// CoDrone EDU sits inside the Year 5 and Year 6 pages (droneSection in app.js).
const DRONE = {
  robot: 'CoDrone EDU', bg: '#CBDAFF', ink: '#4F2759', deep: '#7CA3FF', tint: '#E8EEFF',
  pins: [ { x: 18, y: 20, t: 'Guards around the propellers', side: 't', o: -11 }, { x: 45, y: 35, t: 'Light you can code', side: 't', l: 26 }, { x: 73, y: 50, t: 'Four motors keep it level', side: 'b', l: 11, o: -16 } ],
  5: {
    head: 'Take it off the ground.',
    why: 'Year 5 students already code direction, distance and turns. A drone adds height, and you cannot just pick it up and reset it when something goes wrong, so this is where the safe habits start. Fit it in once the LEGO units are under way.',
    skills: [['Plan the steps', 'Plan a flight in three directions, with a safe way to end it.'], ['Code the robot', 'Code take off, hover, move and land, then join them into a path.'], ['Work with people', 'Run a flight crew of four: pilot, coder, spotter and safety officer.']],
    lessons: [
      ['Ground school', 'No drone yet. Learn the crew jobs, mark the flying area and practise the emergency stop until it is boring.', 'Carry out each crew job safely.', 1],
      ['Up, wait, down', 'Code take off, a three-second hover and land. Watch how still it holds.', 'Run a short flight that ends under control.'],
      ['Fly a shape', 'Fly a square, then change the height halfway round. Compare it with the square they coded in Year 3.', 'Combine direction, distance and height.']
    ]
  },
  6: {
    head: 'Fly a mission, then prove it.',
    why: 'In Year 6 the drone is one more machine that has to meet a brief. Students plan a mission, use the height reading and show how often it lands where it should. Crews who flew in Year 5 can lead. If your campus is flying for the first time, start with the Year 5 Ground school lesson.',
    skills: [['Sense and measure', 'Use height and distance readings to check the flight matches the plan.'], ['Test and fix', 'Land, stop and talk before changing anything, then change one value.'], ['Work with people', 'Swap safety plans with another crew and improve them.']],
    lessons: [
      ['Mission brief', 'Put a large map on the floor. Each crew writes where the drone must go, how high, and how close to the pad it must land.', 'Write a flight plan with numbers in it.', 1],
      ['Read the height', 'Hover at a set height and compare the drone\'s height reading with a marker on the wall. How close is it?', 'Use sensor data to check a flight.'],
      ['Land it five times', 'Fly the mission five times and measure how far each landing is from the centre of the pad. Change one value and fly five more.', 'Prove a flight works with evidence.']
    ]
  },
  look: ['Can do each crew job. Runs a take off and landing with support.', 'Codes a flight with height and direction, and lands on or near the pad.', 'Adjusts for drift using results, and improves another crew\'s safety plan.'],
  first: ['Every crew has done Ground school, the first Year 5 drone lesson. In Year 6, teach it first if they have not flown before.', 'Every pilot can show you how to land and how to do an emergency stop.'],
  before: ['Get permission from your campus first, and check the current CASA rules.', 'Fly indoors in a space the drone cannot leave, with doors and windows shut.', 'Crews of four: pilot, coder, spotter and safety officer. Only a few drones in the air at once.', 'Tie back long hair and stand behind a marked line. An adult supervises every flight.'],
  words: ['hover', 'height', 'drift', 'spotter', 'emergency stop'],
  links: [['CoDrone EDU', 'https://www.robolink.com/products/codrone-edu'], ['CASA drone rules', 'https://www.casa.gov.au/drones']]
};

// c: campus 0 Elsternwick, 1 Glen Waverley, 2 St Kilda Road. u: id in the school's unit list. t: terms. when: what the 2026 programme says.
const FITS = [
  { c: 0, y: 0, u: 0, t: [4], when: 'Term 4, and through the year', title: 'The story mat', idea: 'Children choose a story they know and place three pictures on the mat. Tale-Bot visits each one in order. Another group retells the story from the route alone.', best: 1 },
  { c: 0, y: 0, u: 3, t: [3], when: 'Term 3', title: 'The busy bee', idea: 'Tale-Bot is a bee. Plan a path that visits three flowers and gets home to the hive. Talk about what happens if one flower disappears.' },
  { c: 0, y: 1, u: 6, t: [], when: 'No term listed', title: 'Help is on the way', idea: 'Build a tile town with a hospital, a fire station and homes. indi is the service vehicle. Which road gets help there with the fewest turns?', best: 1 },
  { c: 0, y: 1, u: 7, t: [], when: 'No term listed', title: 'Pattern roads', idea: 'Make a road from a repeating colour pattern. Read it, predict the shape it will draw on the floor, then roll it.' },
  { c: 0, y: 2, u: 15, t: [2], when: 'Term 2, weeks 1 to 5', title: 'A trail of special places', idea: 'Draw a map of places that matter to your community. Ari follows the trail and slows down at each landmark while a child tells its story.', best: 1 },
  { c: 0, y: 2, u: 13, t: [3], when: 'Term 3', title: 'Does it need a push?', idea: 'Use speed codes on a flat line and on a gentle slope. Time both and talk about what slows Ari down.' },
  { c: 0, y: 3, u: 18, t: [1], when: 'Term 1, weeks 4 to 10', title: 'Rules a robot can follow', idea: 'Choose a school rule and write it as if, then, otherwise. Code it on Ari. Which rules are easy for a robot, and which ones need a person to judge?', best: 1 },
  { c: 0, y: 3, u: 21, t: [2], when: 'Term 2, weeks 5 to 10', title: 'Explore the unknown', idea: 'Cover part of a floor map. Ari explores it with its distance sensor and stops when it finds something. Students add each discovery to the map.' },
  { c: 0, y: 4, u: 25, t: [3], when: 'Term 3, weeks 1 to 5', title: 'One change at a time', idea: 'Use BOLT for a full fair test. Change the surface, the time or the speed, but only one. Present the graph, not the opinion.', best: 1 },
  { c: 0, y: 4, u: 24, t: [3], when: 'Term 3, weeks 5 to 9', title: 'The connected city', idea: 'Each group codes one part of a transport network. All the BOLTs have to share the floor, so timing matters.' },
  { c: 0, y: 5, u: 29, t: [1], when: 'Term 1', title: 'Who is it for?', idea: 'Train a model to sort messages or pictures by audience. Then look at who was left out of the examples and how that would change what people see.', best: 1 },
  { c: 0, y: 5, u: 31, t: [3], when: 'Term 3', title: 'Design for the wild', idea: 'Build a LEGO device that responds to a natural hazard, such as a gate that closes when the sensor sees a warning colour.' },
  { c: 0, y: 6, u: 37, t: [2], when: 'Term 2, weeks 6 to 10', title: 'Follow the energy', idea: 'Build a SPIKE machine that turns stored energy into movement. Measure how far it travels on the same stored energy when you change the gears or the load.', best: 1 },
  { c: 0, y: 6, u: 36, t: [3, 4], when: 'Terms 3 and 4 in 2026. Check the Exhibition dates', title: 'A working prototype for Exhibition', idea: 'Offer SPIKE as one way to act on an Exhibition issue. A student with a real user and a test plan has a strong case. A student who just wants to use a robot does not, yet.' },

  { c: 1, y: 0, u: 43, t: [3], when: 'Term 3', title: 'Bumpy, smooth, slippery', idea: 'Run the same Tale-Bot code over carpet, card, foil and a towel. Count the squares it really moves. Which material changes the trip?', best: 1 },
  { c: 1, y: 0, u: 46, t: [1], when: 'Term 1', title: 'Where do we go for that?', idea: 'Make a floor map of the school. Send Tale-Bot to the person who can help: lost hat, sore knee, new library book.' },
  { c: 1, y: 1, u: 48, t: [2], when: 'Term 2, weeks 4 to 10', title: 'The bin truck run', idea: 'Lay a tile road that visits every house once. Change one street and see what happens to the whole system.', best: 1 },
  { c: 1, y: 1, u: 49, t: [3], when: 'Term 3, weeks 1 to 4', title: 'Ramp it up', idea: 'Roll indi up and down ramps of different heights. Does the yellow tile still slow it enough?' },
  { c: 1, y: 2, u: 54, t: [], when: 'No term listed', title: 'From start to finish', idea: 'Draw a process as an Ari map: milk to cheese, letter to letterbox. Each stop is a step. Take one out and explain why the system fails.', best: 1 },
  { c: 1, y: 2, u: 53, t: [], when: 'No term listed', title: 'Choose your own ending', idea: 'Draw a story map with two junctions and different endings. Leave one junction without a code so Ari chooses. How does chance change a story?' },
  { c: 1, y: 3, u: 64, t: [3], when: 'Term 3, weeks 3 to 9', title: 'Read the land', idea: 'Make a large map with symbols and a scale. Code Ari to travel between places, and use the scale to choose each distance.', best: 1 },
  { c: 1, y: 3, u: 61, t: [4], when: 'Term 4, weeks 3 to 9', title: 'The helper we need', idea: 'Find a small annoyance at school. Code Ari as a helper that repeats a job and stops when someone is in the way.' },
  { c: 1, y: 4, u: 70, t: [2], when: 'Term 2, weeks 1 to 5', title: 'Plot the voyage', idea: 'BOLT is the ship. Give it headings and times to cross a large map, then work out how far off course it drifted and why that mattered to real explorers.', best: 1 },
  { c: 1, y: 4, u: 68, t: [3], when: 'Term 3, weeks 1 to 5', title: 'Which surface wins?', idea: 'Test paths made of different materials. Compare how well BOLT rolls on each, then weigh that up against what each material costs the planet.' },
  { c: 1, y: 5, u: 72, t: [3], when: 'Term 3, weeks 1 to 9', title: 'Made for you', idea: 'Interview a younger student and build a LEGO helper for them. Decide which parts follow rules and which parts learn from examples.', best: 1 },
  { c: 1, y: 5, u: 74, t: [1, 2, 3, 4], when: 'All year', title: 'Teach it to sort', idea: 'Train a model to tell two materials or living things apart. Test it in bright light and dim light. What was it really looking at?' },
  { c: 1, y: 6, u: 80, t: [4], when: 'Term 4', title: 'Prove me wrong', idea: 'One group publishes a claim about their SPIKE robot. A second group repeats the test and tries to disprove it. Compare the data.', best: 1 },
  { c: 1, y: 6, u: 81, t: [1], when: 'Term 1, weeks 4 to 9', title: 'The sorting line', idea: 'Build a machine that sorts packaging by colour or size. Use it to open up the question of what should have been bought in the first place.' },

  { c: 2, y: 0, u: 85, t: [1], when: 'Term 1', title: 'A day on the job', idea: 'Tale-Bot is a postie, a nurse or a crossing supervisor. Children plan the stops in the right order for that job.', best: 1 },
  { c: 2, y: 0, u: 87, t: [3], when: 'Term 3', title: 'Clean up the creek', idea: 'Put pictures of rubbish on a creek mat. Plan a path that collects all of it without driving over the animals.' },
  { c: 2, y: 1, u: 95, t: [1, 2, 3, 4], when: 'All year', title: 'Make a game of it', idea: 'Design a floor game where indi is the playing piece and the tiles are the moves. Teach another class to play. What did you learn about taking turns?', best: 1 },
  { c: 2, y: 1, u: 91, t: [4], when: 'Term 4', title: 'Farm to lunchbox', idea: 'Lay a road from the paddock to the factory to the shop to home. indi carries the product and the group explains each stop.' },
  { c: 2, y: 2, u: 100, t: [2], when: 'Term 2', title: 'The journey map', idea: 'Draw a real or imagined journey for Ari with a hard choice at each junction. Children explain what each turn would have cost the traveller.', best: 1 },
  { c: 2, y: 2, u: 97, t: [4], when: 'Term 4', title: 'Safe crossing', idea: 'Draw a road through an animal habitat. Use slow codes near the crossings. Is a slow code enough, or should the road move?' },
  { c: 2, y: 3, u: 106, t: [3], when: 'Term 3', title: 'The city that thinks', idea: 'Each group builds a block of a floor city. Ari patrols the streets and stops for things in the way. Plan where the hospital, parks and homes should go, and why.', best: 1 },
  { c: 2, y: 3, u: 102, t: [1], when: 'Term 1', title: 'Say it without words', idea: 'Code Ari to send a message with light, sound and movement. Try it on someone who has not seen the code. What did they understand?' },
  { c: 2, y: 4, u: 112, t: [3], when: 'Term 3, first half', title: 'Navigate by numbers', idea: 'Cross a floor map using headings and times only. Compare the planned route with the real one, as an explorer\'s log would.', best: 1 },
  { c: 2, y: 4, u: 110, t: [2], when: 'Term 2, second half', title: 'Will it hold?', idea: 'Build a bridge or a tunnel for BOLT. Drive over it at three speeds, record what moves and strengthen the weak point.' },
  { c: 2, y: 5, u: 114, t: [1], when: 'Term 1', title: 'Whose normal?', idea: 'Train a model with a narrow set of examples, then test it on everyone. Link what happens to the way stereotypes work in people.', best: 1 },
  { c: 2, y: 5, u: 116, t: [3], when: 'Term 3', title: 'Invent the next one', idea: 'Choose an old invention and build the LEGO version that today\'s user needs. Explain what changed: the need, the materials or the technology.' },
  { c: 2, y: 6, u: 122, t: [1, 2], when: 'End of Term 1 into Term 2', title: 'A machine that keeps time', idea: 'Build a SPIKE model of the Earth and Moon. Use variables for the speed of each turn, then check the model against real data.', best: 1 },
  { c: 2, y: 6, u: 123, t: [2], when: 'Term 2, second half', title: 'Nature\'s alarm', idea: 'Build a monitor that warns when something is out of balance, such as a bin that is nearly full. Set the limit using real readings.' },

  { c: 0, y: 6, drone: 1, u: 38, t: [2], when: 'Term 2, weeks 1 to 5', title: 'Drone: view from above', idea: 'Make a floor map of a local place. Fly over it, hover at three points and describe how people have changed the land.' },
  { c: 1, y: 5, drone: 1, u: 75, t: [2], when: 'Term 2', title: 'Drone: view from above', idea: 'Make a floor map of a local place. Fly over it, hover at three points and describe how people have changed the land.' },
  { c: 2, y: 5, drone: 1, u: 117, t: [2], when: 'Term 2, first half', title: 'Drone: view from above', idea: 'Make a floor map of a local place. Fly over it, hover at three points and describe how people have changed the land.' }
];
const CAMPUS = ['Elsternwick', 'Glen Waverley', 'St Kilda Road'];

const MOVES = [
  ['Start without the robot', 'Every year in this guide opens with a lesson that uses bodies, cards or tape. Children get to make the mistake cheaply, and nobody is waiting for a turn.', 'A review that pooled 13 studies found a large average gain in computational thinking from unplugged activities, including in primary classes. Results varied a lot, and these were programs of a week or more, not single lessons. Nobody has settled whether unplugged should come first. Opening with it is our choice.', ['Chen and others, 2023', 'https://doi.org/10.1186/s40594-023-00434-7']],
  ['Predict, then press', 'Before any run, ask: \"Where will it stop?\" Pointing is enough in Prep. By Year 4 they should be writing a number down.', 'Lessons that begin with a prediction (the PRIMM method) helped in a study of 493 students aged 11 to 14. It tested the whole method, not predicting alone, and we could not find a test with primary children. It costs nothing to try.', ['Sentance, Waite and Kallia, 2019', 'https://doi.org/10.1080/08993408.2019.1608781']],
  ['Give everyone a job', 'One child drives, one reads the plan, one watches and records. Swap after every run, not every lesson. The loudest child cannot own the robot if the jobs keep moving.', 'This is classroom practice, not a research finding. It is also the fastest fix for a group that is not working.'],
  ['Change one thing', 'When it goes wrong, children want to change everything. Let them change one thing and run it again. Then the result tells them something.', 'The same habit carries into science, where they will call it a fair test.'],
  ['Teach the thinking out loud', 'A robot will keep a class busy without teaching them much. Stop twice a lesson and ask someone to explain what the code is doing.', 'A 2024 review of 21 studies found robots helped learning and attitudes. Only four of those studies measured computational thinking, and together they showed no clear gain. An earlier review of 17 studies did find one. So do not count on the robot to teach the thinking. That last step is our judgement, not a finding.', ['Ouyang and Xu, 2024', 'https://doi.org/10.1186/s40594-024-00469-4'], ['Zhang and others, 2021', 'https://doi.org/10.1177/0735633121994070']],
  ['Make it for someone', 'A maze is fine for ten minutes. A delivery, a rescue or a helper for a Prep buddy lasts all term, and it brings in children who do not see themselves as robot people.', 'This advice is classroom practice. The closest study we found is small. Six year old girls who spent 20 minutes programming a robot were keener on programming, and felt better at robots, straight afterwards than girls who had not. It did not test making something for someone, or whether the interest lasted.', ['Master and others, 2017', 'https://doi.org/10.1016/j.jecp.2017.03.013']]
];

const SCHOOLS = [
  ['International School of Amsterdam', 'Netherlands, Grade 2', 'Built a whole city for Ozobots as part of a PYP unit on community systems. The mayor came to open it.', 'Borrow this for Year 2: one shared floor city, with each group in charge of a block.', 'https://www.isa.nl/mayor-of-amstelveen-visits-grade-2-for-grand-opening-of-2msville/'],
  ['Pakenham Springs Primary School', 'Victoria', 'Noticed students were using robots without really knowing what the code blocks meant. Their advice: teach the first coding ideas before the robots come out.', 'It is why every year here starts with no robot.', 'https://dltv.vic.edu.au/case-study-pakenham-springs'],
  ['Mackellar Primary School', 'Victoria', 'Classroom teachers run the lessons, with a digital coach and a STEM specialist beside them.', 'Ask for a coach in the first lesson with the robot. It settles everyone, teachers included.', 'https://dltv.vic.edu.au/case-study-mackellar-primary-school'],
  ['Poly Prep', 'Brooklyn, Grade 4', 'Older students teach younger ones to use robots, Tale-Bot included.', 'Year 4 students make excellent Tale-Bot helpers for Prep.', 'https://www.polyprep.org/news/life-is-a-boolean-logic-statement-inside-a-conditional/'],
  ['Quarry Bay School', 'Hong Kong, Year 3', 'Students coded their own step counters with micro:bits and showed them in a Body Health Museum, to finish their Who We Are unit.', 'Let the unit set the problem. The technology is there to answer it.', 'https://www.qbs.esf.edu.hk/en/', 'Their school website (December 2026 news)'],
  ['Wheatley Primary School', 'England, Years 1 to 6', 'Floor robots first, then loops in Years 3 and 4, then conditions and sensors in Years 5 and 6.', 'The order matches ours. We bring conditions in a little earlier because Ari can sense distance.', 'https://www.wheatley.oxon.sch.uk/programming/']
];

const CHECKS = [
  ['SPIKE Prime for Year 6', 'LEGO stopped selling it directly on 30 June 2026. Count the sets you own, buy any spares soon, and plan on the app working until 30 June 2031. LEGO has not named a direct replacement, but it now points schools to its Computer Science & AI kits.', 1],
  ['Ari and the WiFi', 'iPads can only reach Ari over WiFi, and the first setup needs a computer. Ask ICT to try one robot on the school network before you buy or hand out the class set.', 1],
  ['CoDrone EDU', 'Agree on who approves flying at each campus, and check the current CASA rules. Nothing leaves the ground until that is in writing.', 1],
  ['Tale-Bot Pro', 'Our details come from shop listings because the maker\'s guide was not available. When the first one arrives, check that one step matches your mat and that turns are a clean quarter turn.'],
  ['BOLT', 'Sphero now sells BOLT+ in place of the original. Both suit this sequence, but the charging cases are different, so do not mix them.'],
  ['Time with the robots', 'Six lessons fill about half a term. If campuses share kits, use the Units page to spot years that clash.']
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
