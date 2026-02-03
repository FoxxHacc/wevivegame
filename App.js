import { useMemo, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const PETS = [
  "Aurora Fox",
  "Bramble Hound",
  "Cinder Cat",
  "Drift Owl",
  "Ember Tortoise",
  "Fable Hare",
  "Glimmer Koi",
  "Hollow Stag",
  "Ivy Finch",
  "Jade Gecko",
  "Kindle Lynx",
  "Lumen Moth",
  "Moss Boar",
  "Nimbus Crane",
  "Opal Otter",
  "Pine Marten",
  "Quartz Crow",
  "River Seal",
  "Sage Viper",
  "Thorn Bear",
];

const CONSTRUCTION_PREFIXES = [
  "Lean",
  "Timber",
  "Stone",
  "Reinforced",
  "Woven",
  "Clay",
  "Glass",
  "Iron",
  "Rope",
  "Weathered",
];

const CONSTRUCTION_TYPES = [
  "Hut",
  "Watchtower",
  "Smokehouse",
  "Garden",
  "Dock",
  "Bridge",
  "Workshop",
  "Granary",
  "Forge",
  "Shelter",
];

const BLOCK_MATERIALS = [
  "Bark",
  "Basalt",
  "Clay",
  "Coal",
  "Copper",
  "Coral",
  "Crystal",
  "Driftwood",
  "Flint",
  "Frost",
  "Granite",
  "Hardened Sand",
  "Iron",
  "Jade",
  "Limestone",
  "Moss",
  "Obsidian",
  "Pine",
  "Quartz",
  "Riverstone",
  "Salt",
  "Slate",
  "Steel",
  "Sulfur",
  "Topaz",
  "Tundra",
  "Vine",
  "Willow",
  "Wool",
];

const ITEM_PREFIXES = [
  "Ashen",
  "Briar",
  "Cinder",
  "Dawn",
  "Echo",
  "Feral",
  "Glimmer",
  "Harbor",
  "Ivory",
  "Juniper",
  "Keen",
  "Lunar",
  "Magma",
  "Nimbus",
  "Oaken",
  "Pioneer",
  "Quiet",
  "Rugged",
  "Solar",
  "Timber",
];

const ITEM_TYPES = [
  "Blade",
  "Bandage",
  "Canteen",
  "Compass",
  "Fishing Kit",
  "Flare",
  "Hammer",
  "Herb",
  "Lantern",
  "Map",
  "Needle",
  "Oil",
  "Pouch",
  "Ration",
  "Rope",
  "Satchel",
  "Seed",
  "Torch",
  "Trap",
];

const BIOOMES = [
  "Shattered Coast",
  "Mosswild",
  "Cinder Flats",
  "Gale Marsh",
  "Crystal Ridge",
  "Duskwater",
  "Warden Pines",
  "Stormglass Lake",
];

const QUESTS = [
  "Find a safe camp before nightfall.",
  "Harvest rare herbs for medicine.",
  "Repair the watchtower for distant scouting.",
  "Rescue a lost traveler in the marsh.",
  "Build a purifier for clean water.",
  "Map the hidden caves beneath the ridge.",
];

const generateConstructions = () => {
  const list = [];
  for (let i = 0; i < 60; i += 1) {
    const prefix = CONSTRUCTION_PREFIXES[i % CONSTRUCTION_PREFIXES.length];
    const type = CONSTRUCTION_TYPES[i % CONSTRUCTION_TYPES.length];
    list.push(`${prefix} ${type} ${i + 1}`);
  }
  return list;
};

const generateBlocks = () => {
  const list = [];
  for (let i = 0; i < 290; i += 1) {
    const material = BLOCK_MATERIALS[i % BLOCK_MATERIALS.length];
    list.push(`${material} Block ${i + 1}`);
  }
  return list;
};

const generateItems = () => {
  const list = [];
  for (let i = 0; i < 190; i += 1) {
    const prefix = ITEM_PREFIXES[i % ITEM_PREFIXES.length];
    const type = ITEM_TYPES[i % ITEM_TYPES.length];
    list.push(`${prefix} ${type} ${i + 1}`);
  }
  return list;
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export default function App() {
  const items = useMemo(generateItems, []);
  const constructions = useMemo(generateConstructions, []);
  const blocks = useMemo(generateBlocks, []);

  const [day, setDay] = useState(1);
  const [health, setHealth] = useState(92);
  const [hunger, setHunger] = useState(40);
  const [thirst, setThirst] = useState(35);
  const [energy, setEnergy] = useState(70);
  const [campMorale, setCampMorale] = useState(58);
  const [inventory, setInventory] = useState(["Ashen Ration 1", "Dawn Canteen 2"]);
  const [log, setLog] = useState([
    "Day 1: You woke up on the Shattered Coast with only a canteen and hope.",
  ]);
  const [showCatalog, setShowCatalog] = useState(false);

  const pushLog = (message) => {
    setLog((prev) => [message, ...prev].slice(0, 8));
  };

  const addInventory = (itemName) => {
    setInventory((prev) => {
      const updated = [itemName, ...prev];
      return updated.slice(0, 12);
    });
  };

  const advanceDay = () => {
    setDay((prev) => prev + 1);
    setEnergy((prev) => clamp(prev - 15, 0, 100));
    setHunger((prev) => clamp(prev + 12, 0, 100));
    setThirst((prev) => clamp(prev + 14, 0, 100));
    setCampMorale((prev) => clamp(prev - 4, 0, 100));
    pushLog("Night falls. You drift into uneasy sleep, listening to the wind.");
  };

  const forage = () => {
    const find = items[Math.floor(Math.random() * items.length)];
    const foundFood = find.includes("Ration") || find.includes("Herb") || find.includes("Seed");
    setEnergy((prev) => clamp(prev - 8, 0, 100));
    setHunger((prev) => clamp(prev - (foundFood ? 10 : 3), 0, 100));
    setCampMorale((prev) => clamp(prev + 3, 0, 100));
    addInventory(find);
    pushLog(`You foraged near the ${BIOOMES[day % BIOOMES.length]} and found ${find}.`);
  };

  const drink = () => {
    setThirst((prev) => clamp(prev - 18, 0, 100));
    setEnergy((prev) => clamp(prev + 6, 0, 100));
    pushLog("You sip from your canteen and feel steadier.");
  };

  const rest = () => {
    setEnergy((prev) => clamp(prev + 20, 0, 100));
    setHealth((prev) => clamp(prev + 6, 0, 100));
    setHunger((prev) => clamp(prev + 4, 0, 100));
    pushLog("You rest by the campfire and regain strength.");
  };

  const craft = () => {
    const build = constructions[Math.floor(Math.random() * constructions.length)];
    setCampMorale((prev) => clamp(prev + 10, 0, 100));
    setEnergy((prev) => clamp(prev - 10, 0, 100));
    pushLog(`You crafted a ${build} to improve camp safety.`);
  };

  const adoptPet = () => {
    const pet = PETS[Math.floor(Math.random() * PETS.length)];
    setCampMorale((prev) => clamp(prev + 12, 0, 100));
    pushLog(`A new companion arrives: ${pet}.`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Wevive</Text>
        <Text style={styles.subtitle}>
          A text-based survival game in React Native.
        </Text>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Survivor Status</Text>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Day</Text>
            <Text style={styles.statValue}>{day}</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Health</Text>
            <Text style={styles.statValue}>{health}</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Hunger</Text>
            <Text style={styles.statValue}>{hunger}</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Thirst</Text>
            <Text style={styles.statValue}>{thirst}</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Energy</Text>
            <Text style={styles.statValue}>{energy}</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Camp Morale</Text>
            <Text style={styles.statValue}>{campMorale}</Text>
          </View>
        </View>

        <View style={styles.actions}>
          <ActionButton label="Forage" onPress={forage} />
          <ActionButton label="Drink" onPress={drink} />
          <ActionButton label="Rest" onPress={rest} />
          <ActionButton label="Craft" onPress={craft} />
          <ActionButton label="Adopt Pet" onPress={adoptPet} />
          <ActionButton label="End Day" onPress={advanceDay} />
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Latest Logs</Text>
          {log.map((entry, index) => (
            <Text key={`${entry}-${index}`} style={styles.logEntry}>
              {entry}
            </Text>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Inventory</Text>
          {inventory.map((item, index) => (
            <Text key={`${item}-${index}`} style={styles.inventoryItem}>
              • {item}
            </Text>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>World Overview</Text>
          <Text style={styles.bodyText}>Biomes: {BIOOMES.join(", ")}</Text>
          <Text style={styles.bodyText}>Active Quests:</Text>
          {QUESTS.map((quest, index) => (
            <Text key={`${quest}-${index}`} style={styles.inventoryItem}>
              • {quest}
            </Text>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Game Catalog</Text>
          <Text style={styles.bodyText}>Pets: {PETS.length}</Text>
          <Text style={styles.bodyText}>Items: {items.length}</Text>
          <Text style={styles.bodyText}>Constructions: {constructions.length}</Text>
          <Text style={styles.bodyText}>Blocks: {blocks.length}</Text>
          <Text style={styles.bodyText}>...and much more to discover.</Text>
          <ActionButton
            label={showCatalog ? "Hide Catalog" : "View Catalog"}
            onPress={() => setShowCatalog((prev) => !prev)}
            small
          />
          {showCatalog ? (
            <View style={styles.catalog}>
              <CatalogSection title="Pets" items={PETS} />
              <CatalogSection title="Items" items={items} />
              <CatalogSection title="Constructions" items={constructions} />
              <CatalogSection title="Blocks" items={blocks} />
            </View>
          ) : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function ActionButton({ label, onPress, small = false }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.actionButton, small && styles.actionButtonSmall]}
    >
      <Text style={styles.actionText}>{label}</Text>
    </TouchableOpacity>
  );
}

function CatalogSection({ title, items }) {
  return (
    <View style={styles.catalogSection}>
      <Text style={styles.catalogTitle}>{title}</Text>
      {items.map((item) => (
        <Text key={item} style={styles.catalogItem}>
          • {item}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0b1118",
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 36,
    fontWeight: "700",
    color: "#f4f7fb",
  },
  subtitle: {
    fontSize: 16,
    color: "#b4c2d3",
    marginTop: 4,
    marginBottom: 18,
  },
  card: {
    backgroundColor: "#151c26",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#253246",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#e7ecf3",
    marginBottom: 10,
  },
  statRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  statLabel: {
    color: "#a3b4c7",
    fontSize: 15,
  },
  statValue: {
    color: "#f4f7fb",
    fontWeight: "600",
    fontSize: 15,
  },
  actions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 16,
  },
  actionButton: {
    backgroundColor: "#2a6df4",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  actionButtonSmall: {
    alignSelf: "flex-start",
    marginTop: 10,
  },
  actionText: {
    color: "#f4f7fb",
    fontWeight: "600",
  },
  logEntry: {
    color: "#c9d4e2",
    marginBottom: 6,
    fontSize: 14,
  },
  inventoryItem: {
    color: "#c9d4e2",
    marginBottom: 4,
    fontSize: 14,
  },
  bodyText: {
    color: "#c9d4e2",
    fontSize: 14,
    marginBottom: 6,
  },
  catalog: {
    marginTop: 12,
  },
  catalogSection: {
    marginBottom: 14,
  },
  catalogTitle: {
    color: "#f4f7fb",
    fontWeight: "600",
    marginBottom: 6,
  },
  catalogItem: {
    color: "#94a5bb",
    fontSize: 13,
    marginBottom: 2,
  },
});
