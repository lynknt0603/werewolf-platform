import alphaWolfImg from '../assets/cards/alpha-wolf.jpg';
import apprenticeSeerImg from '../assets/cards/Apprentice_Seer.png';
import auraSeerImg from '../assets/cards/Aura-Seer.png';
import bearTamerImg from '../assets/cards/bear-tamer.jpg';
import bigBadWolfImg from '../assets/cards/Big_Bad_Wolf.png';
import bodyguardImg from '../assets/cards/bodyguard.png';
import cultLeaderImg from '../assets/cards/cult-leader.png';
import cupidImg from '../assets/cards/cupid.png';
import cursedImg from '../assets/cards/cursed.png';
import direWolfImg from '../assets/cards/Dire_Wolf.png';
import diseasedImg from '../assets/cards/diseased.png';
import doppelgangerImg from '../assets/cards/doppelganger.png';
import drunkImg from '../assets/cards/drunk.png';
import elderImg from '../assets/cards/elder.jpg';
import fangFaceImg from '../assets/cards/Fang_Face.png';
import foxImg from '../assets/cards/fox.jpg';
import fruitBruteImg from '../assets/cards/Fruit_Wolf.png';
import ghostImg from '../assets/cards/ghost.png';
import hoodlumImg from '../assets/cards/hoodlum.png';
import hunterImg from '../assets/cards/hunter.png';
import insomniacImg from '../assets/cards/insomniac.jpg';
import loneWolfImg from '../assets/cards/lone-wolf.png';
import lycanImg from '../assets/cards/lycan.png';
import madBomberImg from '../assets/cards/mad-bomber.jpg';
import masonImg from '../assets/cards/mason.png';
import mayorImg from '../assets/cards/mayor.png';
import mentalistImg from '../assets/cards/mentalist.jpg';
import minionImg from '../assets/cards/minion.png';
import oldHagImg from '../assets/cards/old-hag.png';
import pacifistImg from '../assets/cards/pacifist.png';
import piImg from '../assets/cards/pi.png';
import priestImg from '../assets/cards/priest.png';
import princeImg from '../assets/cards/prince.png';
import revealerImg from '../assets/cards/revealer.jpg';
import seerImg from '../assets/cards/seer.png';
import sorceressImg from '../assets/cards/sorceress.png';
import spellcasterImg from '../assets/cards/spellcaster.png';
import tannerImg from '../assets/cards/tanner.png';
import toughGuyImg from '../assets/cards/tough-guy.png';
import troublemakerImg from '../assets/cards/troublemaker.png';
import vampireImg from '../assets/cards/vampire.png';
import villageIdiotImg from '../assets/cards/village-idiot.png';
import villagerImg from '../assets/cards/villager.png';
import virginiaWoolfImg from '../assets/cards/Virginia_Woolf.png';
import werewolfImg from '../assets/cards/werewolf.png';
import witchImg from '../assets/cards/witch.png';
import wolfCubImg from '../assets/cards/wolf-cub.png';
import wolfManImg from '../assets/cards/wolf-man.jpg';
import wolverineImg from '../assets/cards/Wolverine.png';
import type { Role, RoleQuantities } from '../types/role';

