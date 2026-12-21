var start = function () {

  var data = {
    nodes: [],
    links: []
  }
  var addNode = function (id, text, type) {
    data.nodes.push({
      id: id,
      text: text,
      type: type || 0
    })
  }

  var addLink = function (a, b, strength) {
    data.links.push({
      source: a,
      target: b,
      strength: strength
    })
  }

  addNode(0,"John van de Wetering", "person")
  addNode(1,"Chen Zhao", "person")
  addNode(2,"Cole Comfort", "person")
  addNode(3,"Titouan Carette", "person")
  addNode(4,"Marc de Visme", "person")
  addNode(5,"Simon Perdrix", "person")
  addNode(6,"Bob Coecke", "person")
  addNode(7,"Dominic Horsman", "person")
  addNode(8,"Aleks Kissinger", "person")
  addNode(9,"Quanlong Wang", "person")
  addNode(10,"Miriam Backens", "person")
  addNode(11,"Alex Townsend-Teague", "person")
  addNode(12,"Konstantinos Meichanetzidis", "person")
  addNode(13,"Alexis Toumi", "person")
  addNode(14,"Richie Yeung", "person")
  addNode(15,"Giovanni de Felice", "person")
  addNode(16,"Shahn Majid", "person")
  addNode(17,"Renaud Vilmart", "person")
  addNode(18,"Kostia Chardonnet", "person")
  addNode(19,"Beno\^it Valiron", "person")
  addNode(20,"Alexander Cowtan", "person")
  addNode(21,"Richard East", "person")
  addNode(22,"Korbinian Staudacher", "person")
  addNode(23,"Mark Koch", "person")
  addNode(24,"Agustin Borgna", "person")
  addNode(25,"Niel de Beaudrap", "person")
  addNode(26,"Margarita Veshchezerova", "person")
  addNode(27,"Robert Booth", "person")
  addNode(28,"Tobias Stollenwerk", "person")
  addNode(29,"Stuart Hadfield", "person")
  addNode(30,"Lia Yeh", "person")
  addNode(31,"Tom Peham", "person")
  addNode(32,"Lukas Burgholzer", "person")
  addNode(33,"Robert Wille", "person")
  addNode(34,"Tommy McElvanney", "person")
  addNode(35,"David Winderl", "person")
  addNode(36,"Stefano Gogioso", "person")
  addNode(37,"Craig Gidney", "person")
  addNode(38,"Adrian Lehmann", "person")
  addNode(39,"Ben Caldwell", "person")
  addNode(40,"Robert Rand", "person")
  addNode(41,"Tuomas Laakkonen", "person")
  addNode(42,"Julien Codsi", "person")
  addNode(43,"Alexandru Paler", "person")
  addNode(44,"Razin Shaikh", "person")
  addNode(45,"Daniel Litinski", "person")
  addNode(46,"Naomi Nickerson", "person")
  addNode(47,"Patrick Roy", "person")
  addNode(48,"Andrey Boris Khesin", "person")
  addNode(49,"Jonathan Lu", "person")
  addNode(50,"Peter Shor", "person")
  addNode(51,"Tobias Guggemos", "person")
  addNode(52,"Christian Ufrecht", "person")
  addNode(53,"Maniraman Periyasamy", "person")
  addNode(54,"Daniel Scherer", "person")
  addNode(55,"Axel Plinge", "person")
  addNode(56,"Christopher Mutschler", "person")
  addNode(57,"Simon Burton", "person")
  addNode(58,"Thomas Perez", "person")
  addNode(59,"Boldizsár Poór", "person")
  addNode(60,"Neil Ross", "person")
  addNode(61,"Leo Colisson", "person")
  addNode(62,"Alexandre Clement", "person")
  addNode(63,"Noe Delorme", "person")
  addNode(64,"Nicolas Heurtel", "person")
  addNode(65,"Hector Bombin", "person")
  addNode(66,"Chris Dawson", "person")
  addNode(67,"Fernando Pastawski", "person")
  addNode(68,"Sam Roberts", "person")
  addNode(69,"Qunsheng Huang", "person")
  addNode(70,"Song Cheng", "person")
  addNode(71,"Boldizsar Poor", "person")
  addNode(72,"Karl Fürlinger", "person")
  addNode(73,"Sarah Meng Li", "person")
  addNode(74,"Julio Magdalena de la Fuente", "person")
  addNode(75,"Markus Kesselring", "person")
  addNode(76,"Kwok Ho Wan", "person")
  addNode(77,"Alejandro Villoria", "person")
  addNode(78,"Henning Basold", "person")
  addNode(79,"Alfons Laarman", "person")
  addNode(80,"Selma Dundar-Coecke", "person")
  addNode(81,"Caterina Puca", "person")
  addNode(82,"Muhammad Hamza Waseem", "person")
  addNode(83,"Thomas Cervoni", "person")
  addNode(84,"Jonathan Ruhman", "person")
  addNode(85,"Matthew Sutcliffe", "person")
  addNode(86,"Ludwig Schmid", "person")
  addNode(87,"Grace Sommers", "person")
  addNode(88,"David Huse", "person")
  addNode(89,"Piotr Mitosek", "person")
  addNode(90,"Pavel Kos", "person")
  addNode(91,"Dichuan Gao", "person")
  addNode(92,"Nathanan Tantivasadakarn", "person")
  addNode(93,"Vivien Vandaele", "person")
  addNode(94,"Arianne Meijer-van de Griend", "person")
  addNode(95,"Jens Eisert", "person")
  addNode(96,"William Cashman", "person")
  addNode(97,"Benjamin Rodatz", "person")
  addNode(98,"Liam Hurwitz", "person")
  addNode(99,"Wira Azmoon Ahmad", "person")
  addNode(100,"Zhenghao Zhong", "person")
  addNode(101,"Ainhoa Zapirain", "person")
  addNode(102,"Tobias Fischbach", "person")
  addNode(103,"Pierre Talbot", "person")
  addNode(104,"Peter Sigrist", "person")
  addNode(105,"Ferdi Tomassini", "person")
  addNode(106,"Andreas Bauer", "person")
  addNode(107,"Mateusz Kupper", "person")
  addNode(108,"Fedor Kuyanov", "person")
  addNode(109,"Da-Chuan Lu", "person")
  addNode(110,"Yi-Zhuang You", "person")
  addNode(111,"Laura Herzog", "person")
  addNode(112,"Aleksander Kubica", "person")
  addNode(113,"Sascha Zakaib-Bernier", "person")
  addNode(114,"Harry Stoltz", "person")
  addNode(115,"Marcin Szyniszewski", "person")
  addNode(116,"Yi-Yu Lin", "person")
  addNode(117,"Ioana Moflic", "person")
  addLink(0,10,0.225000)
  addLink(0,8,0.600000)
  addLink(0,21,0.225000)
  addLink(0,17,0.225000)
  addLink(0,25,0.225000)
  addLink(0,30,0.600000)
  addLink(0,41,0.475000)
  addLink(0,12,0.350000)
  addLink(0,42,0.225000)
  addLink(0,60,0.350000)
  addLink(0,59,0.225000)
  addLink(0,27,0.225000)
  addLink(0,3,0.225000)
  addLink(0,47,0.225000)
  addLink(0,14,0.475000)
  addLink(0,48,0.350000)
  addLink(0,73,0.350000)
  addLink(0,71,0.350000)
  addLink(0,97,0.350000)
  addLink(0,85,0.225000)
  addLink(2,8,0.225000)
  addLink(2,27,0.350000)
  addLink(2,3,0.350000)
  addLink(2,15,0.350000)
  addLink(2,71,0.225000)
  addLink(2,30,0.225000)
  addLink(2,107,0.225000)
  addLink(2,96,0.225000)
  addLink(2,6,0.225000)
  addLink(3,4,0.225000)
  addLink(3,5,0.350000)
  addLink(3,27,0.600000)
  addLink(3,17,0.475000)
  addLink(3,58,0.350000)
  addLink(3,59,0.225000)
  addLink(3,0,0.225000)
  addLink(3,30,0.225000)
  addLink(3,2,0.350000)
  addLink(4,3,0.225000)
  addLink(4,5,0.225000)
  addLink(4,18,0.225000)
  addLink(4,17,0.350000)
  addLink(5,3,0.350000)
  addLink(5,4,0.225000)
  addLink(5,24,0.225000)
  addLink(5,19,0.225000)
  addLink(5,26,0.225000)
  addLink(5,62,0.350000)
  addLink(5,63,0.350000)
  addLink(5,17,0.225000)
  addLink(5,64,0.225000)
  addLink(5,10,0.225000)
  addLink(6,7,0.225000)
  addLink(6,8,0.475000)
  addLink(6,9,0.600000)
  addLink(6,15,0.475000)
  addLink(6,59,0.350000)
  addLink(6,44,0.475000)
  addLink(6,30,0.600000)
  addLink(6,14,0.225000)
  addLink(6,80,0.350000)
  addLink(6,81,0.350000)
  addLink(6,82,0.350000)
  addLink(6,83,0.350000)
  addLink(6,36,0.350000)
  addLink(6,21,0.225000)
  addLink(6,71,0.350000)
  addLink(6,105,0.225000)
  addLink(6,104,0.225000)
  addLink(6,2,0.225000)
  addLink(6,107,0.225000)
  addLink(6,96,0.225000)
  addLink(7,6,0.225000)
  addLink(7,8,0.225000)
  addLink(7,9,0.225000)
  addLink(7,107,0.225000)
  addLink(7,25,0.225000)
  addLink(8,6,0.475000)
  addLink(8,7,0.225000)
  addLink(8,9,0.225000)
  addLink(8,10,0.225000)
  addLink(8,0,0.600000)
  addLink(8,2,0.225000)
  addLink(8,17,0.225000)
  addLink(8,25,0.225000)
  addLink(8,80,0.350000)
  addLink(8,30,0.350000)
  addLink(8,81,0.350000)
  addLink(8,82,0.350000)
  addLink(8,83,0.350000)
  addLink(8,36,0.350000)
  addLink(8,14,0.225000)
  addLink(8,41,0.225000)
  addLink(8,85,0.350000)
  addLink(8,60,0.225000)
  addLink(8,97,0.600000)
  addLink(8,71,0.475000)
  addLink(8,105,0.225000)
  addLink(8,104,0.225000)
  addLink(8,108,0.225000)
  addLink(8,91,0.225000)
  addLink(8,44,0.350000)
  addLink(8,115,0.225000)
  addLink(9,6,0.600000)
  addLink(9,7,0.225000)
  addLink(9,8,0.225000)
  addLink(9,14,0.600000)
  addLink(9,23,0.350000)
  addLink(9,44,0.600000)
  addLink(9,59,0.350000)
  addLink(9,30,0.475000)
  addLink(9,15,0.225000)
  addLink(9,71,0.475000)
  addLink(9,21,0.225000)
  addLink(10,8,0.225000)
  addLink(10,0,0.225000)
  addLink(10,34,0.350000)
  addLink(10,58,0.225000)
  addLink(10,89,0.225000)
  addLink(10,5,0.225000)
  addLink(11,12,0.225000)
  addLink(11,74,0.350000)
  addLink(11,75,0.350000)
  addLink(11,95,0.350000)
  addLink(12,11,0.225000)
  addLink(12,41,0.350000)
  addLink(12,0,0.350000)
  addLink(12,14,0.225000)
  addLink(13,14,0.350000)
  addLink(13,15,0.350000)
  addLink(13,107,0.225000)
  addLink(13,71,0.225000)
  addLink(13,96,0.225000)
  addLink(14,13,0.350000)
  addLink(14,15,0.350000)
  addLink(14,9,0.600000)
  addLink(14,23,0.350000)
  addLink(14,36,0.225000)
  addLink(14,44,0.350000)
  addLink(14,59,0.225000)
  addLink(14,30,0.350000)
  addLink(14,6,0.225000)
  addLink(14,0,0.475000)
  addLink(14,41,0.225000)
  addLink(14,8,0.225000)
  addLink(14,12,0.225000)
  addLink(14,69,0.225000)
  addLink(14,35,0.225000)
  addLink(14,94,0.225000)
  addLink(14,85,0.225000)
  addLink(14,107,0.225000)
  addLink(14,71,0.475000)
  addLink(14,96,0.225000)
  addLink(14,48,0.350000)
  addLink(14,73,0.350000)
  addLink(14,97,0.350000)
  addLink(15,13,0.350000)
  addLink(15,14,0.350000)
  addLink(15,6,0.475000)
  addLink(15,44,0.225000)
  addLink(15,59,0.225000)
  addLink(15,30,0.475000)
  addLink(15,9,0.225000)
  addLink(15,71,0.475000)
  addLink(15,96,0.475000)
  addLink(15,107,0.350000)
  addLink(15,2,0.350000)
  addLink(16,20,0.225000)
  addLink(17,18,0.350000)
  addLink(17,19,0.225000)
  addLink(17,8,0.225000)
  addLink(17,0,0.225000)
  addLink(17,4,0.350000)
  addLink(17,3,0.475000)
  addLink(17,58,0.225000)
  addLink(17,62,0.225000)
  addLink(17,63,0.225000)
  addLink(17,5,0.225000)
  addLink(17,114,0.225000)
  addLink(18,19,0.225000)
  addLink(18,17,0.350000)
  addLink(18,4,0.225000)
  addLink(19,18,0.225000)
  addLink(19,17,0.225000)
  addLink(19,24,0.225000)
  addLink(19,5,0.225000)
  addLink(20,16,0.225000)
  addLink(20,57,0.225000)
  addLink(21,0,0.225000)
  addLink(21,25,0.225000)
  addLink(21,9,0.225000)
  addLink(21,44,0.225000)
  addLink(21,30,0.225000)
  addLink(21,71,0.225000)
  addLink(21,6,0.225000)
  addLink(22,51,0.350000)
  addLink(22,72,0.350000)
  addLink(22,86,0.350000)
  addLink(22,33,0.350000)
  addLink(23,9,0.350000)
  addLink(23,14,0.350000)
  addLink(24,5,0.225000)
  addLink(24,19,0.225000)
  addLink(25,8,0.225000)
  addLink(25,0,0.225000)
  addLink(25,21,0.225000)
  addLink(25,107,0.225000)
  addLink(25,7,0.225000)
  addLink(26,5,0.225000)
  addLink(27,3,0.600000)
  addLink(27,59,0.225000)
  addLink(27,0,0.225000)
  addLink(27,30,0.225000)
  addLink(27,2,0.350000)
  addLink(28,29,0.350000)
  addLink(29,28,0.350000)
  addLink(30,0,0.600000)
  addLink(30,59,0.475000)
  addLink(30,9,0.475000)
  addLink(30,44,0.600000)
  addLink(30,14,0.350000)
  addLink(30,6,0.600000)
  addLink(30,60,0.225000)
  addLink(30,15,0.475000)
  addLink(30,27,0.225000)
  addLink(30,3,0.225000)
  addLink(30,47,0.225000)
  addLink(30,80,0.475000)
  addLink(30,81,0.475000)
  addLink(30,82,0.475000)
  addLink(30,83,0.475000)
  addLink(30,8,0.350000)
  addLink(30,36,0.475000)
  addLink(30,71,0.475000)
  addLink(30,96,0.350000)
  addLink(30,104,0.350000)
  addLink(30,105,0.350000)
  addLink(30,21,0.225000)
  addLink(30,2,0.225000)
  addLink(30,107,0.225000)
  addLink(31,32,0.600000)
  addLink(31,33,0.600000)
  addLink(32,31,0.600000)
  addLink(32,33,0.600000)
  addLink(33,31,0.600000)
  addLink(33,32,0.600000)
  addLink(33,22,0.350000)
  addLink(33,86,0.350000)
  addLink(33,111,0.350000)
  addLink(33,112,0.225000)
  addLink(34,10,0.350000)
  addLink(35,69,0.350000)
  addLink(35,94,0.225000)
  addLink(35,14,0.225000)
  addLink(36,14,0.225000)
  addLink(36,80,0.350000)
  addLink(36,30,0.475000)
  addLink(36,81,0.350000)
  addLink(36,82,0.350000)
  addLink(36,83,0.350000)
  addLink(36,8,0.350000)
  addLink(36,6,0.350000)
  addLink(36,44,0.225000)
  addLink(36,105,0.225000)
  addLink(36,104,0.225000)
  addLink(38,39,0.350000)
  addLink(38,40,0.350000)
  addLink(39,38,0.350000)
  addLink(39,40,0.350000)
  addLink(40,38,0.350000)
  addLink(40,39,0.350000)
  addLink(41,12,0.350000)
  addLink(41,0,0.475000)
  addLink(41,14,0.225000)
  addLink(41,8,0.225000)
  addLink(41,42,0.225000)
  addLink(42,0,0.225000)
  addLink(42,41,0.225000)
  addLink(43,117,0.350000)
  addLink(44,9,0.600000)
  addLink(44,14,0.350000)
  addLink(44,59,0.350000)
  addLink(44,30,0.600000)
  addLink(44,6,0.475000)
  addLink(44,15,0.225000)
  addLink(44,71,0.350000)
  addLink(44,36,0.225000)
  addLink(44,21,0.225000)
  addLink(44,91,0.225000)
  addLink(44,8,0.350000)
  addLink(44,115,0.225000)
  addLink(45,46,0.350000)
  addLink(45,65,0.225000)
  addLink(45,67,0.225000)
  addLink(45,68,0.225000)
  addLink(46,45,0.350000)
  addLink(46,65,0.475000)
  addLink(46,66,0.350000)
  addLink(46,67,0.475000)
  addLink(46,68,0.475000)
  addLink(47,0,0.225000)
  addLink(47,30,0.225000)
  addLink(48,49,0.350000)
  addLink(48,50,0.350000)
  addLink(48,73,0.350000)
  addLink(48,71,0.350000)
  addLink(48,97,0.350000)
  addLink(48,0,0.350000)
  addLink(48,14,0.350000)
  addLink(49,48,0.350000)
  addLink(49,50,0.350000)
  addLink(50,48,0.350000)
  addLink(50,49,0.350000)
  addLink(51,22,0.350000)
  addLink(51,72,0.225000)
  addLink(52,53,0.350000)
  addLink(52,54,0.350000)
  addLink(52,55,0.350000)
  addLink(52,56,0.350000)
  addLink(53,52,0.350000)
  addLink(53,54,0.350000)
  addLink(53,55,0.350000)
  addLink(53,56,0.350000)
  addLink(54,52,0.350000)
  addLink(54,53,0.350000)
  addLink(54,55,0.350000)
  addLink(54,56,0.350000)
  addLink(55,52,0.350000)
  addLink(55,53,0.350000)
  addLink(55,54,0.350000)
  addLink(55,56,0.350000)
  addLink(56,52,0.350000)
  addLink(56,53,0.350000)
  addLink(56,54,0.350000)
  addLink(56,55,0.350000)
  addLink(57,20,0.225000)
  addLink(58,3,0.350000)
  addLink(58,17,0.225000)
  addLink(58,10,0.225000)
  addLink(59,9,0.350000)
  addLink(59,44,0.350000)
  addLink(59,30,0.475000)
  addLink(59,14,0.225000)
  addLink(59,6,0.350000)
  addLink(59,15,0.225000)
  addLink(59,27,0.225000)
  addLink(59,3,0.225000)
  addLink(59,0,0.225000)
  addLink(60,0,0.350000)
  addLink(60,30,0.225000)
  addLink(60,8,0.225000)
  addLink(62,63,0.350000)
  addLink(62,5,0.350000)
  addLink(62,17,0.225000)
  addLink(63,62,0.350000)
  addLink(63,5,0.350000)
  addLink(63,17,0.225000)
  addLink(64,5,0.225000)
  addLink(65,66,0.350000)
  addLink(65,46,0.475000)
  addLink(65,67,0.475000)
  addLink(65,68,0.475000)
  addLink(65,45,0.225000)
  addLink(66,65,0.350000)
  addLink(66,46,0.350000)
  addLink(66,67,0.350000)
  addLink(66,68,0.350000)
  addLink(67,65,0.475000)
  addLink(67,66,0.350000)
  addLink(67,46,0.475000)
  addLink(67,68,0.475000)
  addLink(67,45,0.225000)
  addLink(68,65,0.475000)
  addLink(68,66,0.350000)
  addLink(68,46,0.475000)
  addLink(68,67,0.475000)
  addLink(68,45,0.225000)
  addLink(69,35,0.350000)
  addLink(69,94,0.225000)
  addLink(69,14,0.225000)
  addLink(70,116,0.225000)
  addLink(71,9,0.475000)
  addLink(71,44,0.350000)
  addLink(71,15,0.475000)
  addLink(71,30,0.475000)
  addLink(71,96,0.475000)
  addLink(71,97,0.600000)
  addLink(71,8,0.475000)
  addLink(71,21,0.225000)
  addLink(71,6,0.350000)
  addLink(71,107,0.350000)
  addLink(71,14,0.475000)
  addLink(71,13,0.225000)
  addLink(71,2,0.225000)
  addLink(71,48,0.350000)
  addLink(71,73,0.350000)
  addLink(71,0,0.350000)
  addLink(72,22,0.350000)
  addLink(72,51,0.225000)
  addLink(73,48,0.350000)
  addLink(73,71,0.350000)
  addLink(73,97,0.350000)
  addLink(73,0,0.350000)
  addLink(73,14,0.350000)
  addLink(74,11,0.350000)
  addLink(74,75,0.225000)
  addLink(74,95,0.225000)
  addLink(74,106,0.225000)
  addLink(75,11,0.350000)
  addLink(75,74,0.225000)
  addLink(75,95,0.225000)
  addLink(76,100,0.600000)
  addLink(76,101,0.600000)
  addLink(77,78,0.350000)
  addLink(77,79,0.475000)
  addLink(78,77,0.350000)
  addLink(78,79,0.350000)
  addLink(79,77,0.475000)
  addLink(79,78,0.350000)
  addLink(80,30,0.475000)
  addLink(80,81,0.475000)
  addLink(80,82,0.475000)
  addLink(80,83,0.475000)
  addLink(80,8,0.350000)
  addLink(80,36,0.350000)
  addLink(80,6,0.350000)
  addLink(80,104,0.350000)
  addLink(80,105,0.350000)
  addLink(81,80,0.475000)
  addLink(81,30,0.475000)
  addLink(81,82,0.475000)
  addLink(81,83,0.475000)
  addLink(81,8,0.350000)
  addLink(81,36,0.350000)
  addLink(81,6,0.350000)
  addLink(81,104,0.350000)
  addLink(81,105,0.350000)
  addLink(82,80,0.475000)
  addLink(82,30,0.475000)
  addLink(82,81,0.475000)
  addLink(82,83,0.475000)
  addLink(82,8,0.350000)
  addLink(82,36,0.350000)
  addLink(82,6,0.350000)
  addLink(82,104,0.350000)
  addLink(82,105,0.350000)
  addLink(83,80,0.475000)
  addLink(83,30,0.475000)
  addLink(83,81,0.475000)
  addLink(83,82,0.475000)
  addLink(83,8,0.350000)
  addLink(83,36,0.350000)
  addLink(83,6,0.350000)
  addLink(83,104,0.350000)
  addLink(83,105,0.350000)
  addLink(85,8,0.350000)
  addLink(85,14,0.225000)
  addLink(85,99,0.225000)
  addLink(85,0,0.225000)
  addLink(86,22,0.350000)
  addLink(86,33,0.350000)
  addLink(87,88,0.350000)
  addLink(88,87,0.350000)
  addLink(89,10,0.225000)
  addLink(91,44,0.225000)
  addLink(91,8,0.225000)
  addLink(92,109,0.225000)
  addLink(94,69,0.225000)
  addLink(94,35,0.225000)
  addLink(94,14,0.225000)
  addLink(95,74,0.225000)
  addLink(95,11,0.350000)
  addLink(95,75,0.225000)
  addLink(96,15,0.475000)
  addLink(96,71,0.475000)
  addLink(96,30,0.350000)
  addLink(96,107,0.350000)
  addLink(96,14,0.225000)
  addLink(96,13,0.225000)
  addLink(96,2,0.225000)
  addLink(96,6,0.225000)
  addLink(97,71,0.600000)
  addLink(97,8,0.600000)
  addLink(97,48,0.350000)
  addLink(97,73,0.350000)
  addLink(97,0,0.350000)
  addLink(97,14,0.350000)
  addLink(99,85,0.225000)
  addLink(100,76,0.600000)
  addLink(100,101,0.475000)
  addLink(101,76,0.600000)
  addLink(101,100,0.475000)
  addLink(102,103,0.350000)
  addLink(103,102,0.350000)
  addLink(104,80,0.350000)
  addLink(104,81,0.350000)
  addLink(104,30,0.350000)
  addLink(104,82,0.350000)
  addLink(104,83,0.350000)
  addLink(104,105,0.350000)
  addLink(104,6,0.225000)
  addLink(104,8,0.225000)
  addLink(104,36,0.225000)
  addLink(105,80,0.350000)
  addLink(105,81,0.350000)
  addLink(105,30,0.350000)
  addLink(105,82,0.350000)
  addLink(105,83,0.350000)
  addLink(105,104,0.350000)
  addLink(105,6,0.225000)
  addLink(105,8,0.225000)
  addLink(105,36,0.225000)
  addLink(106,74,0.225000)
  addLink(107,7,0.225000)
  addLink(107,25,0.225000)
  addLink(107,14,0.225000)
  addLink(107,71,0.350000)
  addLink(107,13,0.225000)
  addLink(107,96,0.350000)
  addLink(107,15,0.350000)
  addLink(107,2,0.225000)
  addLink(107,30,0.225000)
  addLink(107,6,0.225000)
  addLink(108,8,0.225000)
  addLink(109,110,0.225000)
  addLink(109,92,0.225000)
  addLink(110,109,0.225000)
  addLink(111,112,0.225000)
  addLink(111,33,0.350000)
  addLink(112,111,0.225000)
  addLink(112,33,0.225000)
  addLink(114,17,0.225000)
  addLink(115,44,0.225000)
  addLink(115,8,0.225000)
  addLink(116,70,0.225000)
  addLink(117,43,0.350000)


  // Event handling

  var selected = null;

  drag = simulation => {

    function dragstarted(d) {
      if (!d3.event.active) simulation.alphaTarget(0.3).restart();
      d.fx = d.x;
      d.fy = d.y;
      if (selected != null) {
        $("#info-"+selected).toggle();
      }
      $("#info-"+d.id).toggle();
      selected = d.id;
    }

    function dragged(d) {
      d.fx = d3.event.x;
      d.fy = d3.event.y;
    }

    function dragended(d) {
      if (!d3.event.active) simulation.alphaTarget(0);
      d.fx = null;
      d.fy = null;
    }

    return d3.drag()
      .on("start", dragstarted)
      .on("drag", dragged)
      .on("end", dragended);
  }


  // Map drawing

  const links = data.links.map(d => Object.create(d));
  const nodes = data.nodes.map(d => Object.create(d));


  const constrain = function (x) {
    return Math.max(-size * 0.8, Math.min(x, size * 0.8))
  }


  const constrainForce = function (alpha) {
    for (var i = 0, n = nodes.length, node, k = alpha * 0.1; i < n; ++i) {
      node = nodes[i];
      node.x = constrain(node.x);
      node.y = constrain(node.y);
    }
  }

  const midForce = function (alpha) {
    for (var i = 0, n = nodes.length, node, k = alpha * 0.1; i < n; ++i) {
      node = nodes[i];
      var str = 500;
      node.vx -= str*k * Math.pow(1.1*node.x / size, 3);
      node.vy -= str*k * Math.pow(1.1*node.y / size, 3);
    }
  }

  const categoryForce = function (alpha) {
    for (var i = 0, n = nodes.length, node, k = alpha * 0.1; i < n; ++i) {
      node = nodes[i];
      if (node.type === "field") {
        node.y -= k * (node.y - 0.9 * size);
      }
      if (node.type === "place") {
        node.x -= k * (node.x - 0.9 * size);
      }
    }
  }

  const simulation = d3.forceSimulation(nodes)
    .force("link", d3.forceLink(links).id(d => d.id).strength(d => d.strength))
    .force("charge", d3.forceManyBody().strength(-700))
    .force("collide", d3.forceCollide()
      .radius(d => 40)  // radius of each node
      .strength(0.9)                // how hard the collision pushes back
      )
    .force("mid", midForce)
    .force("center", d3.forceCenter(0, 0))
    .force("constrain", constrainForce)
    //.force("category", categoryForce)

    
    /*
    */


  const size = 500

  const svg = d3.select("#map").append("svg")
    .attr("width", "90%")
    .attr("height", "90%")
    .attr('viewBox', `-${size} -${size} ${2*size} ${2*size}`)

  g = svg.append('g');

  svg.call(d3.zoom()
    .scaleExtent([1 / 2, 8])
    .on("zoom", zoomed));

  function zoomed() {
    g.attr("transform", d3.event.transform);
  }

  const link = g.append("g")
    .attr("stroke", "#999")
    .attr("stroke-opacity", 0.6)
    .selectAll("line")
    .data(links)
    .join("line")
    .attr("color", function (d) {
      switch (d.type) {
        case 0:
          return "blue";
        default:
          return "red";
      }
    });


  var color = function (a) {
    switch (a) {
      case "place":
        return "#DAA";
      case "person":
        return "#ADA";
      case "field":
        return "#AAD";
      default:
        return "black";
    }
  }

  var node = g.append("g")
    .attr("class", "nodes")
    .selectAll("g")
    .data(nodes)
    .enter().append("g")
    .call(drag(simulation));

  // --- helper for wrapping text into tspans ---
  function wrap(text, width) {
    text.each(function() {
      const textEl = d3.select(this);
      const words = textEl.text().split(/\s+/).reverse();
      let word;
      let line = [];
      let lineNumber = 0;
      const lineHeight = 1.1; // ems
      const y = textEl.attr("y");
      const x = textEl.attr("x");
      const dy = 0; // adjust for vertical centering
      let tspan = textEl.text(null)
        .append("tspan")
        .attr("x", x)
        .attr("y", y)
        .attr("dy", dy + "em");

      while ((word = words.pop())) {
        line.push(word);
        tspan.text(line.join(" "));
        if (tspan.node().getComputedTextLength() > width) {
          line.pop();
          tspan.text(line.join(" "));
          line = [word];
          tspan = textEl.append("tspan")
            .attr("x", x)
            .attr("y", y)
            .attr("dy", ++lineNumber * lineHeight + dy + "em")
            .text(word);
        }
      }
    });
  }

  // --- measure bounding boxes of text ---
  function getTextBox(selection) {
    selection.each(function(d) {
      d.bbox = this.getBBox();
    });
  }

  // --- create text labels ---
  var labels = node.append("text")
    .attr("text-anchor", "middle")
    .attr("x", 6)
    .attr("y", 3)
    .text(d => d.text)
    .call(wrap, 80);  // 80px width before wrapping

  // --- add background rects based on wrapped text size ---
  labels.call(getTextBox)
    .each(function(d) {
      // insert rect *before* text so it's behind it
      d3.select(this.parentNode)
        .insert("rect", "text")
        .attr("x", d.bbox.x)
        .attr("y", d.bbox.y)
        .attr("width", d.bbox.width)
        .attr("height", d.bbox.height)
        .attr("fill", color(d.type))
        .attr("opacity", 0.2);
    });
  // var labels1 = node.append("text")
  //   .attr("text-anchor", "middle")
  //   .text(function (d) {
  //     return d.text;
  //   })
  //   .attr('x', 6)
  //   .attr('y', 3);


  // function getTextBox(selection) {
  //   selection.each(function (d) {
  //     d.bbox = this.getBBox();
  //   })
  // }

  // node.call(getTextBox)
  //   .append("rect")
  //   .attr("x", function (d) {
  //     return d.bbox.x
  //   })
  //   .attr("y", function (d) {
  //     return d.bbox.y
  //   })
  //   .attr("width", function (d) {
  //     return d.bbox.width
  //   })
  //   .attr("height", function (d) {
  //     return d.bbox.height
  //   })
  //   .attr("fill", d => color(d.type))
  //   .attr("opacity", "0.2")


  // var labels2 = node.append("text")
  //   .attr("text-anchor", "middle")
  //   .text(function (d) {
  //     return d.text;
  //   })
  //   .attr('x', 6)
  //   .attr('y', 3);



  simulation.on("tick", () => {
    link
      .attr("x1", d => d.source.x)
      .attr("y1", d => d.source.y)
      .attr("x2", d => d.target.x)
      .attr("y2", d => d.target.y);

    node
      .attr("transform", d => `translate(${d.x},${d.y})`);
  });

  // invalidation.then(() => simulation.stop());
}