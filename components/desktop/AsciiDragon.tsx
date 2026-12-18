// Keep each drawing in plain ASCII so it can be selected and pasted into a terminal.
const full = String.raw`    /|                     |\
   /#|                     |#\
  /##/          ^          \##\
  |#(    .     / \     .    )#|
  \01\   |\   /#|#\   /|   /10/
.  \10\  |#\ /#/^\#\ /#|  /01/  .
 \  \01\_ \#V#/ | \#V#/ _/10/  /
  \\ \#10\ \#| /^\ |#/ /01#/ //
   \#\\ \1> \| \|/ |/ <1/ //#/
__  \##\ \0\ \  V  / /0/ /##/  __
\#=-.\##\ \1\ \ | / /1/ /##/.-=#/
 \#\  \##\ \0\ \|/ /0/ /##/  /#/
  \_\  \@@\ \1\ | /1/ /@@/  /_/
 <##:\  \@@> \| v |/ <@@/  /:##>
   \01\__\__/ \ | / \__/__/10/
     \#1/\#\  /#|#\  /#/\1#/
      \V  \0\/  V  \/0/  V/
          /#| o . o |#\
          \#\_______/#/
           V \__V__/ V`;

const compact = String.raw` /|    ^    |\
 \#\/|/|\|\/#/
. \01\/^\/10/ .
 \#\\#\|/#//#/
<#\ @> v <@ /#>
  \/\ /|\ /\/
    |o _ o|
     \/V\/`;

function colorize(art: string) {
  return art.split(/(@+|[01#=]+|[|^Vv]+)/).map((part, index) => {
    if (!part || index % 2 === 0) return part;
    const tone = part[0] === "@" ? "eyes" : /[01#=]/.test(part) ? "scales" : "crest";
    return (
      <span className={tone} key={index}>
        {part}
      </span>
    );
  });
}

const face = colorize(full);
const smallFace = colorize(compact);

export function AsciiDragon() {
  return (
    <pre className="ascii-dragon" aria-hidden="true">
      <span className="full">{face}</span>
      <span className="compact">{smallFace}</span>
    </pre>
  );
}
