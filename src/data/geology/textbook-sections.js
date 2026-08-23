const chapterNames=['绪论','地球','地壳的物质组成','生命演化与地质年代','地质作用概述','构造运动','地震作用','岩浆作用','变质作用','风化作用','地面流水地质作用','地下水的地质作用','冰川的地质作用','海洋地质作用','湖泊和沼泽的地质作用','风的地质作用','重力地质作用','地球科学与人类活动'];
const sectionSets=[
['地质学的研究对象','地质学的研究方法','地质学的发展与分支'],['地球的宇宙环境','地球的形状与物理性质','地球的圈层结构'],['矿物','岩浆岩','沉积岩','变质岩','三大类岩石的转化'],['地质年代','生命演化','地层与地质年代表'],['内力地质作用','外力地质作用','地质作用的动力与结果'],['构造运动概述','褶皱构造','断裂构造','板块构造学说'],['地震的基本特征和概念','地震分类','地震的成因','地震作用阶段划分','地震灾害','地震活动规律','地震预报和预防'],['岩浆及岩浆作用的概念','火山作用','岩浆侵入作用','岩浆的形成和演化','岩浆作用与地质构造','岩浆作用与矿产资源'],['变质作用的概念','变质作用的因素','变质作用的类型','变质岩的特征','变质作用与地质构造','变质作用与矿产资源'],['风化作用的概念','物理风化作用','化学风化作用','生物风化作用','风化作用的影响因素','风化壳','风化作用与地质环境及矿产资源'],['地面流水概述','片流地质作用','洪流地质作用','河流地质作用','流水地质作用与人类活动'],['地下水概述','地下水的类型','地下水的运动','地下水的地质作用','岩溶作用与岩溶地貌','地下水资源及其开发利用','地下水地质作用与工程建设'],['冰川及其类型','冰川的运动','冰川的侵蚀作用','冰川的搬运作用','冰川的沉积作用','冰川地貌','冰川作用与全球环境变化'],['海洋地质作用概述','海水的运动','海岸地质作用','海底地质作用','海洋沉积物','海底地貌','海洋资源'],['湖泊概述','湖泊的形成与分类','湖泊的地质作用','湖泊沉积物','沼泽的形成与地质作用','湖泊、沼泽与资源环境'],['风的地质作用概述','风的侵蚀作用','风的搬运作用','风的沉积作用','风成地貌','荒漠化及其防治'],['重力地质作用概述','崩塌作用','滑坡作用','泥石流作用','重力地质作用的形成条件','重力地质灾害的防治'],['地球资源的利用和保护','地球环境变化的影响','人与自然协调发展','地质学发展的趋势']
];
const slugs=['introduction','earth','crust-materials','geological-time','geologic-processes','tectonics','earthquake','magmatism','metamorphism','weathering','fluvial','groundwater','glacier','ocean','lake-wetland','aeolian','gravity','human-activity'];
const modes=['earth-structure','earth-structure','mineral','deep-time','energy-flow','tectonic','seismic','volcanic','metamorphic','weathering','fluvial','groundwater','glacial','coastal','lake-wetland','aeolian','slope-hazard','human-geology'];
const roman=['一','二','三','四','五','六','七','八','九','十','十一','十二','十三','十四','十五','十六','十七','十八'];
const slugify=(s)=>s.replace(/[（）()、，。]/g,'').replace(/作用/g,'-process').replace(/的/g,'-').replace(/和/g,'-').replace(/与/g,'-').replace(/[^\w\u4e00-\u9fff-]+/g,'-').replace(/-+/g,'-').replace(/^-|-$/g,'').toLowerCase();
const activityCopy={
'earth-structure':['圈层剖面实验','拖动深度，观察地球内部的物态、密度与地震波证据。','深度','证据强度'],
mineral:['矿物鉴定实验','用刻划、解理和晶体形态比较矿物，建立可观察的鉴定线索。','刻划强度','观察时间'],
'deep-time':['深时轴实验','压缩46亿年，观察生命事件如何在地层中留下连续记录。','时间位置','生命事件'],
'energy-flow':['地质能量实验','比较内能与外能，观察构造、风化、流水等过程的能量来源。','内能比例','作用时间'],
tectonic:['岩层形变实验','逐步增加应力，观察水平岩层由褶皱过渡到断层。','应力','应变'],
seismic:['地震波实验','改变震源深度，比较P波和S波到达台站的先后与传播路径。','震源深度','波速'],
volcanic:['火山喷发实验','调节黏度与挥发分，比较熔岩流和爆炸式喷发。','岩浆黏度','挥发分'],
metamorphic:['变质作用实验','改变温度、压力和流体条件，观察原岩结构如何重新排列。','温度压力','作用时间'],
weathering:['风化速率实验','比较冻融、溶解、氧化和生物作用对岩体的不同影响。','风化强度','暴露时间'],
fluvial:['河流地貌实验','改变流速与坡度，观察侵蚀、搬运、曲流和沉积。','流速','坡度'],
groundwater:['地下水实验','观察补给、抽水和含水层结构共同决定的水位变化。','抽水量','补给量'],
glacial:['冰川地貌实验','调节冰川速度，观察刨蚀、搬运、冰碛和U形谷形成。','冰川速度','冰期时间'],
coastal:['海岸动力实验','改变波浪能量与入射方向，观察海岸线侵蚀和沉积迁移。','波浪能量','入射角'],
'lake-wetland':['湖泊沉积实验','调节水位和植物输入，观察湖泊沉积与沼泽成煤环境。','水位','植物输入'],
aeolian:['风沙迁移实验','改变风速与颗粒粒径，观察跃移、风积和沙丘迁移。','风速','颗粒粒径'],
'slope-hazard':['斜坡稳定实验','改变坡度、含水量和植被覆盖，比较崩塌、滑坡与泥石流风险。','坡度','含水量'],
'human-geology':['人类活动实验','平衡抽水、采矿和回灌，观察资源利用带来的沉降与环境代价。','开采量','回灌量']};
const activityFor=(mode,title)=>{const copy=activityCopy[mode]||['地质过程实验','通过可调参数观察物质、能量与时间如何塑造地质形态。','过程强度','作用时间'];return{mode,title:`${title} · ${copy[0]}`,summary:copy[1],controls:[{id:'intensity',label:copy[2],unit:'%',min:0,max:100,value:50},{id:'time',label:copy[3],unit:'%',min:0,max:100,value:50}],steps:[`观察${title}的初始状态和地质证据。`,`让${copy[0]}展开，识别物质与能量的变化。`,`改变${copy[2]}和${copy[3]}，比较不同结果。`,`用形态、数据和教材概念解释实验结果。`]}};
export const chapters=chapterNames.map((title,i)=>{const chapter=`${String(i+1).padStart(2,'0')}-${slugs[i]}`;const sections=sectionSets[i].map((title,j)=>({chapter,chapterTitle:title,chapterNumber:i+1,sectionNumber:j+1,sectionTitle:title,slug:`${String(j+1).padStart(2,'0')}-${slugify(title)}`,summary:`本节介绍${title}的基本概念、形成条件及其在地质演化中的表现。`,keyPoints:[`${title}的基本概念与识别特征`,`控制过程的主要因素`,`地质活动留下的形态证据`],activity:activityFor(modes[i],title),conclusion:`${title}是地质过程、物质运动和时间共同作用的结果。`,related:sectionSets[i].slice(Math.max(0,j-1),j+2)}));return{chapter,number:i+1,numberText:roman[i],title:`第${roman[i]}章 ${title}`,shortTitle:title,mode:modes[i],sections}});
export const sections=chapters.flatMap(c=>c.sections);
export const getChapter=(id)=>chapters.find(c=>c.chapter===id);
export const getSection=(chapter,slug)=>sections.find(s=>s.chapter===chapter&&s.slug===slug);
export const allSectionPaths=sections.map(s=>({params:{chapter:s.chapter,slug:s.slug}}));
