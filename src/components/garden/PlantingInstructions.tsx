import {
  TabsContent,
  TabsList,
  TabsRoot,
  TabsTrigger,
} from "@omnidotdev/thornberry/tabs";

import Code from "./Code";
import { CONFIGS } from "./checks";

/**
 * The back of a packet: the config file, in each format Eden reads.
 */
const PlantingInstructions = () => (
  <div className="packet-back" data-tone="sunflower">
    <div className="flap" />
    <h3>Planting instructions</h3>

    <TabsRoot defaultValue={CONFIGS[0].file}>
      <TabsList aria-label="Config format">
        {CONFIGS.map(({ file }) => (
          <TabsTrigger key={file} value={file}>
            {file}
          </TabsTrigger>
        ))}
      </TabsList>

      {CONFIGS.map(({ file, body }) => (
        <TabsContent key={file} value={file}>
          <Code>{body}</Code>
        </TabsContent>
      ))}
    </TabsRoot>

    <p>Commit this file with your code</p>
  </div>
);

export default PlantingInstructions;
