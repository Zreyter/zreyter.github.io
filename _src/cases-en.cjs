// Keep project claims, evidence and diagrams aligned with cases.js.
const cases={
 excavadora:{
  challenge:'How can I tell whether a command sent from a phone reached the excavator?',
  role:'I integrated the web dashboard, API and ESP8266. I tracked command transmission and the board’s acknowledgment separately so I could pinpoint connection failures.',
  tech:'The Android controller and web dashboard share 13 commands. The app supports joysticks, gestures, tilt and voice using Java, CameraX and MediaPipe. FastAPI sends commands over WebSocket and logs them in MySQL for sequence replay.',
  evidence:'I ran 63 local tests covering the API, services and communication, plus seven controller tests. The sequence stored in MySQL contains eight movements. The Lab demo moves a 3D model without connecting to the vehicle.',
  steps:[['Controller','Web or Android'],['FastAPI','Process command'],['ESP8266','WebSocket'],['Vehicle','Physical movement']],
  caption:'The 3D model coordinates the boom, stick and bucket.',
  art:'Tracked excavator in a landscape at sunset.'
 },
 'papas-rex':{
  challenge:'How can every item in an order be tracked from the menu to the final sale?',
  role:'I built the menu, cart, customer registration and management dashboard for a food business.',
  tech:'The interface calculates quantities and subtotals. PHP validates the order and MySQL links each item to the sale.',
  evidence:'I checked 22 validation and permission cases in isolation from production. The demo lets you place a practice order in Mexican pesos.',
  steps:[['Menu','Choose items'],['Cart','Calculate total'],['PHP','Validate order'],['MySQL','Save sale']],
  caption:'The total changes as you add items to the cart.',art:'Fries with the Rex logo.'
 },
 laberinto:{
  challenge:'How can each game have a fresh maze with a guaranteed path to the exit?',
  role:'I worked on the game with a team and checked that the generator connected the entrance, corridors and center of the map.',
  tech:'A depth-first search opens paths in a grid. Three.js turns walls into geometry and coordinates the camera, collisions and enemy patrol.',
  evidence:'I verified connectivity on 100 maps. Guide the raccoon in the demo and switch between the follow camera and an overhead view.',
  steps:[['Grid','Cells and walls'],['Generator','Depth-first search'],['Three.js','Scene and collisions'],['Game','Reach the portal']],
  caption:'First-person preview with coins and a minimap.',art:'Isometric view of the maze corridors and walls.'
 },
 usuarios:{
  challenge:'How can applications learn about user changes without constantly polling the server?',
  role:'I implemented user creation, retrieval, updates and deletion, along with the real-time notification channel.',
  tech:'The C# API processes requests against MySQL. Server-sent events (SSE) use an open HTTP connection to notify subscribers of changes.',
  evidence:'The demo creates and removes fictional users. The prototype needs updated password storage before deployment.',
  steps:[['Client','Add or remove'],['C# API','Process change'],['MySQL','Update data'],['SSE channel','Notify client']],
  caption:'Changing the user list generates an event for the subscriber.',art:'Clients connected to a notification stream.'
 },
 escalamiento:{
  challenge:'What happens to HTTP requests when an instance stops responding?',
  role:'I designed a lab to compare one EC2 server with three instances behind a load balancer.',
  tech:'Each server exposes a route that identifies it and a second route for health checks. The simulation distributes requests among healthy nodes in round-robin order.',
  evidence:'I tested nine combinations of nodes and routes locally. Evaluating real performance will require measurements on AWS.',
  steps:[['Client','HTTP request'],['Load balancer','AWS ALB'],['Instances','Healthy EC2 nodes'],['Response','Serving node']],
  caption:'The load balancer distributes requests across three servers.',art:'Three server groups connected to the cloud.'
 },
 terrario:{
  challenge:'How can I detect changes inside a terrarium and review them later?',
  role:'I programmed the STM32 to measure temperature, humidity, light and distance and to detect motion. I integrated the sensor readings with a desktop interface.',
  tech:'The microcontroller transmits readings over UART at 115,200 baud. PyQt5 updates the charts, checks thresholds and exports the history as CSV.',
  evidence:'The desktop interface displays four charts. The Lab uses simulated readings. Lower the temperature limit to see when an alert triggers.',
  steps:[['Sensors','Environment'],['STM32','Data acquisition'],['UART','115,200 baud'],['PyQt5','Charts and alerts']],
  caption:'Simulated temperature and humidity over time.',art:'Terrarium with plants, lighting and a monitoring dashboard.'
 },
 analizador:{
  challenge:'How can a parser interpret an encoded expression while respecting operator precedence?',
  role:'I reconstructed part of the Python parser from the rules and symbol mappings in the exercise.',
  tech:'The lexer recognizes symbols and the parser organizes them into a tree. For 2 + 3 × 4, the tree groups the multiplication before the addition.',
  evidence:'Six tests cover precedence, grouping, blocks, text and errors. The demo lets you build expressions and locate errors by line and column.',
  steps:[['Input','Encoded symbols'],['Lexer','Tokens'],['Parser','Rules and precedence'],['Result','Tree or diagnostic']],
  caption:'Addition sits at the root of the tree. One branch groups the multiplication.',art:'Editor with color-coded symbol groups.',repoLabel:'Original code'
 },
 persecucion:{
  challenge:'How do enemies reach the player when obstacles block the way?',
  role:'I worked on patrol and pursuit logic in Python and Pygame. Enemies react to the distance between them and the player.',
  tech:'When the target enters the field of view, A* finds a path across the grid and avoids cells occupied by rocks.',
  evidence:'Set the number of enemies and rocks in the demo. Another enemy appears every five points and a boss can appear every ten.',
  steps:[['Patrol','Explore map'],['Detection','Locate player'],['A* path','Avoid rocks'],['Chase','Move one cell']],
  caption:'Enemies change direction as they follow the player.',art:'Top-down view of the player, enemies and obstacles.'
 },
 trackpet:{
  challenge:'How can reports of pet sightings help narrow down the search for a missing pet?',
  role:'I contributed to the research, wrote the initial document and organized the technical report. Other team members developed the software and electronics.',
  tech:'An owner starts a search and other people report sightings. The proposed ESP32 collar uses Bluetooth Low Energy so an Android device can detect its identifier.',
  evidence:'The team tested a manual report on a local network. Automatic detection and collar battery life still need verification.',
  steps:[['Owner','Start search'],['Contributor','Report location'],['Platform','Save report'],['Private map','Show history']],
  caption:'A manual sighting at a fictional location.',art:'A paw print and a meeting point on a map.'
 },
 snort:{
  challenge:'How can I distinguish a network alert from activity within a permitted limit?',
  role:'I used Snort on Windows and interpreted network activity by checking the protocol and conditions in each rule.',
  tech:'The exercise compares ICMP requests and DNS destinations with sample rules. Simulated logs provide SSH authentication failures.',
  evidence:'Classify eight fictional events, read the explanation for each decision and retry any mistakes.',
  steps:[['Event','Traffic or log'],['Context','Protocol and source'],['Rule','Condition or threshold'],['Decision','Alert or normal traffic']],
  caption:'The dashboard flags an SSH event for review.',art:'Shield and lock over a network circuit.'
 },
 redes:{
  challenge:'How can three VLANs reach a remote site, and how do you find the link that interrupts traffic?',
  role:'I configured 802.1Q subinterfaces for VLANs 60, 70 and 80, DHCP address allocation and OSPF advertisements in area 0.',
  tech:'The switch carries VLAN traffic to the router over a trunk. To reach the remote site, the router looks up the route learned through OSPF.',
  evidence:'Withdraw the OSPF route or disable the trunk in the demo. Compare the hops and delivery history to pinpoint the interruption.',
  steps:[['Host','Source VLAN'],['Switch','802.1Q trunk'],['Router','OSPF route'],['Remote site','Destination host']],
  caption:'Traffic between segments of a network with three VLANs.',art:'Hosts connected to a distribution device.'
 },
 subredes:{
  challenge:'How can I divide an IPv4 network among departments with different needs while minimizing waste?',
  role:'I planned addresses for classrooms, a lab and offices based on the number of devices in each department.',
  tech:'VLSM allocates larger blocks first and reserves the network and broadcast addresses. Each prefix determines the usable host range.',
  evidence:'For 100, 55 and 24 requested addresses, a /25, a /26 and a /27 use 224 of the 256 addresses in the /24 network. That leaves 32 free.',
  steps:[['Demand','Hosts per department'],['Size','Network and broadcast'],['Allocation','Largest first'],['Result','Prefixes and ranges']],
  caption:'A /24 network divided into blocks of different sizes.',art:'Address blocks in decreasing order of size.'
 },
 cine:{
  challenge:'How can an API keep a movie theater from appearing twice in the catalog?',
  role:'I helped develop a C# REST API to register and list movie theater locations as part of a team.',
  tech:'A MySQL stored procedure checks whether the name or URL already exists before insertion. A view sorts the results for retrieval.',
  evidence:'Register a location and send it again. The demo distinguishes duplicate names from duplicate URLs. Reloading clears the data.',
  steps:[['Client','GET or POST'],['REST API','ASP.NET Web API'],['MySQL','Check or sort'],['Response','Status or list']],
  caption:'Example of a request for theater locations.',art:'Cinema screen and rows of seats.'
 },
 isp:{
  challenge:'Can a /14 IPv4 block serve 235,000 homes and still leave room for network infrastructure?',
  role:'I planned the ISP address space with one address per home and 100 addresses reserved for its services.',
  tech:'A /14 contains 262,144 addresses. Subtracting network, broadcast and reserved addresses leaves 262,042 for homes. The initial demand leaves 27,042 available.',
  evidence:'The simulation uses private IPv4 addresses. Adjust demand and see how DHCP, DNS and web server failures affect four sample homes.',
  steps:[['Home','Request connection'],['DHCP','Assign address'],['DNS','Resolve name'],['Web server','Serve portal']],
  caption:'The ISP provides access to four sample homes.',art:'An ISP access network serving homes.'
 },
 fpga:{
  challenge:'How can I step through memory samples and verify the digital output signal?',
  role:'I developed most of the VHDL design for a Tang Nano, including the frequency divider and the counter that selects ROM addresses.',
  tech:'Each counter increment selects an eight-bit sample. The divider sets the rate at which the bus value changes.',
  evidence:'Our team observed the signal on an oscilloscope. We did not achieve song playback. The demo lets you explore 256 samples from the code and compare two implementations.',
  steps:[['Clock','Frequency divider'],['Counter','Memory address'],['ROM','8-bit sample'],['Oscilloscope','Outputs D7 to D0']],
  caption:'Eight digital channels displaying a test signal.',art:'Oscilloscope with a waveform and digital indicators.'
 }
}
const records={
 excavadora:[{title:'MySQL',alt:'MySQL Workbench showing eight demo movements in order, with duration and pause.',caption:'The MySQL Workbench screenshot shows the stored procedure returning eight movements with their durations and pauses.'}],
 isp:[{title:'Address plan',heading:'IPv4 address plan',rows:[['/14 block','262,144'],['Network and broadcast','−2'],['Infrastructure','−100'],['Planned homes','−235,000'],['Free addresses','27,042']],caption:'The maximum is 262,042 homes with one IPv4 address per home.'}],
 escalamiento:[{title:'Tests',heading:'Local HTTP responses',headers:['Route','Node 1','Node 2','Node 3'],caption:'All nine responses matched expectations. The missing /otra route should return 404. These local tests verify the service without measuring AWS performance.'}],
 subredes:[{title:'Allocation',heading:'Dividing a /24 network',headers:['Hosts','Prefix','Addresses'],rows:[['100','/25','128'],['55','/26','64'],['24','/27','32'],['Reserve','/27','32']],caption:'The three subnets use 224 addresses, leaving a /27 block free.'}]
}
module.exports={cases,records}