export const ROLES: Role[] = [
  {
    id: 'villager',
    name: 'Dân Làng',
    englishName: 'Villager',
    faction: 'Phe Dân Làng',
    tags: ['character', 'ultimate'],
    image: villagerImg,
    description:
      'Thành viên cơ bản của làng, không có năng lực đặc biệt vào ban đêm. Nhiệm vụ là suy luận, thảo luận và bỏ phiếu tìm ra Ma Sói.',
    abilities: [
      'Ngủ suốt ban đêm.',
      'Ban ngày tham gia thảo luận và bỏ phiếu loại bỏ kẻ nghi ngờ là Ma Sói.',
    ],
    maxQuantity: null,
  },
  {
    id: 'werewolf',
    name: 'Ma Sói',
    englishName: 'Werewolf',
    faction: 'Phe Ma Sói',
    tags: ['character', 'ultimate'],
    image: werewolfImg,
    description:
      'Mỗi đêm thức dậy cùng các Ma Sói khác để thống nhất chọn một người chơi bị loại. Ban ngày trà trộn vào dân làng.',
    abilities: [
      'Mỗi đêm thức dậy cùng bầy Sói để chọn 1 nạn nhân.',
    ],
    maxQuantity: null,
  },
  {
    id: 'seer',
    name: 'Tiên Tri',
    englishName: 'Seer',
    faction: 'Phe Dân Làng',
    tags: ['character', 'ultimate'],
    image: seerImg,
    description:
      'Mỗi đêm chọn một người chơi để Quản trò cho biết người đó thuộc phe Dân Làng hay là Ma Sói.',
    abilities: [
      'Mỗi đêm thức dậy chỉ định 1 người chơi.',
      'Quản trò ra hiệu cho biết người đó là Sói hay không phải Sói.',
    ],
    notes: [
      'Các vai như Người Hóa Sói (Lycan) có thể bị soi nhầm thành Ma Sói; Kẻ Phản Bội hoặc Pháp Sư Sói bị soi ra Dân Làng.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'witch',
    name: 'Phù Thủy',
    englishName: 'Witch',
    faction: 'Phe Dân Làng',
    tags: ['character', 'ultimate'],
    image: witchImg,
    description:
      'Sở hữu hai bình thuốc dùng một lần trong cả ván: một bình cứu người bị hại và một bình độc loại bỏ một người chơi vào ban đêm.',
    abilities: [
      'Mỗi đêm được biết ai vừa bị Ma Sói chọn và có thể dùng bình cứu (1 lần/ván).',
      'Có thể dùng bình độc để loại bỏ 1 người chơi bất kỳ vào ban đêm (1 lần/ván).',
    ],
    maxQuantity: 1,
  },
  {
    id: 'bodyguard',
    name: 'Bảo Vệ',
    englishName: 'Bodyguard',
    faction: 'Phe Dân Làng',
    tags: ['character', 'ultimate'],
    image: bodyguardImg,
    description:
      'Mỗi đêm chọn một người chơi để bảo vệ; người được chọn sẽ không thể bị loại vào đêm đó.',
    abilities: [
      'Mỗi đêm thức dậy chọn 1 người chơi để che chở.',
      'Người được bảo vệ sẽ sống sót qua các đòn tấn công ban đêm.',
    ],
    notes: [
      'Theo luật chuẩn Ultimate Werewolf, Bảo Vệ không được bảo vệ cùng một người hai đêm liên tiếp.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'hunter',
    name: 'Thợ Săn',
    englishName: 'Hunter',
    faction: 'Phe Dân Làng',
    tags: ['character'],
    image: hunterImg,
    description:
      'Sở hữu khả năng ghim mục tiêu bị động hoặc chủ động chọn người để bắn vào ban đêm.',
    abilities: [
      'Bị động: Chọn 1 người để ghim; nếu bạn chết vào ban đêm bạn sẽ kéo theo người đó chết cùng.',
      'Chủ động: Chọn người để bắn vào ban đêm. Nếu người đó là Sói thì người đó chết; nếu người đó là Dân thì cả bạn và người đó chết.',
    ],
    notes: [
      'Ban ngày nếu chết trên giàn được chọn 1 người để kéo theo.',
      'Chức năng bị động của Thợ Săn là bắt buộc.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'cupid',
    name: 'Thần Tình Yêu',
    englishName: 'Cupid',
    faction: 'Phe Dân Làng',
    tags: ['character'],
    image: cupidImg,
    description:
      'Vào đêm đầu tiên, chọn hai người chơi để liên kết với nhau. Nếu một người bị loại, người còn lại cũng bị loại theo.',
    abilities: [
      'Thức dậy duy nhất vào đêm đầu tiên.',
      'Chọn 2 người chơi (có thể gồm chính mình) trở thành cặp đôi định mệnh.',
    ],
    notes: [
      'Nếu hai người yêu nhau thuộc hai phe đối lập (Dân và Sói), hai người trở thành phe thứ 3 cần sống sót cuối cùng.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'fox',
    name: 'Cáo',
    englishName: 'Fox',
    faction: 'Phe Dân Làng',
    tags: ['character'],
    image: foxImg,
    description:
      'Mỗi đêm, Cáo chọn ba người chơi để kiểm tra xem trong nhóm đó có Ma Sói hay không.',
    abilities: [
      'Mỗi đêm, Cáo chọn ba người chơi. Nếu trong ba người chơi này có ít nhất một người là Ma Sói, thì Quản trò sẽ ra dấu cho Cáo và Cáo sẽ giữ nguyên năng lực của mình.',
      'Nếu không có Ma Sói nào trong vùng được soi, Cáo sẽ mất đi năng lực.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'bear-tamer',
    name: 'Gấu',
    englishName: 'Bear Tamer',
    faction: 'Phe Dân Làng',
    tags: ['character'],
    image: bearTamerImg,
    description:
      'Gấu thuộc phe Dân Làng. Mỗi đêm Gấu ngửi mùi hai người ngồi bên cạnh xem có phải Ma Sói hay không.',
    abilities: [
      'Nếu một trong hai người bên cạnh Gấu là Ma Sói, Quản trò sẽ thông báo Gấu Nguy hiểm hoặc An toàn cho cả làng vào sáng hôm sau.',
    ],
    notes: [
      'Gấu ngồi cạnh Kẻ Bị Nguyền chưa thành Ma Sói sẽ được báo là An toàn.',
      'Gấu chết làng luôn báo An toàn.',
      'Gấu bị nguyền luôn báo Nguy hiểm.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'mad-bomber',
    name: 'Kẻ Đánh Bom',
    englishName: 'Mad Bomber',
    faction: 'Phe Dân Làng',
    tags: ['character'],
    image: madBomberImg,
    description:
      'Nếu Kẻ Đánh Bom bị loại, hai người chơi bên trái và phải của người chơi này sẽ cùng bị loại (không tính những người chơi đã bị loại rồi).',
    abilities: [
      'Khi bị loại, kéo theo hai người chơi còn sống ngồi ngay bên trái và bên phải cùng bị loại.',
    ],
    notes: [
      'Nếu game có Già Làng mà Già Làng chết thì Kẻ Đánh Bom sẽ không được thực hiện chức năng của mình.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'elder',
    name: 'Già Làng',
    englishName: 'Elder',
    faction: 'Phe Dân Làng',
    tags: ['character'],
    image: elderImg,
    description:
      'Già Làng có khả năng sống sót sau lần tấn công đầu tiên của Ma Sói. Nếu Già Làng bị giết, tất cả các nhân vật thuộc phe Dân Làng sẽ mất đi năng lực đặc biệt của mình.',
    abilities: [
      'Ma Sói phải tấn công Già Làng hai lần thành công mới có thể loại được ông.',
    ],
    notes: [
      'Nếu Già Làng bị dân làng biểu quyết treo cổ, Thợ Săn bắn hoặc Phù Thủy dùng thuốc độc vẫn sẽ chết như thường.',
      'Già Làng bị chết cả làng mất hết chức năng.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'revealer',
    name: 'Tiết Lộ',
    englishName: 'Revealer',
    faction: 'Phe Dân Làng',
    tags: ['ultimate'],
    image: revealerImg,
    description:
      'Mỗi đêm, Tiết Lộ tỉnh dậy và có thể chỉ vào một người chơi. Nếu người chơi đó là Ma Sói thì người đó bị loại; nếu không, Tiết Lộ sẽ bị loại.',
    abilities: [
      'Mỗi đêm tỉnh dậy và có thể chỉ vào một người chơi.',
      'Nếu người chơi đó là Ma Sói, người đó sẽ bị loại; nếu không, Tiết Lộ sẽ bị loại.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'insomniac',
    name: 'Kẻ Mất Ngủ',
    englishName: 'Insomniac',
    faction: 'Phe Dân Làng',
    tags: ['ultimate'],
    image: insomniacImg,
    description:
      'Mỗi đêm thức dậy để biết ít nhất 1 trong 2 người ngồi cạnh mình có thực hiện hành động vào ban đêm hay không.',
    abilities: [
      'Mỗi đêm, Quản trò cho bạn biết ít nhất 1 trong 2 người ngồi bên cạnh (không tính người đã bị loại) có thực hiện hành động ban đêm hay không.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'mentalist',
    name: 'Tâm Linh',
    englishName: 'Mentalist',
    faction: 'Phe Dân Làng',
    tags: ['ultimate'],
    image: mentalistImg,
    description:
      'Thuộc phe Dân Làng. Mỗi đêm, Tâm Linh tỉnh dậy và chỉ định hai người chơi. Quản trò sẽ cho biết hai người chơi này có cùng phe với nhau hay không.',
    abilities: [
      'Mỗi đêm tỉnh dậy và chỉ định hai người chơi.',
      'Quản trò cho biết hai người chơi này có cùng phe với nhau hay không.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'wolf-cub',
    name: 'Sói Con',
    englishName: 'Wolf Cub',
    faction: 'Phe Ma Sói',
    tags: ['character', 'ultimate'],
    image: wolfCubImg,
    description:
      'Thức dậy cùng bầy Sói mỗi đêm. Nếu Sói Con bị loại, đêm tiếp theo đàn Sói được phép loại bỏ hai người chơi.',
    abilities: [
      'Thức dậy đi săn cùng các Ma Sói khác.',
      'Khi Sói Con bị loại, bầy Sói nổi giận và cắn 2 nạn nhân vào đêm kế tiếp.',
    ],
    notes: [
      'Là biến thể Ma Sói đặc biệt, chỉ được chọn tối đa 1 lá.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'alpha-wolf',
    name: 'Sói Đầu Đàn (Nguyền)',
    englishName: 'Alpha Wolf',
    faction: 'Phe Ma Sói',
    tags: ['ultimate'],
    image: alphaWolfImg,
    description:
      'Thuộc phe Sói. Một lần trong trò chơi, sau cái chết của một Sói khác vào ban ngày, vào đêm tiếp theo Sói Alpha có thể biến mục tiêu của phe Sói thành Sói thay vì bị loại.',
    abilities: [
      'Một lần trong trò chơi, sau khi một Ma Sói khác bị loại vào ban ngày, vào đêm tiếp theo có thể biến mục tiêu của phe Sói thành Sói thay vì giết.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'wolf-man',
    name: 'Sói Người',
    englishName: 'Wolf Man',
    faction: 'Phe Ma Sói',
    tags: ['ultimate'],
    image: wolfManImg,
    description:
      'Thuộc phe Ma Sói, thức dậy mở mắt cùng phe Sói mỗi đêm. Khi bị Tiên Tri soi sẽ hiện ra là Dân Làng.',
    abilities: [
      'Mỗi đêm thức dậy mở mắt cùng phe Ma Sói.',
      'Khi bị Tiên Tri soi sẽ hiện ra là Dân Làng.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'apprentice-seer',
    name: 'Tiên Tri Tập Sự',
    englishName: 'Apprentice Seer',
    faction: 'Phe Dân Làng',
    tags: [],
    image: apprenticeSeerImg,
    description:
      'Nếu Tiên Tri bị loại, Tiên Tri Tập Sự sẽ kế nhiệm và bắt đầu thức dậy mỗi đêm để soi Ma Sói.',
    abilities: [
      'Ngủ cho đến khi Tiên Tri chính bị loại.',
      'Trở thành Tiên Tri mới từ đêm sau khi Tiên Tri chính chết.',
    ],
    notes: [
      'Chỉ phát huy khi trong ván có Tiên Tri.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'aura-seer',
    name: 'Tiên Tri Hào Quang',
    englishName: 'Aura Seer',
    faction: 'Phe Dân Làng',
    tags: [],
    image: auraSeerImg,
    description:
      'Mỗi đêm chọn một người chơi để kiểm tra xem người đó có phải là vai đặc biệt (không phải Dân Làng thường và không phải Ma Sói thường) hay không.',
    abilities: [
      'Mỗi đêm thức dậy chọn 1 người chơi.',
      'Biết được người đó có sở hữu chức năng đặc biệt hay không.',
    ],
    notes: [
      'Không phân biệt được vai đặc biệt đó thuộc phe Dân, phe Sói hay Phe Thứ 3.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'mason',
    name: 'Sinh Đôi',
    englishName: 'Mason',
    faction: 'Phe Dân Làng',
    tags: [],
    image: masonImg,
    description:
      'Đêm đầu tiên thức dậy để nhận diện người Sinh Đôi còn lại cùng phe Dân Làng.',
    abilities: [
      'Thức dậy đêm đầu tiên để xác nhận đồng minh Sinh Đôi.',
      'Không được tự tiết lộ hoặc ám chỉ vai trò Sinh Đôi theo luật gắt.',
    ],
    maxQuantity: 2,
    quantityStep: 2,
  },
  {
    id: 'mayor',
    name: 'Thị Trưởng',
    englishName: 'Mayor',
    faction: 'Phe Dân Làng',
    tags: [],
    image: mayorImg,
    description:
      'Lá phiếu biểu quyết của Thị Trưởng vào ban ngày được tính bằng hai phiếu.',
    abilities: [
      'Phiếu bầu treo cổ vào ban ngày có giá trị gấp đôi (2 phiếu).',
    ],
    maxQuantity: 1,
  },
  {
    id: 'prince',
    name: 'Hoàng Tử',
    englishName: 'Prince',
    faction: 'Phe Dân Làng',
    tags: ['character', 'ultimate'],
    image: princeImg,
    description:
      'Nếu bị dân làng bỏ phiếu treo cổ vào ban ngày, Hoàng Tử lật mở danh tính của mình và được miễn bị loại.',
    abilities: [
      'Miễn nhiễm với một lần bị bỏ phiếu treo cổ ban ngày.',
      'Khi bị bỏ phiếu loại, lật thẻ bài để chứng minh và tiếp tục ở lại ván.',
    ],
    notes: [
      'Vẫn có thể bị loại vào ban đêm bởi Ma Sói hoặc các năng lực khác.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'priest',
    name: 'Thầy Tu',
    englishName: 'Priest',
    faction: 'Phe Dân Làng',
    tags: ['character', 'ultimate'],
    image: priestImg,
    description:
      'Một đêm duy nhất trong ván, chọn một người chơi để ban phước bảo vệ; người đó không thể bị loại vào ban đêm.',
    abilities: [
      'Duy nhất 1 lần mỗi ván, chọn 1 người được bảo vệ vào ban đêm.',
      'Hiệu lực bảo vệ kéo dài cho đêm được chọn (hoặc theo quy ước Quản trò cho tới khi bị nhắm).',
    ],
    notes: [
      'Vẫn có thể bị loại bởi bỏ phiếu ban ngày.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'pi',
    name: 'Thám Tử',
    englishName: 'P.I.',
    faction: 'Phe Dân Làng',
    tags: [],
    image: piImg,
    description:
      'Một đêm duy nhất trong ván, chọn một người chơi để biết người đó hoặc một trong hai người ngồi cạnh có phải là Ma Sói hay không.',
    abilities: [
      'Duy nhất 1 lần mỗi ván, thức dậy chỉ định 1 người chơi.',
      'Quản trò báo có hoặc không có Ma Sói trong nhóm 3 người (người đó và 2 người ngồi kế bên).',
    ],
    maxQuantity: 1,
  },
  {
    id: 'diseased',
    name: 'Người Bệnh',
    englishName: 'Diseased',
    faction: 'Phe Dân Làng',
    tags: ['character'],
    image: diseasedImg,
    description:
      'Nếu bị Ma Sói loại vào ban đêm, bầy Ma Sói sẽ bị lây bệnh và không thể loại ai vào đêm tiếp theo.',
    abilities: [
      'Khi bị Ma Sói cắn, vô hiệu hóa lượt cắn của Ma Sói ở đêm kế tiếp.',
    ],
    notes: [
      'Không kích hoạt nếu bị loại bởi treo cổ ban ngày hoặc bởi vai khác.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'lycan',
    name: 'Người Hóa Sói',
    englishName: 'Lycan',
    faction: 'Phe Dân Làng',
    tags: ['ultimate'],
    image: lycanImg,
    description:
      'Thuộc phe Dân Làng, nhưng khi bị Tiên Tri soi sẽ hiện ra là Ma Sói.',
    abilities: [
      'Chiến đấu và thắng cùng phe Dân Làng.',
      'Bị Tiên Tri nhận diện nhầm là Ma Sói.',
    ],
    notes: [
      'Không thức dậy cùng bầy Ma Sói vào ban đêm.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'ghost',
    name: 'Con Ma',
    englishName: 'Ghost',
    faction: 'Phe Dân Làng',
    tags: [],
    image: ghostImg,
    description:
      'Bị loại ngay từ đêm đầu tiên. Mỗi ngày tiếp theo có thể giao tiếp với người chơi khác bằng từng chữ cái đơn lẻ.',
    abilities: [
      'Bị loại vào đêm đầu tiên của ván chơi.',
      'Mỗi ngày được viết hoặc ra hiệu từng chữ cái đơn lẻ để gợi ý cho dân làng.',
    ],
    notes: [
      'Không được viết trực tiếp tên người chơi hoặc viết tắt tên.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'old-hag',
    name: 'Phù Thủy Già',
    englishName: 'Old Hag',
    faction: 'Phe Dân Làng',
    tags: [],
    image: oldHagImg,
    description:
      'Mỗi đêm chọn một người chơi phải rời khỏi làng vào ngày hôm sau (không được thảo luận hay biểu quyết).',
    abilities: [
      'Mỗi đêm thức dậy chỉ định 1 người chơi.',
      'Người bị chọn bị trục xuất tạm thời suốt ngày hôm sau.',
    ],
    notes: [
      'Thường không được chọn cùng một người hai đêm liên tiếp.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'pacifist',
    name: 'Người Yêu Hòa Bình',
    englishName: 'Pacifist',
    faction: 'Phe Dân Làng',
    tags: [],
    image: pacifistImg,
    description:
      'Luôn phải bỏ phiếu tha mạng (không bỏ phiếu loại bỏ) trong các cuộc biểu quyết ban ngày.',
    abilities: [
      'Bắt buộc bỏ phiếu cho người chơi được sống trong mọi lượt biểu quyết.',
    ],
    notes: [
      'Nếu vi phạm quy tắc bỏ phiếu theo luật bàn có thể bị xử phạt.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'spellcaster',
    name: 'Người Phù Phép',
    englishName: 'Spellcaster',
    faction: 'Phe Dân Làng',
    tags: ['character'],
    image: spellcasterImg,
    description:
      'Mỗi đêm chọn một người chơi khiến người đó không được phép phát biểu trong ngày hôm sau.',
    abilities: [
      'Mỗi đêm thức dậy chọn 1 người bị khóa miệng.',
      'Người bị chọn phải giữ im lặng suốt ngày kế tiếp.',
    ],
    notes: [
      'Người bị câm vẫn được tham gia giơ tay biểu quyết.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'tough-guy',
    name: 'Người Cứng Cỏi',
    englishName: 'Tough Guy',
    faction: 'Phe Dân Làng',
    tags: ['ultimate'],
    image: toughGuyImg,
    description:
      'Nếu bị Ma Sói tấn công, Người Cứng Cỏi chưa bị loại ngay mà chỉ chết vào đêm tiếp theo.',
    abilities: [
      'Sống sót thêm một ngày trọn vẹn sau khi bị Ma Sói cắn.',
      'Chính thức bị loại vào đêm kế tiếp.',
    ],
    notes: [
      'Vẫn chết ngay nếu bị treo cổ vào ban ngày.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'troublemaker',
    name: 'Kẻ Phá Rối',
    englishName: 'Troublemaker',
    faction: 'Phe Dân Làng',
    tags: ['character', 'ultimate'],
    image: troublemakerImg,
    description:
      'Một đêm duy nhất trong ván, kích hoạt gây rối khiến ngày hôm sau làng phải thực hiện hai lượt biểu quyết loại người.',
    abilities: [
      'Dùng 1 lần/ván vào ban đêm để gọi 2 lượt treo cổ vào ngày kế tiếp.',
    ],
    notes: [
      'Tạo áp lực lớn để tăng tốc độ loại người vào ban ngày.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'village-idiot',
    name: 'Thằng Ngốc',
    englishName: 'Village Idiot',
    faction: 'Phe Dân Làng',
    tags: [],
    image: villageIdiotImg,
    description:
      'Luôn phải bỏ phiếu tán thành việc loại bỏ người chơi khác trong mọi cuộc biểu quyết.',
    abilities: [
      'Bắt buộc giơ tay bỏ phiếu loại người bị nghi ngờ ở mọi vòng biểu quyết.',
    ],
    notes: [
      'Đối lập với Người Yêu Hòa Bình (Pacifist).',
    ],
    maxQuantity: 1,
  },
  {
    id: 'virginia-woolf',
    name: 'Virginia Woolf',
    englishName: 'Virginia Woolf',
    faction: 'Phe Dân Làng',
    tags: [],
    image: virginiaWoolfImg,
    description:
      'Đêm đầu tiên chọn một người chơi trở thành người sợ bạn. Nếu Virginia Woolf bị loại, người chơi đó cũng bị loại theo.',
    abilities: [
      'Đêm đầu chọn 1 người bị ràng buộc nỗi sợ.',
      'Khi bạn chết, người được chọn cũng lập tức bị loại.',
    ],
    notes: [
      'Quản trò thường báo cho người bị chọn biết họ đang sợ Virginia Woolf.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'big-bad-wolf',
    name: 'Sói Đại Ca',
    englishName: 'Big Bad Wolf',
    faction: 'Phe Ma Sói',
    tags: [],
    image: bigBadWolfImg,
    description:
      'Thức dậy cùng các Ma Sói khác. Khi Sói Đại Ca còn trong ván, bầy Sói có thể loại bỏ hai người chơi ngồi cạnh nhau trong đêm.',
    abilities: [
      'Thức dậy săn mồi cùng bầy Ma Sói.',
      'Cho phép bầy Sói chọn 2 nạn nhân ngồi liền kề nhau khi Sói Đại Ca còn sống.',
    ],
    notes: [
      'Đêm đầu Quản trò có thể gọi riêng để xác nhận ai là Sói Đại Ca.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'dire-wolf',
    name: 'Sói Tuyết',
    englishName: 'Dire Wolf',
    faction: 'Phe Ma Sói',
    tags: [],
    image: direWolfImg,
    description:
      'Thức dậy cùng Ma Sói mỗi đêm. Đêm đầu chọn một người chơi làm bạn đồng hành; nếu người đó bị loại, Sói Tuyết cũng bị loại.',
    abilities: [
      'Thức dậy cùng bầy Sói mỗi đêm.',
      'Đêm đầu chọn 1 người làm bạn đồng hành; gắn kết sinh tử một chiều với người đó.',
    ],
    notes: [
      'Nếu Sói Tuyết chết trước, bạn đồng hành không bị chết theo.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'fang-face',
    name: 'Nanh Sói',
    englishName: 'Fang Face',
    faction: 'Phe Ma Sói',
    tags: [],
    image: fangFaceImg,
    description:
      'Đêm đầu thức dậy cùng các Ma Sói khác. Từ các đêm sau không thức dậy cùng họ chừng nào vẫn còn Ma Sói khác sống sót.',
    abilities: [
      'Chỉ thức dậy cùng bầy Sói vào đêm đầu tiên để nhận mặt.',
      'Các đêm sau ngủ yên (không bị lộ khi ngủ cùng Sói khác) cho đến khi các Sói kia chết hết.',
    ],
    notes: [
      'Khi trở thành con Sói duy nhất còn lại, thức dậy đi săn như bình thường.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'fruit-brute',
    name: 'Sói Ăn Chay',
    englishName: 'Fruit Brute',
    faction: 'Phe Ma Sói',
    tags: [],
    image: fruitBruteImg,
    description:
      'Mỗi đêm thức dậy cùng các Ma Sói khác. Nếu trở thành Ma Sói cuối cùng còn lại trong ván, bạn không được phép loại bỏ người chơi vào ban đêm.',
    abilities: [
      'Tham gia thảo luận ban đêm cùng bầy Ma Sói.',
      'Mất khả năng giết người vào ban đêm nếu là con Sói cuối cùng còn sống.',
    ],
    notes: [
      'Vẫn phải cố gắng thuyết phục dân làng loại nhau vào ban ngày để thắng.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'wolverine',
    name: 'Chó Sói',
    englishName: 'Wolverine',
    faction: 'Phe Ma Sói',
    tags: [],
    image: wolverineImg,
    description:
      'Mỗi đêm thức dậy cùng các Ma Sói khác. Nếu bạn là Ma Sói ngồi gần nạn nhân nhất, mọi người sẽ nghe thấy một tiếng kim loại va chạm.',
    abilities: [
      'Thức dậy săn mồi cùng bầy Ma Sói mỗi đêm.',
      'Phát ra manh mối âm thanh kim loại nếu là con Sói ngồi gần nạn nhân bị cắn nhất.',
    ],
    notes: [
      'Tạo manh mối vị trí cho dân làng suy luận.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'lone-wolf',
    name: 'Sói Cô Đơn',
    englishName: 'Lone Wolf',
    faction: 'Phe Ma Sói',
    tags: [],
    image: loneWolfImg,
    description:
      'Mỗi đêm thức dậy cùng các Ma Sói khác, nhưng bạn chỉ thắng nếu là người chơi cuối cùng còn sống trong trò chơi.',
    abilities: [
      'Thức dậy cùng bầy Sói mỗi đêm.',
      'Điều kiện thắng cá nhân: phải là người sống sót duy nhất đến cuối game.',
    ],
    notes: [
      'Dù đứng cùng bầy Sói nhưng lợi ích cuối cùng xung đột với cả Sói khác.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'minion',
    name: 'Kẻ Phản Bội',
    englishName: 'Minion',
    faction: 'Phe Ma Sói',
    tags: ['ultimate'],
    image: minionImg,
    description:
      'Biết danh tính của các Ma Sói nhưng không thức dậy cùng họ vào ban đêm. Thuộc phe Ma Sói.',
    abilities: [
      'Đêm đầu tiên được Quản trò chỉ cho biết ai là Ma Sói.',
      'Bảo vệ và đánh lạc hướng giúp phe Ma Sói chiến thắng.',
    ],
    notes: [
      'Tiên Tri soi vào Kẻ Phản Bội sẽ ra phe Dân Làng.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'sorceress',
    name: 'Pháp Sư Sói',
    englishName: 'Sorceress',
    faction: 'Phe Ma Sói',
    tags: ['character'],
    image: sorceressImg,
    description:
      'Mỗi đêm thức dậy cùng Sói. Thuộc phe Ma Sói để tìm kiếm dân làng có chức năng.',
    abilities: [
      'Pháp Sư Sói được soi giới hạn số lần trong 1 ván.',
      'Người chơi được Pháp Sư Sói chọn sẽ được công bố chức năng vào ban ngày, tuy nhiên sẽ không tiết lộ người đó là ai.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'cursed',
    name: 'Kẻ Bị Nguyền Rủa',
    englishName: 'Cursed',
    faction: 'Đổi Phe',
    tags: ['character', 'ultimate'],
    image: cursedImg,
    description:
      'Ban đầu thuộc phe Dân Làng, nhưng nếu bị Ma Sói nhắm loại vào ban đêm thì sẽ không chết mà hóa thành Ma Sói.',
    abilities: [
      'Khởi đầu là Dân Làng và được Tiên Tri soi ra Dân Làng.',
      'Khi bị Ma Sói cắn, chuyển sang phe Ma Sói từ đêm tiếp theo.',
    ],
    notes: [
      'Sau khi hóa Sói sẽ bị Tiên Tri soi ra Ma Sói và thức dậy cùng bầy Sói.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'doppelganger',
    name: 'Nhân Bản',
    englishName: 'Doppelgänger',
    faction: 'Đổi Phe',
    tags: ['character'],
    image: doppelgangerImg,
    description:
      'Đêm đầu tiên chọn một người chơi. Khi người chơi đó bị loại, bạn sẽ kế thừa chính xác vai trò và phe của người đó.',
    abilities: [
      'Đêm đầu chọn 1 mục tiêu để sao chép.',
      'Nhận vai trò và điều kiện thắng của mục tiêu ngay khi mục tiêu bị loại.',
    ],
    notes: [
      'Trước khi mục tiêu chết, Nhân Bản tạm tính theo phe Dân Làng.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'drunk',
    name: 'Kẻ Say Rượu',
    englishName: 'Drunk',
    faction: 'Đổi Phe',
    tags: [],
    image: drunkImg,
    description:
      'Là Dân Làng cho đến đêm thứ 3, khi tỉnh rượu bạn mới biết vai trò thực sự của mình từ Quản trò.',
    abilities: [
      'Hai đêm đầu hoạt động như Dân Làng thường.',
      'Đêm thứ 3 thức dậy nhận vai trò thật từ bộ bài dự phòng của Quản trò.',
    ],
    notes: [
      'Tiên Tri soi Kẻ Say Rượu trước khi tỉnh rượu sẽ ra Dân Làng.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'tanner',
    name: 'Kẻ Chán Đời',
    englishName: 'Tanner',
    faction: 'Phe Thứ 3',
    tags: ['character'],
    image: tannerImg,
    description:
      'Chán ghét cuộc sống hiện tại; bạn giành chiến thắng ngay khi bị loại khỏi trò chơi.',
    abilities: [
      'Thắng cuộc nếu bị loại khỏi bàn chơi (thường là bị dân làng treo cổ hoặc bị loại theo luật bàn).',
    ],
    notes: [
      'Không thuộc phe Dân Làng cũng không thuộc phe Ma Sói.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'cult-leader',
    name: 'Trưởng Giáo Phái',
    englishName: 'Cult Leader',
    faction: 'Phe Thứ 3',
    tags: ['character'],
    image: cultLeaderImg,
    description:
      'Mỗi đêm chọn một người chơi gia nhập giáo phái của bạn. Nếu toàn bộ người chơi còn lại đều thuộc giáo phái, bạn thắng.',
    abilities: [
      'Mỗi đêm kết nạp 1 người chơi còn sống vào giáo phái.',
      'Chiến thắng độc lập khi tất cả người chơi còn sống đều là tín đồ.',
    ],
    notes: [
      'Người được kết nạp vẫn giữ nguyên vai trò và phe gốc của họ.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'hoodlum',
    name: 'Du Côn',
    englishName: 'Hoodlum',
    faction: 'Phe Thứ 3',
    tags: [],
    image: hoodlumImg,
    description:
      'Chọn hai người chơi vào đêm đầu tiên. Để thắng, cả hai người đó phải bị loại và bạn phải còn sống đến cuối ván.',
    abilities: [
      'Đêm đầu chỉ định 2 mục tiêu bí mật.',
      'Thắng nếu 2 mục tiêu chết và Du Côn sống sót đến khi kết thúc ván.',
    ],
    notes: [
      'Có thể đồng thắng cùng các điều kiện thắng khác tùy luật bàn.',
    ],
    maxQuantity: 1,
  },
  {
    id: 'vampire',
    name: 'Ma Cà Rồng',
    englishName: 'Vampire',
    faction: 'Phe Thứ 3',
    tags: ['character'],
    image: vampireImg,
    description:
      'Mỗi đêm chọn một người chơi. Nạn nhân đó sẽ bị loại vào ngày hôm sau ngay khi có bất kỳ người chơi nào nhận đủ 2 phiếu tố cáo.',
    abilities: [
      'Mỗi đêm thức dậy chọn 1 nạn nhân để đánh dấu.',
      'Nạn nhân bị loại vào ban ngày khi có người nhận lời buộc tội thứ 2.',
    ],
    notes: [
      'Theo luật chuẩn, Ma Cà Rồng không bị Ma Sói giết vào ban đêm và là phe độc lập.',
    ],
    maxQuantity: 1,
  },
];

export const ROLE_BY_ID: Record<string, Role> = Object.fromEntries(
  ROLES.map((role) => [role.id, role]),
);

export function createDefaultQuantities(): RoleQuantities {
  const quantities: RoleQuantities = {};
  for (const role of ROLES) {
    quantities[role.id] = 0;
  }
  quantities.villager = 4;
  quantities.werewolf = 2;
  quantities.seer = 1;
  quantities.witch = 1;
  return quantities;
}
