const animals = [
    {
        id: "lion", name: "African lion", scientific: "Panthera leo", type: "mammal",
        className: "Mammal · Cat family", classification: "Mammalia · Carnivora · Felidae",
        range: "Kenya and much of sub-Saharan Africa; open savannas, grasslands, and scrub.",
        diet: "Meat. Lions hunt hoofed animals and may also scavenge.",
        appearance: "A tawny cat with a long, tufted tail. Adult males usually grow a mane.",
        behaviour: "Lives in family groups called prides. Lionesses often hunt together.",
        reproduction: "After about 3.5 months, a female usually gives birth to a small litter of cubs.",
        status: "Vulnerable", statusAssessmentDate: "20 June 2014", statusPublicationYear: "2016",
        iucnUrl: "https://www.iucnredlist.org/species/15951/115130419", kenya: true,
        description: "A social big cat whose roars carry across the savanna.",
        facts: [
            "Lions are the only big cats that usually live in stable family groups.",
            "A lion’s roar can help pride members keep in touch across a wide territory.",
            "Cubs are born with spots that often fade as they grow."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/020_The_lion_king_Snyggve_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg/960px-020_The_lion_king_Snyggve_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "African lion walking in the Serengeti",
        photoBy: "Giles Laurent", license: "CC BY-SA 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:020_The_lion_king_Snyggve_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg"
    },
    {
        id: "elephant", name: "African bush elephant", scientific: "Loxodonta africana", type: "mammal",
        className: "Mammal · Elephant family", classification: "Mammalia · Proboscidea · Elephantidae",
        range: "Kenya and sub-Saharan Africa; savannas, forests, and woodlands.",
        diet: "Plants. It eats grasses, leaves, bark, roots, and fruit.",
        appearance: "The largest land animal, with broad ears, long tusks in many adults, and a flexible trunk.",
        behaviour: "Females and young live in family groups led by an older female. Adult males often travel alone.",
        reproduction: "A pregnancy lasts about 22 months and usually produces one calf.",
        status: "Endangered", statusYear: "2021", kenya: true,
        description: "A remarkable giant with a versatile trunk and close family bonds.",
        facts: [
            "An elephant’s trunk combines its nose and upper lip and has no bones.",
            "Elephants can send low rumbles through the ground that other elephants sense through their feet.",
            "The large ears help elephants release body heat."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/178_Male_African_bush_elephant_in_Etosha_National_Park_Photo_by_Giles_Laurent.jpg/960px-178_Male_African_bush_elephant_in_Etosha_National_Park_Photo_by_Giles_Laurent.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "African bush elephant in Etosha National Park",
        photoBy: "Giles Laurent", license: "CC BY-SA 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:178_Male_African_bush_elephant_in_Etosha_National_Park_Photo_by_Giles_Laurent.jpg"
    },
    {
        id: "black-rhino", name: "Black rhinoceros", scientific: "Diceros bicornis", type: "mammal",
        className: "Mammal · Rhino family", classification: "Mammalia · Perissodactyla · Rhinocerotidae",
        range: "Small, separated populations in Kenya and eastern and southern Africa; savanna and scrub.",
        diet: "Leaves, twigs, and shoots browsed from shrubs and trees.",
        appearance: "A thick-skinned browser with two horns and a pointed, hooked upper lip.",
        behaviour: "Usually solitary. It uses scent marks and dung piles to leave messages.",
        reproduction: "A female usually has one calf after a pregnancy of about 15 months.",
        status: "Critically Endangered", statusYear: "2020", kenya: true,
        description: "A powerful browser with a wonderfully useful hooked lip.",
        facts: [
            "Its pointed upper lip helps it pluck leaves and twigs from shrubs.",
            "Rhino horn is made of keratin, the same material as human hair and fingernails.",
            "A calf may stay with its mother for more than a year before becoming independent."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Black_Rhino_at_Working_with_Wildlife.jpg/960px-Black_Rhino_at_Working_with_Wildlife.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Black rhinoceros photographed by African Conservation",
        photoBy: "African Conservation", license: "CC BY-SA 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:Black_Rhino_at_Working_with_Wildlife.jpg"
    },
    {
        id: "reticulated-giraffe", name: "Reticulated giraffe", scientific: "Giraffa reticulata", type: "mammal",
        className: "Mammal · Giraffe family", classification: "Mammalia · Artiodactyla · Giraffidae",
        range: "Northern Kenya, especially dry savannas and scrub with trees.",
        diet: "Leaves, buds, and shoots, picked with a long tongue.",
        appearance: "A tall giraffe with large, polygon-shaped orange-brown patches separated by pale lines.",
        behaviour: "Often feeds in loose groups. Its height lets it reach leaves above many other browsers.",
        reproduction: "A female gives birth standing up, usually to one calf, after a pregnancy of about 15 months.",
        status: "Endangered", statusYear: "2018", kenya: true,
        description: "A tall browser dressed in a striking network of pale lines.",
        facts: [
            "Like most mammals, a giraffe has seven neck bones—each one is simply very long.",
            "A giraffe’s dark, prehensile tongue can reach leaves between thorny branches.",
            "A newborn calf drops to the ground from its mother’s standing height."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/The_Reticulated_Giraffe_from_Samburu.jpg/960px-The_Reticulated_Giraffe_from_Samburu.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Reticulated giraffe in Samburu, Kenya",
        photoBy: "Sourish Trivedy", license: "CC BY-SA 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:The_Reticulated_Giraffe_from_Samburu.jpg"
    },
    {
        id: "grevys-zebra", name: "Grevy’s zebra", scientific: "Equus grevyi", type: "mammal",
        className: "Mammal · Horse family", classification: "Mammalia · Perissodactyla · Equidae",
        range: "Northern Kenya and a small part of Ethiopia; dry grasslands and scrub.",
        diet: "Grasses, leaves, and bark. It can travel far between grazing and water.",
        appearance: "The largest wild equid, with narrow stripes, a white belly, and large rounded ears.",
        behaviour: "Males defend territories; females and young may move between them.",
        reproduction: "A pregnancy lasts about 13 months and usually results in one foal.",
        status: "Endangered", statusYear: "2016", kenya: true,
        description: "A rare zebra with narrow stripes and oversized ears.",
        facts: [
            "Its ears help it hear well and release heat in a hot, dry home.",
            "A foal can stand soon after birth, an important skill in open country.",
            "Each zebra’s stripe pattern is different, like a natural identifier."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Equus_grevyi_in_Samburu.jpg/960px-Equus_grevyi_in_Samburu.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Grevy’s zebra in Samburu, Kenya",
        photoBy: "Jesse Hull", license: "CC BY 2.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:Equus_grevyi_in_Samburu.jpg"
    },
    {
        id: "cheetah", name: "Cheetah", scientific: "Acinonyx jubatus", type: "mammal",
        className: "Mammal · Cat family", classification: "Mammalia · Carnivora · Felidae",
        range: "Kenya and scattered parts of sub-Saharan Africa; open grassland and scrub.",
        diet: "Meat, especially small-to-medium antelopes. It hunts by chasing prey.",
        appearance: "A slim, spotted cat with long legs, a deep chest, and dark tear marks on its face.",
        behaviour: "Uses sight to find prey and relies on a short, fast chase rather than a long pursuit.",
        reproduction: "A pregnancy lasts about three months; a litter often has several cubs.",
        status: "Vulnerable", statusYear: "2024", kenya: true,
        description: "A spotted sprinter built for quick turns across open ground.",
        facts: [
            "Its claws are only partly retractable, giving extra grip while running.",
            "A long tail helps the cheetah balance and steer during sharp turns.",
            "The dark lines below its eyes may help reduce glare in bright light."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Male_cheetah_facing_left_in_South_Africa.jpg/960px-Male_cheetah_facing_left_in_South_Africa.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Cheetah in South Africa",
        photoBy: "African Conservation", license: "CC BY-SA 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:Male_cheetah_facing_left_in_South_Africa.jpg"
    },
    {
        id: "leopard", name: "African leopard", scientific: "Panthera pardus", type: "mammal",
        className: "Mammal · Cat family", classification: "Mammalia · Carnivora · Felidae",
        range: "Kenya and much of sub-Saharan Africa; forests, scrub, and rocky country.",
        diet: "Meat. It hunts a wide range of animals, from rodents to antelopes.",
        appearance: "A strong, spotted cat. Its rosette markings help break up its outline.",
        behaviour: "Mostly solitary and often active after dark. It may carry prey into a tree.",
        reproduction: "A female usually gives birth to one to three cubs after about three months.",
        status: "Vulnerable", statusAssessmentDate: "11 July 2015", statusPublicationYear: "2019",
        iucnUrl: "https://www.iucnredlist.org/species/15954/160698029", kenya: true,
        description: "A quiet, adaptable cat with a beautifully patterned coat.",
        facts: [
            "A leopard’s rosettes vary from one animal to another.",
            "It can haul prey into a tree, keeping a meal away from many scavengers.",
            "Leopards live in habitats ranging from forest to dry scrub."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/African_leopard_male_%28cropped%29.jpg/960px-African_leopard_male_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "African leopard in the wild",
        photoBy: "Sumeet Moghe", license: "CC BY-SA 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:African_leopard_male_(cropped).jpg"
    },
    {
        id: "hippopotamus", name: "Hippopotamus", scientific: "Hippopotamus amphibius", type: "mammal",
        className: "Mammal · Hippo family", classification: "Mammalia · Artiodactyla · Hippopotamidae",
        range: "Kenya and sub-Saharan Africa, in rivers, lakes, and nearby grasslands.",
        diet: "Mostly grass, usually grazed on land at night.",
        appearance: "A huge, barrel-shaped mammal with short legs, a broad mouth, and eyes high on its head.",
        behaviour: "Spends much of the day in water and leaves at night to graze.",
        reproduction: "Usually one calf is born after about eight months; mothers nurse in water.",
        status: "Vulnerable", statusYear: "2017", kenya: true,
        description: "A river giant that grazes on land after sunset.",
        facts: [
            "Hippos can close their nostrils and ears while underwater.",
            "Their skin makes a reddish oily fluid that helps protect it from sun and germs; it is not blood.",
            "They walk along the riverbed instead of swimming like most large mammals."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Portrait_Hippopotamus_in_the_water.jpg/960px-Portrait_Hippopotamus_in_the_water.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Hippopotamus in water",
        photoBy: "Muhammad Mahdi Karim", license: "CC BY-SA 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:Portrait_Hippopotamus_in_the_water.jpg"
    },
    {
        id: "buffalo", name: "African buffalo", scientific: "Syncerus caffer", type: "mammal",
        className: "Mammal · Cattle family", classification: "Mammalia · Artiodactyla · Bovidae",
        range: "Kenya and much of sub-Saharan Africa; savanna, woodland, and wetland edges.",
        diet: "Grasses and other plants; it needs regular access to water.",
        appearance: "A heavy, dark bovine with broad horns that meet in a hard shield across the forehead.",
        behaviour: "Lives in herds. Herd members may bunch together when threatened.",
        reproduction: "A pregnancy lasts about 11 months and usually produces one calf.",
        status: "Near Threatened", statusYear: "2019", kenya: true,
        description: "A powerful grazer that often travels in large herds.",
        facts: [
            "The horn bases of adult males can grow together into a hard shield called a boss.",
            "Buffaloes often rest in mud or water to cool down and deter biting insects.",
            "Herd members use calls, scent, and body posture to keep in touch."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/African_buffalo_%28Syncerus_caffer_caffer%29_male_with_cattle_egret.jpg/960px-African_buffalo_%28Syncerus_caffer_caffer%29_male_with_cattle_egret.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "African buffalo with a cattle egret",
        photoBy: "Charles J. Sharp", license: "CC BY-SA 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:African_buffalo_(Syncerus_caffer_caffer)_male_with_cattle_egret.jpg"
    },
    {
        id: "wild-dog", name: "African wild dog", scientific: "Lycaon pictus", type: "mammal",
        className: "Mammal · Dog family", classification: "Mammalia · Carnivora · Canidae",
        range: "Small, scattered populations including Kenya; savanna and open woodland.",
        diet: "Meat, usually medium-sized antelopes hunted cooperatively.",
        appearance: "A lean dog with large round ears and a patchwork coat of black, tan, and white.",
        behaviour: "Lives in close packs that share care of pups and often share food.",
        reproduction: "A female gives birth to a large litter in a den after about 10 weeks.",
        status: "Endangered", statusYear: "2020", kenya: true,
        description: "A pack-living hunter with a coat as unique as a fingerprint.",
        facts: [
            "Every wild dog has a different patch pattern, making individuals easy to tell apart.",
            "Pack members use sneezes during group decisions about whether to set off on a hunt.",
            "Adults may return to the den to regurgitate food for pups and babysitters."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/African_Wild_Dog_at_Working_with_Wildlife.jpg/960px-African_Wild_Dog_at_Working_with_Wildlife.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "African wild dog",
        photoBy: "African Conservation", license: "CC BY-SA 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:African_Wild_Dog_at_Working_with_Wildlife.jpg"
    },
    {
        id: "hyena", name: "Spotted hyena", scientific: "Crocuta crocuta", type: "mammal",
        className: "Mammal · Hyena family", classification: "Mammalia · Carnivora · Hyaenidae",
        range: "Kenya and sub-Saharan Africa; grassland, savanna, and open woodland.",
        diet: "Meat from hunting and scavenging; powerful jaws can crush bones.",
        appearance: "A sturdy, sloping-backed mammal with rounded ears and dark spots.",
        behaviour: "Lives in social clans led by females. It uses many calls, including a famous whoop.",
        reproduction: "A female gives birth to one or two cubs after about 110 days.",
        status: "Least Concern", statusYear: "2015", kenya: true,
        description: "A clever clan member and skilled hunter—not just a scavenger.",
        facts: [
            "Spotted hyenas hunt much of their own food as well as scavenging.",
            "Their strong jaws and broad premolars can crack large bones.",
            "A spotted hyena’s famous “laugh” is a call used in social situations, not a sign of humour."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Spotted_hyena_%28Crocuta_crocuta%29.jpg/960px-Spotted_hyena_%28Crocuta_crocuta%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Spotted hyena",
        photoBy: "Charles J. Sharp", license: "CC BY-SA 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:Spotted_hyena_(Crocuta_crocuta).jpg"
    },
    {
        id: "aardvark", name: "Aardvark", scientific: "Orycteropus afer", type: "mammal",
        className: "Mammal · Aardvark family", classification: "Mammalia · Tubulidentata · Orycteropodidae",
        range: "Much of sub-Saharan Africa, including Kenya; open savanna and woodland.",
        diet: "Mostly ants and termites, found by smell and dug out with strong claws.",
        appearance: "A night-active mammal with a long snout, large ears, and powerful digging feet.",
        behaviour: "Usually forages alone at night and rests in a burrow by day.",
        reproduction: "A female usually gives birth to one young after about seven months.",
        status: "Least Concern", statusYear: "2015", kenya: true,
        description: "A night-time termite hunter with serious digging tools.",
        facts: [
            "Its long, sticky tongue can reach into narrow insect tunnels.",
            "An aardvark can dig a new burrow quickly, then leave it for other animals to use.",
            "Its name comes from an Afrikaans word meaning “earth pig.”"
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Orycteropus_afer_175359469.jpg/960px-Orycteropus_afer_175359469.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Aardvark",
        photoBy: "Kelly Abram", license: "CC BY 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:Orycteropus_afer_175359469.jpg"
    },
    {
        id: "impala", name: "Impala", scientific: "Aepyceros melampus", type: "mammal",
        className: "Mammal · Antelope family", classification: "Mammalia · Artiodactyla · Bovidae",
        range: "Kenya and eastern and southern Africa; woodland, savanna, and grassland.",
        diet: "A flexible feeder that grazes on grass and browses on leaves.",
        appearance: "A slim antelope; adult males carry long, lyre-shaped horns.",
        behaviour: "Forms herds and makes high, springing leaps when alarmed.",
        reproduction: "Usually one lamb is born after a pregnancy of about six to seven months.",
        status: "Least Concern", statusYear: "2016", kenya: true,
        description: "A nimble antelope known for its spring-loaded escape leaps.",
        facts: [
            "An alarmed impala can leap several metres in a single bound.",
            "Impala can switch between grazing and browsing as food changes with the season.",
            "Only males grow horns."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Common_impala_%28Aepyceros_melampus_melampus%29_male_Serengeti.jpg/960px-Common_impala_%28Aepyceros_melampus_melampus%29_male_Serengeti.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Male impala in the Serengeti",
        photoBy: "Charles J. Sharp", license: "CC BY-SA 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:Common_impala_(Aepyceros_melampus_melampus)_male_Serengeti.jpg"
    },
    {
        id: "gerenuk", name: "Gerenuk", scientific: "Litocranius walleri", type: "mammal",
        className: "Mammal · Antelope family", classification: "Mammalia · Artiodactyla · Bovidae",
        range: "Dry country in Kenya, Somalia, Ethiopia, and Tanzania; thorn scrub and bushland.",
        diet: "Leaves, shoots, flowers, and fruit from shrubs and trees.",
        appearance: "A slim antelope with a long neck, large ears, and a small head.",
        behaviour: "Often stands upright on its hind legs to reach high leaves.",
        reproduction: "Usually one calf is born after a pregnancy of about seven months.",
        status: "Near Threatened", statusYear: "2016", kenya: true,
        description: "A long-necked antelope that reaches food others cannot.",
        facts: [
            "A gerenuk can balance upright on two legs while browsing.",
            "It gets much of its water from the plants it eats and rarely needs to drink.",
            "Its long neck and legs help it reach leaves high in thorny shrubs."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/San_diego_zoo_group_3_DSC_0908_%2835305473932%29.jpg/960px-San_diego_zoo_group_3_DSC_0908_%2835305473932%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Gerenuk",
        photoBy: "Laura Wolf", license: "CC BY 2.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:San_diego_zoo_group_3_DSC_0908_(35305473932).jpg"
    },
    {
        id: "meerkat", name: "Meerkat", scientific: "Suricata suricatta", type: "mammal",
        className: "Mammal · Mongoose family", classification: "Mammalia · Carnivora · Herpestidae",
        range: "Southern Africa, not Kenya; dry open country and sandy scrub.",
        diet: "Insects and other small animals, including scorpions.",
        appearance: "A small mongoose with dark eye patches, a pointed face, and a long tail.",
        behaviour: "Lives in groups and takes turns watching for danger while others feed.",
        reproduction: "A dominant female may have several litters a year; each usually has a few pups.",
        status: "Least Concern", statusYear: "2015", kenya: false,
        description: "A cooperative desert forager with a taste for scorpions.",
        facts: [
            "Meerkats can eat scorpions; they often remove the stinger before eating.",
            "Pups learn to handle dangerous prey by watching older group members.",
            "A lookout often uses a raised mound or termite hill to scan for danger."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Meerkat_%28Suricata_suricatta%29_Tswalu.jpg/960px-Meerkat_%28Suricata_suricatta%29_Tswalu.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Meerkat in Tswalu",
        photoBy: "Charles J. Sharp", license: "CC BY-SA 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:Meerkat_(Suricata_suricatta)_Tswalu.jpg"
    },
    {
        id: "olive-baboon", name: "Olive baboon", scientific: "Papio anubis", type: "mammal",
        className: "Mammal · Old World monkey", classification: "Mammalia · Primates · Cercopithecidae",
        range: "Kenya and a broad belt of sub-Saharan Africa; savanna, woodland, and rocky hills.",
        diet: "Omnivorous: fruit, seeds, roots, insects, and small animals.",
        appearance: "A large ground-dwelling monkey with olive-brown fur and a long muzzle.",
        behaviour: "Lives in social troops with strong family bonds and changing alliances.",
        reproduction: "Usually one infant is born after about six months of pregnancy.",
        status: "Least Concern", statusYear: "2020", kenya: true,
        description: "A resourceful monkey whose social life is full of alliances.",
        facts: [
            "Baboons have cheek pouches that let them store food and chew it later.",
            "Grooming helps troop members build and maintain social bonds.",
            "Olive baboons can live in many habitats, including places close to towns."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Olive_baboon_Ngorongoro.jpg/960px-Olive_baboon_Ngorongoro.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Olive baboon in Ngorongoro",
        photoBy: "Muhammad Mahdi Karim", license: "GFDL 1.2",
        photoSource: "https://commons.wikimedia.org/wiki/File:Olive_baboon_Ngorongoro.jpg"
    },
    {
        id: "ostrich", name: "Common ostrich", scientific: "Struthio camelus", type: "bird",
        className: "Bird · Ostrich family", classification: "Aves · Struthioniformes · Struthionidae",
        range: "Kenya and open, dry parts of sub-Saharan Africa; savanna and semi-desert.",
        diet: "Mostly plants, seeds, and flowers, with insects and other small animals.",
        appearance: "The world’s tallest and heaviest living bird, with long legs and a long neck.",
        behaviour: "Lives in loose groups. It runs rather than flies and can sprint over open ground.",
        reproduction: "Several females may lay in one nest; parents share incubation duties.",
        status: "Least Concern", statusYear: "2014", kenya: true,
        description: "A giant bird built for running, not flying.",
        facts: [
            "An ostrich lays the largest eggs of any living bird.",
            "It has only two toes on each foot, helping it run efficiently.",
            "Its large eyes are among the biggest of any land vertebrate."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/East_African_ostrich_in_Maasai_Mara.jpg/960px-East_African_ostrich_in_Maasai_Mara.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "East African ostrich in Maasai Mara",
        photoBy: "Renvoy", license: "CC BY-SA 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:East_African_ostrich_in_Maasai_Mara.jpg"
    },
    {
        id: "lesser-flamingo", name: "Lesser flamingo", scientific: "Phoeniconaias minor", type: "bird",
        className: "Bird · Flamingo family", classification: "Aves · Phoenicopteriformes · Phoenicopteridae",
        range: "East African lakes, including Kenya’s Rift Valley; shallow, often salty or alkaline water.",
        diet: "Tiny algae and plankton filtered from water and mud.",
        appearance: "A small pink flamingo with a deep, dark-tipped bill.",
        behaviour: "Gathers in very large flocks and feeds by sweeping its upside-down bill through water.",
        reproduction: "Usually lays one egg on a cone-shaped mud nest.",
        status: "Near Threatened", statusYear: "2018", kenya: true,
        description: "A pink filter-feeder that gathers in enormous lake flocks.",
        facts: [
            "The bird’s bent bill works upside down, filtering tiny food from the water.",
            "Pink colour comes from natural pigments in the algae and other food it eats.",
            "A large flock can turn a lake shore into a moving pink ribbon."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Flock_of_Lesser_Flamingo_along_with_juvenile_near_Jamnagar_railway_stationDSCN1798_1.jpg/960px-Flock_of_Lesser_Flamingo_along_with_juvenile_near_Jamnagar_railway_stationDSCN1798_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Flock of lesser flamingos",
        photoBy: "Sumita Roy Dutta", license: "CC BY-SA 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:Flock_of_Lesser_Flamingo_along_with_juvenile_near_Jamnagar_railway_stationDSCN1798_1.jpg"
    },
    {
        id: "secretarybird", name: "Secretarybird", scientific: "Sagittarius serpentarius", type: "bird",
        className: "Bird · Secretarybird family", classification: "Aves · Accipitriformes · Sagittariidae",
        range: "Kenya and much of sub-Saharan Africa; open grassland and savanna.",
        diet: "Insects, small mammals, reptiles, and snakes hunted on foot.",
        appearance: "A tall bird of prey with long legs, a hooked bill, and black quill-like head feathers.",
        behaviour: "Walks across grassland to find prey and stamps or kicks to subdue it.",
        reproduction: "Usually lays one to three eggs in a large nest high in a tree.",
        status: "Endangered", statusYear: "2020", kenya: true,
        description: "A long-legged hunter that searches for prey on foot.",
        facts: [
            "Unlike most birds of prey, it spends much of its day walking on the ground.",
            "It can stomp prey with its long legs before picking it up with its bill.",
            "Its name may come from the quill-like feathers behind its head."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Secretary_bird_Mara_for_WC.jpg/960px-Secretary_bird_Mara_for_WC.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Secretarybird in the Maasai Mara",
        photoBy: "Sumeet Moghe", license: "CC BY-SA 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:Secretary_bird_Mara_for_WC.jpg"
    },
    {
        id: "fish-eagle", name: "African fish eagle", scientific: "Haliaeetus vocifer", type: "bird",
        className: "Bird · Eagle family", classification: "Aves · Accipitriformes · Accipitridae",
        range: "Near lakes and rivers across sub-Saharan Africa, including Kenya.",
        diet: "Mostly fish, snatched from the water with strong feet; it also takes other prey.",
        appearance: "A large eagle with a white head and chest, dark wings, and a yellow bill.",
        behaviour: "Often perches beside water and calls to mark its territory.",
        reproduction: "A pair builds a large nest near water and usually raises one or two chicks.",
        status: "Least Concern", statusYear: "2020", kenya: true,
        description: "A familiar lakeside eagle with a clear, carrying call.",
        facts: [
            "Its strong, curved claws help it grip slippery fish.",
            "Pairs often return to and add to the same nest over many seasons.",
            "The bird’s scientific name, vocifer, refers to its loud voice."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/African_fish_eagle%2C_Haliaeetus_vocifer%2C_at_Chobe_National_Park%2C_Botswana_%2833516612831%29.jpg/960px-African_fish_eagle%2C_Haliaeetus_vocifer%2C_at_Chobe_National_Park%2C_Botswana_%2833516612831%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "African fish eagle at Chobe National Park",
        photoBy: "Derek Keats", license: "CC BY 2.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:African_fish_eagle,_Haliaeetus_vocifer,_at_Chobe_National_Park,_Botswana_(33516612831).jpg"
    },
    {
        id: "lilac-roller", name: "Lilac-breasted roller", scientific: "Coracias caudatus", type: "bird",
        className: "Bird · Roller family", classification: "Aves · Coraciiformes · Coraciidae",
        range: "Kenya and eastern and southern Africa; open woodland and savanna.",
        diet: "Large insects and small animals, spotted from a perch.",
        appearance: "A colourful bird with a lilac breast, turquoise wings, and long tail streamers.",
        behaviour: "Often watches from a branch or wire, then swoops down on prey.",
        reproduction: "Usually lays two to four eggs in a tree hole or other cavity.",
        status: "Least Concern", statusYear: "2016", kenya: true,
        description: "A vivid savanna bird famous for its tumbling display flight.",
        facts: [
            "The roller gets its name from the rolling twists and turns in its display flight.",
            "Its bright feathers are structural colours: tiny feather structures scatter light.",
            "It often hunts from a perch rather than searching while flying."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/143_Lilac-breasted_roller_in_Etosha_National_Park_Photo_by_Giles_Laurent.jpg/960px-143_Lilac-breasted_roller_in_Etosha_National_Park_Photo_by_Giles_Laurent.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Lilac-breasted roller in Etosha National Park",
        photoBy: "Giles Laurent", license: "CC BY-SA 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:143_Lilac-breasted_roller_in_Etosha_National_Park_Photo_by_Giles_Laurent.jpg"
    },
    {
        id: "kori-bustard", name: "Kori bustard", scientific: "Ardeotis kori", type: "bird",
        className: "Bird · Bustard family", classification: "Aves · Otidiformes · Otididae",
        range: "Kenya and eastern and southern Africa; open grassland and savanna.",
        diet: "Seeds, insects, small reptiles, and other small animals.",
        appearance: "A very large, ground-dwelling bird with a long neck and mottled grey-brown plumage.",
        behaviour: "Walks through grassland and usually flies only when necessary.",
        reproduction: "The female lays one or two eggs in a shallow ground nest and raises the chicks.",
        status: "Near Threatened", statusYear: "2018", kenya: true,
        description: "One of the heaviest birds that can still take to the air.",
        facts: [
            "The kori bustard is among the heaviest living birds capable of flight.",
            "When threatened, it may crouch and rely on its mottled feathers for camouflage.",
            "The male performs a dramatic display by puffing up its feathers."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Kori_bustard_%28Ardeotis_kori_kori%29_male.jpg/960px-Kori_bustard_%28Ardeotis_kori_kori%29_male.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Male kori bustard",
        photoBy: "Charles J. Sharp", license: "CC BY-SA 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:Kori_bustard_(Ardeotis_kori_kori)_male.jpg"
    },
    {
        id: "grey-crowned-crane", name: "Grey crowned crane", scientific: "Balearica regulorum", type: "bird",
        className: "Bird · Crane family", classification: "Aves · Gruiformes · Gruidae",
        range: "Kenya and eastern and southern Africa; wetlands, grassland, and farmland.",
        diet: "Seeds, insects, small reptiles, and other small animals.",
        appearance: "A grey crane with a golden feather crown, white cheeks, and a red throat pouch.",
        behaviour: "Pairs perform dances with bows, jumps, and wing beats.",
        reproduction: "Usually lays two to five eggs in a nest hidden in wetland vegetation.",
        status: "Endangered", statusYear: "2024", kenya: true,
        description: "A wetland crane with a golden crown and lively dance.",
        facts: [
            "Unlike most cranes, it can perch and roost in trees.",
            "Its long hind toe helps it grip branches.",
            "Dancing is part of courtship, but cranes may dance at other times too."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Grey_crowned_crane_%28Balearica_regulorum_gibbericeps%29.jpg/960px-Grey_crowned_crane_%28Balearica_regulorum_gibbericeps%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Grey crowned crane",
        photoBy: "Charles J. Sharp", license: "CC BY-SA 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:Grey_crowned_crane_(Balearica_regulorum_gibbericeps).jpg"
    },
    {
        id: "marabou", name: "Marabou stork", scientific: "Leptoptilos crumenifer", type: "bird",
        className: "Bird · Stork family", classification: "Aves · Ciconiiformes · Ciconiidae",
        range: "Kenya and much of sub-Saharan Africa; wetlands, grasslands, and towns.",
        diet: "Carrion, fish, insects, and small animals.",
        appearance: "A very large stork with a bare head, long legs, and a hanging throat pouch.",
        behaviour: "Soars on warm air and often feeds at water or around other scavengers.",
        reproduction: "Usually lays two to three eggs in a large nest, often in a tree colony.",
        status: "Least Concern", statusYear: "2025", kenya: true,
        description: "A giant stork that cleans up carrion and waste.",
        facts: [
            "Its bare head is easier to keep clean while feeding on messy food.",
            "The hanging throat pouch is used in display; it is not a food bag.",
            "Marabou storks can soar for long periods on rising warm air."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Marabou_stork_%28Leptoptilos_crumenifer%29.jpg/960px-Marabou_stork_%28Leptoptilos_crumenifer%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Marabou stork",
        photoBy: "Charles J. Sharp", license: "CC BY-SA 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:Marabou_stork_(Leptoptilos_crumenifer).jpg"
    },
    {
        id: "nile-crocodile", name: "Nile crocodile", scientific: "Crocodylus niloticus", type: "reptile",
        className: "Reptile · Crocodile family", classification: "Reptilia · Crocodylia · Crocodylidae",
        range: "Rivers and lakes across much of sub-Saharan Africa, including Kenya.",
        diet: "Fish, birds, and mammals; larger crocodiles take larger prey.",
        appearance: "A large, armoured reptile with a long snout and powerful tail.",
        behaviour: "Waits quietly near water and uses a sudden ambush to catch prey.",
        reproduction: "Females guard eggs in a nest and may carry newly hatched young gently in the mouth.",
        status: "Least Concern", statusYear: "2019", kenya: true,
        description: "A patient river ambusher and devoted nest guardian.",
        facts: [
            "A mother crocodile can carry hatchlings in her mouth without hurting them.",
            "Crocodiles can replace teeth throughout life.",
            "The temperature inside a nest helps determine whether hatchlings develop as male or female."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/NileCrocodile.jpg/960px-NileCrocodile.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Nile crocodile",
        photoBy: "Dewet", license: "CC BY-SA 2.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:NileCrocodile.jpg"
    },
    {
        id: "leopard-tortoise", name: "Leopard tortoise", scientific: "Stigmochelys pardalis", type: "reptile",
        className: "Reptile · Tortoise family", classification: "Reptilia · Testudines · Testudinidae",
        range: "Kenya and eastern and southern Africa; grassland and dry scrub.",
        diet: "Grasses, leaves, succulents, and fallen fruit.",
        appearance: "A large tortoise with high-domed shell marked by dark, leopard-like patches.",
        behaviour: "Moves slowly while feeding but can travel far in search of plants.",
        reproduction: "Females dig a hole and lay a clutch of eggs; hatchlings emerge after incubation.",
        status: "Least Concern", statusYear: "2015", kenya: true,
        description: "A plant-eating tortoise with a beautifully patterned shell.",
        facts: [
            "Its shell pattern helps young tortoises blend into patches of light and shade.",
            "Leopard tortoises can store water and survive dry periods.",
            "They are one of Africa’s largest tortoise species."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Leopard_Tortoise_%28Stigmochelys_pardalis%29_%2817331907085%29.jpg/960px-Leopard_Tortoise_%28Stigmochelys_pardalis%29_%2817331907085%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Leopard tortoise",
        photoBy: "Bernard DUPONT", license: "CC BY-SA 2.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:Leopard_Tortoise_(Stigmochelys_pardalis)_(17331907085).jpg"
    },
    {
        id: "rock-python", name: "African rock python", scientific: "Python sebae", type: "reptile",
        className: "Reptile · Python family", classification: "Reptilia · Squamata · Pythonidae",
        range: "Much of sub-Saharan Africa, including Kenya; savanna, forest, and wetland edges.",
        diet: "Birds and mammals caught by ambush and swallowed whole.",
        appearance: "Africa’s largest snake, patterned with dark blotches and a pale underside.",
        behaviour: "A non-venomous constrictor that hunts by surprise and often rests in cover.",
        reproduction: "A female lays eggs and coils around them to protect and warm the clutch.",
        status: "Not verified", statusYear: "not verified", kenya: true,
        description: "A powerful constrictor that can swallow surprisingly large prey.",
        facts: [
            "A python’s jaws are joined by stretchy ligaments, letting it swallow prey wider than its head.",
            "A brooding female can warm her eggs by gently shivering her muscles.",
            "Like other snakes, it smells with its tongue and a special organ in the roof of its mouth."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/African_rock_python_2.jpg/960px-African_rock_python_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "African rock python",
        photoBy: "Fquasie", license: "CC BY-SA 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:African_rock_python_2.jpg"
    },
    {
        id: "black-mamba", name: "Black mamba", scientific: "Dendroaspis polylepis", type: "reptile",
        className: "Reptile · Cobra family", classification: "Reptilia · Squamata · Elapidae",
        range: "Eastern and southern Africa, including Kenya; savanna, rocky hills, and woodland.",
        diet: "Small mammals and birds caught with venom.",
        appearance: "A long, fast snake that is usually grey, olive, or brown—not black.",
        behaviour: "Uses cover and tree hollows. It usually avoids people when it can.",
        reproduction: "A female lays a clutch of eggs in a hidden, warm place.",
        status: "Least Concern", statusYear: "2021", kenya: true,
        description: "A fast-moving snake whose name comes from the inside of its mouth.",
        facts: [
            "The black mamba is usually not black; its mouth lining is dark blue-black.",
            "It can move quickly over short distances but prefers to escape rather than confront people.",
            "A black mamba sheds its skin as it grows, including the clear scale covering its eyes."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Dendroaspis_polylepis_%2814%29.jpg/960px-Dendroaspis_polylepis_%2814%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Black mamba",
        photoBy: "TimVickers", license: "Public domain",
        photoSource: "https://commons.wikimedia.org/wiki/File:Dendroaspis_polylepis_(14).jpg"
    },
    {
        id: "pancake-tortoise", name: "Pancake tortoise", scientific: "Malacochersus tornieri", type: "reptile",
        className: "Reptile · Tortoise family", classification: "Reptilia · Testudines · Testudinidae",
        range: "Rocky outcrops in Kenya and Tanzania; dry scrub and savanna.",
        diet: "Grasses, leaves, and other plants.",
        appearance: "A small, unusually flat tortoise with a flexible, light shell.",
        behaviour: "Hides in narrow rock cracks instead of relying on a heavy domed shell.",
        reproduction: "A female usually lays one relatively large egg at a time.",
        status: "Critically Endangered", statusYear: "2019", kenya: true,
        description: "A flat-shelled tortoise that squeezes into rocky hideaways.",
        facts: [
            "Its flexible shell lets it wedge itself into cracks where predators cannot follow.",
            "Unlike many tortoises, it is a quick climber on rocky surfaces.",
            "The shell is light and flattened rather than high and domed."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Malacochersus_tornieri_-_Buffalo_Zoo.jpg/960px-Malacochersus_tornieri_-_Buffalo_Zoo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Pancake tortoise",
        photoBy: "Dave Pape", license: "Public domain",
        photoSource: "https://commons.wikimedia.org/wiki/File:Malacochersus_tornieri_-_Buffalo_Zoo.jpg"
    },
    {
        id: "green-turtle", name: "Green sea turtle", scientific: "Chelonia mydas", type: "reptile", marine: true,
        className: "Reptile · Sea turtle family", classification: "Reptilia · Testudines · Cheloniidae",
        range: "Warm seas around Africa, including Kenya’s coast; feeds in seagrass beds and coastal waters.",
        diet: "Adults mainly graze on seagrasses and algae; young turtles eat a wider range of food.",
        appearance: "A large sea turtle with a smooth, oval shell and paddle-shaped front flippers.",
        behaviour: "Travels long distances between feeding grounds and nesting beaches.",
        reproduction: "Females return to sandy beaches to lay clutches of eggs, often more than once in a season.",
        status: "Least Concern", statusYear: "2025", kenya: true,
        description: "A long-distance ocean traveller that grazes on seagrass.",
        facts: [
            "Its name comes from the greenish colour of its body fat, not its shell.",
            "Hatchlings use light and the horizon to find the sea after leaving the nest.",
            "Adults can migrate hundreds or even thousands of kilometres between feeding and nesting areas."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Green_sea_turtle_%28Chelonia_mydas%29_Moorea.jpg/960px-Green_sea_turtle_%28Chelonia_mydas%29_Moorea.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Green sea turtle swimming near Moorea",
        photoBy: "Charles J. Sharp", license: "CC BY-SA 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:Green_sea_turtle_(Chelonia_mydas)_Moorea.jpg"
    },
    {
        id: "african-bullfrog", name: "African bullfrog", scientific: "Pyxicephalus adspersus", type: "amphibian",
        className: "Amphibian · Bullfrog family", classification: "Amphibia · Anura · Pyxicephalidae",
        range: "Southern and eastern Africa, not Kenya; seasonal grasslands and temporary pools.",
        diet: "A broad range of prey, including insects, small reptiles, and small mammals.",
        appearance: "A very large, round-bodied frog with a wide mouth and strong legs.",
        behaviour: "May bury itself and become inactive during dry weather.",
        reproduction: "After rain, eggs are laid in shallow water; males may guard young tadpoles.",
        status: "Least Concern", statusYear: "2013", kenya: false,
        description: "A burrowing frog that waits out dry weather underground.",
        facts: [
            "In dry spells it can bury itself and form a protective skin layer while inactive.",
            "Males may guard tadpoles and dig channels to help them reach deeper water.",
            "Males can grow much larger than females."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Pyxicephalus_adspersus_2zz.jpg/960px-Pyxicephalus_adspersus_2zz.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "African bullfrog",
        photoBy: "David J. Stang", license: "CC BY-SA 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:Pyxicephalus_adspersus_2zz.jpg"
    },
    {
        id: "reed-frog", name: "Common reed frog", scientific: "Hyperolius viridiflavus", type: "amphibian",
        className: "Amphibian · Reed frog family", classification: "Amphibia · Anura · Hyperoliidae",
        range: "East Africa, including Kenya; reeds, shrubs, and vegetation near seasonal water.",
        diet: "Small insects and other tiny invertebrates.",
        appearance: "A small tree frog with sticky toe pads; colour and pattern vary widely.",
        behaviour: "Males call from plants, especially after rain, to attract females.",
        reproduction: "Eggs are laid on vegetation over or near water, where tadpoles can later hatch.",
        status: "Least Concern", statusYear: "2016", kenya: true,
        description: "A tiny climber whose calls fill wetland evenings.",
        facts: [
            "Sticky toe pads help it climb reeds and leaves.",
            "Males call to attract mates, and calls can differ between populations.",
            "The species’ colour patterns vary so much that naturalists once described many forms."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Tree_frog_congo.jpg/960px-Tree_frog_congo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Small reed frog on vegetation",
        photoBy: "Nick Hobgood", license: "CC BY-SA 3.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:Tree_frog_congo.jpg"
    },
    {
        id: "clawed-frog", name: "African clawed frog", scientific: "Xenopus laevis", type: "amphibian",
        className: "Amphibian · Clawed frog family", classification: "Amphibia · Anura · Pipidae",
        range: "Southern Africa; still water and ponds. Introduced populations occur elsewhere.",
        diet: "Aquatic invertebrates and small animals, found by touch and smell.",
        appearance: "A smooth-skinned, fully aquatic frog with clawed toes on its hind feet.",
        behaviour: "Swims underwater and uses its front feet to push food into its mouth.",
        reproduction: "Females attach many eggs to underwater plants or other surfaces.",
        status: "Least Concern", statusYear: "2009", kenya: false,
        description: "A fully aquatic frog with no tongue and clawed hind feet.",
        facts: [
            "It has no tongue or movable eyelids.",
            "Three toes on each hind foot have small dark claws, which help tear food.",
            "It senses nearby movement with a line of touch organs along its body."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Xenopus_laevis_02.jpg/960px-Xenopus_laevis_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "African clawed frog underwater",
        photoBy: "Brian Gratwicke", license: "CC BY 2.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:Xenopus_laevis_02.jpg"
    },
    {
        id: "goliath-frog", name: "Goliath frog", scientific: "Conraua goliath", type: "amphibian",
        className: "Amphibian · Conraua family", classification: "Amphibia · Anura · Conrauidae",
        range: "Coastal Cameroon and Equatorial Guinea, not Kenya; clear, fast-flowing rainforest streams.",
        diet: "Insects, crustaceans, and other small animals.",
        appearance: "The largest living frog, with a broad, flattened body and powerful legs.",
        behaviour: "Lives beside clean, fast-flowing water and is shy and hard to spot.",
        reproduction: "It lays eggs in streamside pools; males move stones to shape nesting pools.",
        status: "Endangered", statusYear: "2019", kenya: false,
        description: "A rainforest giant that builds its own nursery pools.",
        facts: [
            "A Goliath frog can grow larger than a dinner plate.",
            "It has no vocal sac, so it does not make the loud calls many frogs use.",
            "Males have been seen moving stones to make shallow pools for eggs and tadpoles."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Conraua_goliath_photo_from_iNaturalist_539752953.jpg/960px-Conraua_goliath_photo_from_iNaturalist_539752953.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Goliath frog",
        photoBy: "jeanlouisamiet", license: "CC BY 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:Conraua_goliath_photo_from_iNaturalist_539752953.jpg"
    },
    {
        id: "nile-tilapia", name: "Nile tilapia", scientific: "Oreochromis niloticus", type: "fish",
        className: "Fish · Cichlid family", classification: "Actinopterygii · Cichliformes · Cichlidae",
        range: "Nile basin and many East African lakes, including Kenya; freshwater lakes and rivers.",
        diet: "Mostly algae and plant material, with small animals and organic matter.",
        appearance: "A deep-bodied fish with a long dorsal fin and dark vertical bars when young.",
        behaviour: "Feeds in groups and can tolerate a range of warm freshwater conditions.",
        reproduction: "The female carries fertilized eggs and young in her mouth for protection.",
        status: "Least Concern", statusYear: "2020", kenya: true,
        description: "A hardy lake fish whose mother shelters eggs in her mouth.",
        facts: [
            "A female can hold eggs and tiny young in her mouth until they can swim safely.",
            "Young fish may retreat into the mother’s mouth when danger appears.",
            "Tilapia can feed on algae, helping them use food that many fish cannot."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Til%C3%A1pia_ou_Sarotherodon_niloticus_2.jpg/960px-Til%C3%A1pia_ou_Sarotherodon_niloticus_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Nile tilapia",
        photoBy: "Germano Roberto Schüür", license: "CC BY-SA 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:Til%C3%A1pia_ou_Sarotherodon_niloticus_2.jpg",
        sourceUrl: "https://www.fishbase.se/summary/Oreochromis-niloticus.html",
        sourceName: "FishBase"
    },
    {
        id: "nile-perch", name: "Nile perch", scientific: "Lates niloticus", type: "fish",
        className: "Fish · Latidae family", classification: "Actinopterygii · Perciformes · Latidae",
        range: "Native to major African river basins and lakes, including the Nile and Congo basins; introduced and established in Lake Victoria.",
        diet: "Predator that eats fish, crustaceans, and other aquatic animals.",
        appearance: "A large, silvery fish with a deep body and a prominent lower jaw.",
        behaviour: "Young fish feed on small prey; larger fish become powerful predators.",
        reproduction: "Adults release eggs into open water; the young develop among plankton before settling.",
        status: "Least Concern", statusYear: "2020", kenya: true,
        description: "A large freshwater predator important to many African lakes.",
        facts: [
            "Nile perch can change prey as they grow, from tiny animals to other fish.",
            "It was introduced to Lake Victoria, where it changed the lake’s fish community.",
            "Its large eyes help it hunt in dim water."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Lates_niloticus_by_DaijuAzuma.jpg/960px-Lates_niloticus_by_DaijuAzuma.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Nile perch",
        photoBy: "Daiju Azuma", license: "CC BY-SA 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:Lates_niloticus_by_DaijuAzuma.jpg",
        sourceUrl: "https://www.fishbase.se/summary/Lates-niloticus.html",
        sourceName: "FishBase",
        introductionSourceUrl: "https://www.fishbase.se/introductions/347"
    },
    {
        id: "tigerfish", name: "African tigerfish", scientific: "Hydrocynus vittatus", type: "fish",
        className: "Fish · Tigerfish family", classification: "Actinopterygii · Characiformes · Alestidae",
        range: "Rivers and lakes of eastern and southern Africa; warm freshwater.",
        diet: "A fast predator that mainly catches other fish.",
        appearance: "A sleek, silvery fish with dark stripes and large, interlocking teeth.",
        behaviour: "Hunts in rivers and lakes, sometimes in groups.",
        reproduction: "Eggs are released into water; spawning is associated with seasonal flooding.",
        status: "Not verified", statusYear: "not verified", kenya: false,
        description: "A striped river predator with a mouth full of sharp teeth.",
        facts: [
            "Its large teeth fit into gaps in the opposite jaw, helping it hold slippery prey.",
            "Scientists have documented tigerfish leaping out of water to catch low-flying birds.",
            "It has a streamlined body suited to fast swimming."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Hydrocynus_vittatus_15808090.jpg/960px-Hydrocynus_vittatus_15808090.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "African tigerfish",
        photoBy: "Andrew Deacon", license: "CC0",
        photoSource: "https://commons.wikimedia.org/wiki/File:Hydrocynus_vittatus_15808090.jpg",
        sourceUrl: "https://www.fishbase.se/summary/Hydrocynus-vittatus.html",
        sourceName: "FishBase"
    },
    {
        id: "lungfish", name: "West African lungfish", scientific: "Protopterus annectens", type: "fish",
        className: "Fish · Lungfish family", classification: "Sarcopterygii · Dipnoi · Lepidosireniformes · Protopteridae",
        range: "West and Central Africa, not Kenya; slow rivers, swamps, and seasonal floodplains.",
        diet: "Small fish, molluscs, insects, and other animals.",
        appearance: "An eel-like fish with long, threadlike paired fins and lungs.",
        behaviour: "Can breathe air at the surface and burrow into mud when pools dry.",
        reproduction: "During the rainy season, it lays eggs in a nest or burrow; the male guards the young.",
        status: "Not verified", statusYear: "not verified", kenya: false,
        description: "A fish with lungs that can wait out a drought underground.",
        facts: [
            "It can breathe air with lungs as well as use gills in water.",
            "In drought, it may bury itself in mud and form a mucus cocoon while inactive.",
            "A male guards the nest and helps keep water flowing around the eggs."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Protopterus_annectens_Aquarium_Li%C3%A8ge_30012016_1.jpg/960px-Protopterus_annectens_Aquarium_Li%C3%A8ge_30012016_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "West African lungfish in an aquarium",
        photoBy: "Vassil", license: "CC0",
        photoSource: "https://commons.wikimedia.org/wiki/File:Protopterus_annectens_Aquarium_Li%C3%A8ge_30012016_1.jpg",
        sourceUrl: "https://www.fishbase.se/summary/Protopterus-annectens.html",
        sourceName: "FishBase",
        classificationSourceUrl: "https://animaldiversity.org/accounts/Protopterus_annectens/classification/"
    },
    {
        id: "whale-shark", name: "Whale shark", scientific: "Rhincodon typus", type: "fish", marine: true,
        className: "Marine fish · Whale shark family", classification: "Chondrichthyes · Orectolobiformes · Rhincodontidae",
        range: "Warm tropical seas, including the western Indian Ocean off East Africa.",
        diet: "Filter-feeds on plankton, fish eggs, and small fish.",
        appearance: "The world’s largest fish, with a broad head and a pattern of pale spots and stripes.",
        behaviour: "Usually swims slowly near the surface but can dive deep.",
        reproduction: "A live-bearing shark; embryos develop inside the mother and pups are born swimming.",
        status: "Endangered", statusYear: "2016", kenya: true,
        description: "The biggest fish in the sea—and a gentle filter-feeder.",
        facts: [
            "Each whale shark has a spot pattern that is different, like a fingerprint.",
            "It filters tiny food from water instead of hunting large animals.",
            "Though huge, its newborn pups are small enough to fit in a person’s arms."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Similan_Dive_Center_-_great_whale_shark.jpg/960px-Similan_Dive_Center_-_great_whale_shark.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Whale shark swimming underwater",
        photoBy: "Abe Khao Lak", license: "CC BY-SA 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:Similan_Dive_Center_-_great_whale_shark.jpg",
        sourceUrl: "https://animaldiversity.org/accounts/Rhincodon_typus/",
        sourceName: "Animal Diversity Web"
    },
    {
        id: "humpback-whale", name: "Humpback whale", scientific: "Megaptera novaeangliae", type: "mammal", marine: true,
        className: "Marine mammal · Rorqual family", classification: "Mammalia · Cetacea · Balaenopteridae",
        range: "Oceans worldwide; whales migrate along the East African coast, including Kenya.",
        diet: "Small fish and krill, filtered from seawater through baleen plates.",
        appearance: "A large whale with very long front flippers and a small dorsal fin.",
        behaviour: "Makes long seasonal migrations between feeding and breeding waters.",
        reproduction: "A female usually gives birth to one calf after about 11 months.",
        status: "Least Concern", statusYear: "2018", kenya: true,
        description: "A migrating whale known for long songs and powerful leaps.",
        facts: [
            "Humpback whale songs can be heard over long distances underwater.",
            "Some groups use bubbles to make a circle that traps fish for a shared meal.",
            "Its exceptionally long flippers can reach about one-third of its body length."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Humpback_whale_breaching_off_Cabo_San_Lucas.jpg/960px-Humpback_whale_breaching_off_Cabo_San_Lucas.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Humpback whale breaching",
        photoBy: "Juan Cruzado Cortés", license: "CC BY 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:Humpback_whale_breaching_off_Cabo_San_Lucas.jpg",
        sourceUrl: "https://www.fisheries.noaa.gov/species/humpback-whale",
        sourceName: "NOAA Fisheries"
    },
    {
        id: "capybara", name: "Greater capybara", scientific: "Hydrochoerus hydrochaeris", type: "mammal",
        className: "Mammal · Cavy family", classification: "Mammalia · Rodentia · Caviidae",
        range: "Across much of South America east of the Andes; wetlands, flooded grasslands, and wooded riverbanks near fresh water.",
        diet: "Mainly grasses and aquatic plants; it also eats fruit and bark and re-eats some droppings to digest fibrous food.",
        appearance: "The largest living rodent, with a barrel-shaped body, coarse brown fur, little visible tail, and partly webbed feet. Its eyes, ears, and nostrils sit high on its head.",
        behaviour: "Lives in social groups, often around ten. A strong swimmer, it rests in water to keep cool and hide from danger.",
        reproduction: "After about 150 days, a female usually gives birth to 2–8 well-developed young. Pups can graze within a week.",
        status: "Least Concern", statusYear: "2016", kenya: false,
        description: "A social riverbank grazer and the world’s largest living rodent.",
        facts: [
            "Partly webbed toes and high-set eyes, ears, and nostrils help it swim and keep watch while mostly submerged.",
            "It practises coprophagy—re-eating some droppings—to get more nutrients from its fibrous plant diet.",
            "Young can graze within a week, and may nurse from females besides their mother."
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/046_Capybara_by_the_river_in_Encontro_das_%C3%81guas_State_Park_Photo_by_Giles_Laurent.jpg/960px-046_Capybara_by_the_river_in_Encontro_das_%C3%81guas_State_Park_Photo_by_Giles_Laurent.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        alt: "Capybara by the river in Encontro das Águas State Park, Brazil",
        photoBy: "Giles Laurent", license: "CC BY-SA 4.0",
        photoSource: "https://commons.wikimedia.org/wiki/File:046_Capybara_by_the_river_in_Encontro_das_%C3%81guas_State_Park_Photo_by_Giles_Laurent.jpg",
        sourceUrl: "https://animaldiversity.org/accounts/Hydrochoerus_hydrochaeris/",
        sourceName: "Animal Diversity Web",
        iucnUrl: "https://www.iucnredlist.org/species/10300/22190005"
    }
];

const animalGrid = document.querySelector("#animal-grid");
const searchInput = document.querySelector("#animal-search");
const filterButtons = document.querySelectorAll(".filter-button");
const loadMoreButton = document.querySelector("#load-more-animals");
const emptyState = document.querySelector("#empty-state");
const animalDialog = document.querySelector("#animal-dialog");
const closeDialogButton = document.querySelector(".dialog-close");
const previousAnimalButton = document.querySelector("#previous-animal");
const nextAnimalButton = document.querySelector("#next-animal");
const backToExplorerButton = document.querySelector("#back-to-explorer");
const featuredFactImage = document.querySelector("#featured-fact-image");
const featuredFactPhotoCredit = document.querySelector("#featured-fact-photo-credit");
const featuredFactAnimal = document.querySelector("#featured-fact-animal");
const featuredFactScientific = document.querySelector("#featured-fact-scientific");
const featuredFactText = document.querySelector("#featured-fact-text");
const featuredFactSource = document.querySelector("#featured-fact-source");
const exploreFactProfileButton = document.querySelector("#explore-fact-profile");
const discoverAnotherFactButton = document.querySelector("#discover-another-fact");
const profileExploreFurther = document.querySelector("#profile-explore-further");
const profileFactSource = document.querySelector("#profile-fact-source");
const veterinaryFeatureImage = document.querySelector("#veterinary-feature-image");
const veterinaryPhotoCredit = document.querySelector("#veterinary-photo-credit");
const featuredFacts = animals.flatMap((animal) => animal.facts.map((fact) => ({ animal, fact })));
const PAGE_SIZE = 12;
let activeFilter = "all";
let displayedAnimalCount = PAGE_SIZE;
let activeAnimalId = null;
let explorerScrollY = null;
let currentFeaturedFactIndex = -1;

function getLicenseUrl(license) {
    const ccBySa = license.match(/^CC BY-SA (\d+(?:\.\d+)?)$/);
    if (ccBySa) return `https://creativecommons.org/licenses/by-sa/${ccBySa[1]}/`;

    const ccBy = license.match(/^CC BY (\d+(?:\.\d+)?)$/);
    if (ccBy) return `https://creativecommons.org/licenses/by/${ccBy[1]}/`;

    if (license === "CC0") return "https://creativecommons.org/publicdomain/zero/1.0/";
    if (license === "GFDL 1.2") return "https://www.gnu.org/licenses/old-licenses/fdl-1.2.html";
    return "https://commons.wikimedia.org/wiki/Commons:Licensing";
}

function addPhotoCredit(container, animal, compact = false) {
    container.replaceChildren();
    const photoLink = document.createElement("a");
    photoLink.href = animal.photoSource;
    photoLink.target = "_blank";
    photoLink.rel = "noopener noreferrer";
    photoLink.textContent = compact ? `Photo: ${animal.photoBy}` : `Photo by ${animal.photoBy}`;

    const licenseLink = document.createElement("a");
    licenseLink.href = getLicenseUrl(animal.license);
    licenseLink.target = "_blank";
    licenseLink.rel = "noopener noreferrer";
    licenseLink.textContent = animal.license;

    container.append(photoLink, document.createTextNode(" · "), licenseLink);
}

function showFeaturedFact(index) {
    const featuredEntry = featuredFacts[index];
    if (!featuredEntry) return;

    currentFeaturedFactIndex = index;
    featuredFactImage.src = featuredEntry.animal.image;
    featuredFactImage.alt = featuredEntry.animal.alt;
    featuredFactAnimal.textContent = featuredEntry.animal.name;
    featuredFactScientific.textContent = featuredEntry.animal.scientific;
    featuredFactText.textContent = featuredEntry.fact;
    setSourceCitation(featuredFactSource, "Source and further reading for this fact:", getNaturalHistorySource(featuredEntry.animal));
    exploreFactProfileButton.textContent = `Explore ${featuredEntry.animal.name}'s full profile ↗`;
    exploreFactProfileButton.setAttribute("aria-label", `Explore the ${featuredEntry.animal.name} full profile`);
    addPhotoCredit(featuredFactPhotoCredit, featuredEntry.animal, true);
}

function showAnotherFeaturedFact() {
    const currentEntry = featuredFacts[currentFeaturedFactIndex];
    const otherFacts = featuredFacts
        .map((entry, index) => ({ entry, index }))
        .filter(({ entry, index }) => index !== currentFeaturedFactIndex && entry.fact !== currentEntry.fact);
    if (otherFacts.length === 0) return;

    const nextFact = otherFacts[Math.floor(Math.random() * otherFacts.length)];
    showFeaturedFact(nextFact.index);
}

function createAnimalCard(animal) {
    const card = document.createElement("article");
    card.className = "animal-card";

    const photo = document.createElement("div");
    photo.className = "animal-photo";

    const image = document.createElement("img");
    image.src = animal.image;
    image.alt = animal.alt;
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("error", () => {
        image.remove();
        const fallback = document.createElement("span");
        fallback.className = "photo-fallback";
        fallback.textContent = "Photo unavailable";
        photo.prepend(fallback);
    }, { once: true });

    const status = document.createElement("span");
    status.className = "status-tag";
    status.textContent = animal.status;

    photo.append(image, status);
    if (animal.kenya) {
        const kenyaBadge = document.createElement("span");
        kenyaBadge.className = "kenya-tag";
        kenyaBadge.textContent = "Kenya";
        photo.append(kenyaBadge);
    }

    const photoCredit = document.createElement("span");
    photoCredit.className = "animal-photo-credit";
    addPhotoCredit(photoCredit, animal, true);
    photo.append(photoCredit);

    const info = document.createElement("div");
    info.className = "animal-info";

    const animalClass = document.createElement("p");
    animalClass.className = "animal-class";
    animalClass.textContent = animal.className;

    const name = document.createElement("h3");
    name.textContent = animal.name;

    const description = document.createElement("p");
    description.textContent = animal.description;

    const button = document.createElement("button");
    button.className = "profile-button";
    button.type = "button";
    button.dataset.animalId = animal.id;
    button.setAttribute("aria-label", `Explore the ${animal.name} profile`);
    button.innerHTML = 'Explore profile <span aria-hidden="true">↗</span>';

    info.append(animalClass, name, description, button);
    card.append(photo, info);
    return card;
}

function getMatchingAnimals() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    return animals.filter((animal) => {
        const matchesFilter = activeFilter === "all" ||
            (activeFilter === "marine" ? animal.marine === true : animal.type === activeFilter);
        const matchesName = animal.name.toLocaleLowerCase().includes(query);
        return matchesFilter && matchesName;
    });
}

function renderAnimals() {
    const matchingAnimals = getMatchingAnimals();
    const displayedAnimals = matchingAnimals.slice(0, displayedAnimalCount);
    animalGrid.replaceChildren(...displayedAnimals.map(createAnimalCard));
    emptyState.hidden = matchingAnimals.length > 0;
    loadMoreButton.hidden = matchingAnimals.length <= displayedAnimalCount;
}

function updateProfileNavigation() {
    const matchingAnimals = getMatchingAnimals();
    const currentIndex = matchingAnimals.findIndex((animal) => animal.id === activeAnimalId);
    previousAnimalButton.disabled = currentIndex <= 0;
    nextAnimalButton.disabled = currentIndex < 0 || currentIndex >= matchingAnimals.length - 1;
}

function navigateAnimalProfile(direction) {
    const matchingAnimals = getMatchingAnimals();
    const currentIndex = matchingAnimals.findIndex((animal) => animal.id === activeAnimalId);
    if (currentIndex < 0) return;

    const targetAnimal = matchingAnimals[currentIndex + direction];
    if (targetAnimal) openAnimalProfile(targetAnimal);
}

function addSourceLink(list, name, url) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = name;
    item.append(link);
    list.append(item);
}

function getNaturalHistorySource(animal) {
    const organization = animal.sourceName || "Animal Diversity Web";
    const title = organization === "FishBase"
        ? `${animal.name} species summary`
        : organization === "NOAA Fisheries"
            ? `${animal.name} species profile`
            : `${animal.name} species account`;
    const url = animal.sourceUrl ||
        `https://animaldiversity.org/accounts/${animal.scientific.replace(/\s+/g, "_")}/`;
    return { label: `${title} — ${organization}`, url };
}

function setSourceCitation(container, prefix, source) {
    const link = document.createElement("a");
    link.href = source.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = source.label;
    container.replaceChildren(document.createTextNode(`${prefix} `), link);
}

function renderProfileConnections(animal) {
    const profileFeatureLinks = document.querySelector("#profile-feature-links");
    profileFeatureLinks.replaceChildren(...animal.facts.map((fact, index) => {
        const factIndex = featuredFacts.findIndex((entry) => entry.animal.id === animal.id && entry.fact === fact);
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = "#did-you-know";
        link.dataset.featuredFactIndex = String(factIndex);
        link.textContent = `Open fact ${index + 1} in Did You Know?`;
        item.append(link);
        return item;
    }));

    const relatedTopics = [...document.querySelectorAll(".veterinary-topic[data-animals]")]
        .filter((topic) => topic.dataset.animals.split(/\s+/).includes(animal.id));
    const veterinaryLinks = document.querySelector("#profile-veterinary-links");
    veterinaryLinks.replaceChildren(...relatedTopics.map((topic) => {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = `#${topic.id}`;
        link.textContent = topic.querySelector("h4").textContent;
        item.append(link);
        return item;
    }));
    document.querySelector("#profile-veterinary-empty").hidden = relatedTopics.length > 0;
}

function openAnimalProfile(animal, returnToExplorer = false) {
    const isOpeningDialog = !animalDialog.open;
    if (isOpeningDialog) {
        const explorer = document.querySelector("#explorer");
        explorerScrollY = returnToExplorer
            ? explorer.getBoundingClientRect().top + window.scrollY
            : window.scrollY;
    }
    activeAnimalId = animal.id;

    document.querySelector("#profile-class").textContent = animal.className;
    document.querySelector("#profile-name").textContent = animal.name;
    document.querySelector("#profile-scientific").textContent = animal.scientific;
    document.querySelector("#profile-habitat").textContent = animal.range;
    document.querySelector("#profile-diet").textContent = animal.diet;
    document.querySelector("#profile-classification").textContent = animal.classification;
    document.querySelector("#profile-appearance").textContent = animal.appearance;
    document.querySelector("#profile-behaviour").textContent = animal.behaviour;
    document.querySelector("#profile-reproduction").textContent = animal.reproduction;
    document.querySelector("#profile-status").textContent = animal.statusYear === "not verified"
        ? "Status not verified — see the IUCN Red List source below."
        : animal.statusAssessmentDate
            ? `${animal.status} · IUCN assessment: ${animal.statusAssessmentDate} (published ${animal.statusPublicationYear})`
            : `${animal.status} · IUCN assessment ${animal.statusYear}`;

    const facts = document.querySelector("#profile-facts");
    facts.replaceChildren(...animal.facts.map((fact) => {
        const item = document.createElement("li");
        item.textContent = fact;
        return item;
    }));
    setSourceCitation(profileFactSource, "Species reference for these facts:", getNaturalHistorySource(animal));
    renderProfileConnections(animal);

    const photoCredit = document.querySelector("#profile-photo-credit");
    addPhotoCredit(photoCredit, animal);

    const sources = document.querySelector("#profile-sources");
    sources.replaceChildren();
    const naturalHistorySource = getNaturalHistorySource(animal);
    addSourceLink(sources, naturalHistorySource.label, naturalHistorySource.url);
    const iucnLabel = animal.iucnUrl
        ? animal.statusAssessmentDate
            ? `Species assessment (assessed ${animal.statusAssessmentDate}; published ${animal.statusPublicationYear}) — IUCN Red List`
            : `Species assessment (${animal.statusYear}) — IUCN Red List`
        : animal.statusYear === "not verified"
            ? `Species search (status not verified) — IUCN Red List`
            : `Species search — IUCN Red List`;
    addSourceLink(sources, iucnLabel,
        animal.iucnUrl || `https://www.iucnredlist.org/search?query=${encodeURIComponent(animal.scientific)}`);
    if (animal.introductionSourceUrl) {
        addSourceLink(sources, "Nile perch introductions — FishBase", animal.introductionSourceUrl);
    }
    if (animal.classificationSourceUrl) {
        addSourceLink(sources, "Taxonomic classification — Animal Diversity Web", animal.classificationSourceUrl);
    }
    if (animal.kenya) {
        addSourceLink(sources, "Official wildlife information — Kenya Wildlife Service", "https://www.kws.go.ke/");
    }

    const profileImage = document.querySelector("#profile-image");
    profileImage.style.backgroundImage = `url("${animal.image}")`;
    profileImage.setAttribute("role", "img");
    profileImage.setAttribute("aria-label", animal.alt);
    updateProfileNavigation();
    if (isOpeningDialog) animalDialog.showModal();
}

function setFeaturedImageCredits() {
    const lion = animals.find((animal) => animal.id === "lion");
    const turtle = animals.find((animal) => animal.id === "green-turtle");
    if (lion) {
        document.querySelector(".hero-image").style.backgroundImage = `url("${lion.image}")`;
        addPhotoCredit(document.querySelector("#hero-photo-credit"), lion, true);
    }
    if (turtle) {
        document.querySelector(".conservation-visual").style.backgroundImage =
            `linear-gradient(0deg, rgb(17 42 39 / 38%), transparent 42%), url("${turtle.image}")`;
        addPhotoCredit(document.querySelector("#conservation-photo-credit"), turtle, true);
    }
}

function setVeterinaryFeaturePhoto() {
    const wildDog = animals.find((animal) => animal.id === "wild-dog");
    if (!wildDog) return;

    veterinaryFeatureImage.src = wildDog.image;
    veterinaryFeatureImage.alt = wildDog.alt;
    addPhotoCredit(veterinaryPhotoCredit, wildDog, true);
}

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        activeFilter = button.dataset.filter;
        filterButtons.forEach((filterButton) => {
            const isActive = filterButton === button;
            filterButton.classList.toggle("is-active", isActive);
            filterButton.setAttribute("aria-pressed", String(isActive));
        });
        displayedAnimalCount = PAGE_SIZE;
        renderAnimals();
    });
});

searchInput.addEventListener("input", () => {
    displayedAnimalCount = PAGE_SIZE;
    renderAnimals();
});

loadMoreButton.addEventListener("click", () => {
    displayedAnimalCount += PAGE_SIZE;
    renderAnimals();
});

discoverAnotherFactButton.addEventListener("click", showAnotherFeaturedFact);

exploreFactProfileButton.addEventListener("click", () => {
    const featuredEntry = featuredFacts[currentFeaturedFactIndex];
    if (featuredEntry) openAnimalProfile(featuredEntry.animal, true);
});

profileExploreFurther.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link || !profileExploreFurther.contains(link)) return;

    if (link.dataset.featuredFactIndex !== undefined) {
        showFeaturedFact(Number(link.dataset.featuredFactIndex));
    }
    explorerScrollY = null;
    animalDialog.close();
});

animalGrid.addEventListener("click", (event) => {
    const profileButton = event.target.closest("[data-animal-id]");
    if (!profileButton) return;

    const animal = animals.find((entry) => entry.id === profileButton.dataset.animalId);
    if (animal) openAnimalProfile(animal);
});

previousAnimalButton.addEventListener("click", () => navigateAnimalProfile(-1));
nextAnimalButton.addEventListener("click", () => navigateAnimalProfile(1));
backToExplorerButton.addEventListener("click", () => animalDialog.close());
closeDialogButton.addEventListener("click", () => animalDialog.close());

animalDialog.addEventListener("click", (event) => {
    if (event.target === animalDialog) animalDialog.close();
});

animalDialog.addEventListener("close", () => {
    if (explorerScrollY !== null) window.scrollTo(0, explorerScrollY);
    explorerScrollY = null;
    activeAnimalId = null;
});

setFeaturedImageCredits();
setVeterinaryFeaturePhoto();
showFeaturedFact(Math.floor(Math.random() * featuredFacts.length));
renderAnimals();
