import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./react-Cv1snl0U.js";import{A as r,j as i}from"./zIndexSlice-DSKZ2-Lu.js";import{n as a,t as o}from"./Tooltip-BqtGOj1i.js";import{n as s,t as c}from"./Brush-BZePkZSj.js";import{n as l,t as u}from"./Line-W0K1cDkR.js";import{n as d,t as f}from"./Area-aJrTu6MW.js";import{n as p,t as m}from"./Bar-BdKIwoIZ.js";import{n as h,t as g}from"./Scatter-HkFNUF9c.js";import{n as _,t as v}from"./ScatterChart-CyptwGCf.js";import{n as y,t as b}from"./ComposedChart-x4UHFxYG.js";import{r as x,t as S}from"./Page-D0Qqgs0_.js";import{n as C,t as w}from"./utils-CtSwg1bo.js";var T;function E(){return(E=t((()=>{T={alwaysShowText:{description:`When true, the start and end index labels are always visible. By
default, they only appear while the user is interacting with the brush
(dragging, hovering, or focused via keyboard).`,control:{type:`boolean`},table:{type:{summary:`boolean`},category:`General`,defaultValue:{summary:`false`}},defaultValue:!1},ariaLabel:{description:`Custom accessible label applied to the brush's traveller handles. If
not provided, one is generated automatically from the data at the
current start and end index.`,control:{type:`text`},table:{type:{summary:`string`},category:`General`}},children:{description:"A small preview rendered inside the brush, showing an overview of the full dataset.\nAdd the graphical items to draw, for example a `Line` or an `Area`.\nThey may be wrapped in a custom component or a fragment, and conditional children\nsuch as `{showPreview && <Area dataKey=\"value\" />}` or `{null}` are allowed.\n\nThe preview uses the main chart's data and layout,\nand its size comes from the Brush `height` and `padding`.\nA graphical item inside the preview can still have its own `data` prop, like it can in the main chart.\nNothing inside the preview changes the main chart: the preview items only affect the preview's own axes.\nAxes inside the preview are ignored: they are not drawn and their props have no effect.\nThe preview uses the settings of the main chart's axis with the same ID, or the default settings if there is none.\n\nYou can also wrap the items in a chart element such as `<AreaChart>`.\nIt makes no difference: the wrapping chart's own `data`, `width`, `height`, `margin` and `layout` props are ignored.",table:{type:{summary:`ReactNode`},category:`General`}},className:{description:`The SVG element's class name.`,control:{type:`text`},table:{type:{summary:`string`},category:`Style`}},dataKey:{description:`The data that you provide via the \`data\` prop is an array of objects.
Each object can have multiple properties, each representing a different data dimension.
Use the \`dataKey\` prop to specify which property (or dimension) to use for this component.

Typically, you will want to have one dataKey on the X axis, and different dataKey on the Y axis,
where they extract different values from the same data objects.

Decides how to extract the value from the data:
- \`string\`: the name of the field in the data object;
- \`number\`: the index of the field in the data;
- \`function\`: a function that receives the data object and returns the value.`,table:{type:{summary:`TypedDataKey<NoInferDataPoint<DataPointType>, DataValueType>`},category:`General`}},dy:{description:`Vertical offset added to the brush's computed y-coordinate.`,table:{type:{summary:`number | string`},category:`General`}},endIndex:{description:`The default end index of brush.
If the option is not set, the end index will be calculated by the length of data.

In a chart with \`ZoomAndPan\`, the zoom viewport ends at this data point, and moves to it
when the prop changes to an index the Brush does not already show. If the option is not set, the
Brush ends at the last data point again when data is added or removed.`,control:{type:`number`},table:{type:{summary:`number`},category:`General`}},fill:{description:`The fill of the brush background: a color, or a {@link RechartsFill} object with an SVG definition,
such as a pattern or a gradient. The travellers use the plain color.`,control:{type:`color`},table:{type:{summary:`RechartsFill | string`},category:`Style`}},gap:{description:"Number of data points to skip between chart refreshes.\n\nIn a chart with `ZoomAndPan`, dragging moves smoothly, and an arrow key moves a traveller to the\nnext data index that is a multiple of `gap`, or to the last one.",control:{type:`number`},table:{type:{summary:`number`},category:`General`,defaultValue:{summary:`1`}},defaultValue:1},height:{description:`Height of the brush in pixels.`,table:{type:{summary:`number | string`},category:`General`,defaultValue:{summary:`40`}},defaultValue:40},leaveTimeOut:{description:`Delay, in milliseconds, after the mouse leaves the brush, before an
in-progress drag interaction is ended.`,control:{type:`number`},table:{type:{summary:`number`},category:`General`,defaultValue:{summary:`1000`}},defaultValue:1e3},onChange:{description:"The handler of changing the active scope of brush.\n\nIn a chart with `ZoomAndPan`, it receives the first and the last data index visible in the zoom\nviewport whenever they change: also when a gesture, `useZoom` or a chart with the same `syncId`\nmoves the viewport. A viewport between two data points reports the one nearest to its middle.",table:{type:{summary:`OnBrushUpdate`},category:`Events`}},onDragEnd:{description:`The handler called when the user finishes dragging a traveller or the
brush slide, receiving the final startIndex and endIndex.

In a chart with \`ZoomAndPan\`, these are the first and the last data index visible in the zoom viewport.`,table:{type:{summary:`OnBrushUpdate`},category:`Events`}},padding:{description:`Padding applied only to the small overview chart rendered inside the
brush (via \`children\`) has no effect on the brush's own position or
size.`,table:{type:{summary:`Padding`},category:`General`,defaultValue:{summary:`{"top":1,"right":1,"bottom":1,"left":1}`}},defaultValue:{top:1,right:1,bottom:1,left:1}},startIndex:{description:`The default start index of brush.
If the option is not set, the start index will be 0.

In a chart with \`ZoomAndPan\`, the zoom viewport starts from this data point, and moves to it
when the prop changes to an index the Brush does not already show. If the option is not set, the
Brush keeps its first index when data is added or removed.`,control:{type:`number`},table:{type:{summary:`number`},category:`General`}},tickFormatter:{description:`The formatter function of ticks.`,table:{type:{summary:`BrushTickFormatter`},category:`General`}},traveller:{description:`Custom element or render function used to render each draggable handle
(the "traveller") at the start and end of the selection. Defaults to a
small rectangle with two vertical lines.`,table:{type:{summary:`Function | ReactNode`},category:`General`}},travellerWidth:{description:`The width of each traveller.`,control:{type:`number`},table:{type:{summary:`number`},category:`General`,defaultValue:{summary:`5`}},defaultValue:5},width:{description:`Width of the brush in pixels.
If undefined, defaults to the chart width.`,table:{type:{summary:`number | string`},category:`General`}},x:{description:`The x-coordinate of brush.
If left undefined, it will be computed from the chart's offset and margins.`,table:{type:{summary:`number | string`},category:`General`}},y:{description:`The y-coordinate of brush.
If left undefined, it will be computed from the chart's offset and margins.`,table:{type:{summary:`number | string`},category:`General`}}}})))()}var D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=t((()=>{D=e(n()),S(),s(),i(),y(),l(),d(),p(),h(),_(),a(),C(),E(),{fireEvent:O,within:k,expect:A}=__STORYBOOK_MODULE_TEST__,j={component:c,argTypes:T},M={render:e=>D.createElement(r,{width:`100%`,height:400},D.createElement(b,{data:x},D.createElement(u,{dataKey:`uv`}),D.createElement(c,e))),args:w(T),play:async({canvasElement:e})=>{let t=(await k(e).findAllByRole(`slider`))[0];A(t).toBeTruthy(),O.mouseDown(t),O.mouseMove(t,{clientX:200}),O.mouseUp(t)}},N={render:e=>D.createElement(r,{width:`100%`,height:400},D.createElement(b,{data:x},D.createElement(u,{dataKey:`uv`}),D.createElement(o,null),D.createElement(c,e,D.createElement(b,null,D.createElement(u,{dataKey:`uv`}))))),args:w(T)},P={render:e=>D.createElement(r,{width:`100%`,height:400},D.createElement(b,{data:x},D.createElement(f,{dataKey:`uv`}),D.createElement(c,e,D.createElement(b,null,D.createElement(f,{dataKey:`uv`}))))),args:w(T)},F={render:e=>D.createElement(r,{width:`100%`,height:400},D.createElement(b,{data:x},D.createElement(m,{dataKey:`uv`}),D.createElement(c,e,D.createElement(b,null,D.createElement(m,{dataKey:`uv`}))))),args:w(T)},I={render:e=>D.createElement(r,{width:`100%`,height:400},D.createElement(v,{data:x},D.createElement(g,{dataKey:`uv`}),D.createElement(c,e,D.createElement(v,null,D.createElement(g,{dataKey:`uv`}))))),args:w(T)},L=[`API`,`PanoramaWithLine`,`PanoramaWithArea`,`PanoramaWithBar`,`PanoramaWithScatter`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => <ResponsiveContainer width="100%" height={400}>
      <ComposedChart data={pageData}>
        <Line dataKey="uv" />
        <Brush {...args} />
      </ComposedChart>
    </ResponsiveContainer>,
  args: getStoryArgsFromArgsTypesObject(BrushArgs),
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);
    const slider = await canvas.findAllByRole('slider');
    const leftSlider = slider[0];
    expect(leftSlider).toBeTruthy();
    fireEvent.mouseDown(leftSlider);
    fireEvent.mouseMove(leftSlider, {
      clientX: 200
    });
    fireEvent.mouseUp(leftSlider);
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => <ResponsiveContainer width="100%" height={400}>
      <ComposedChart data={pageData}>
        <Line dataKey="uv" />
        <Tooltip />
        <Brush {...args}>
          <ComposedChart>
            <Line dataKey="uv" />
          </ComposedChart>
        </Brush>
      </ComposedChart>
    </ResponsiveContainer>,
  args: getStoryArgsFromArgsTypesObject(BrushArgs)
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => <ResponsiveContainer width="100%" height={400}>
      <ComposedChart data={pageData}>
        <Area dataKey="uv" />

        <Brush {...args}>
          <ComposedChart>
            <Area dataKey="uv" />
          </ComposedChart>
        </Brush>
      </ComposedChart>
    </ResponsiveContainer>,
  args: getStoryArgsFromArgsTypesObject(BrushArgs)
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => <ResponsiveContainer width="100%" height={400}>
      <ComposedChart data={pageData}>
        <Bar dataKey="uv" />

        <Brush {...args}>
          <ComposedChart>
            <Bar dataKey="uv" />
          </ComposedChart>
        </Brush>
      </ComposedChart>
    </ResponsiveContainer>,
  args: getStoryArgsFromArgsTypesObject(BrushArgs)
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => <ResponsiveContainer width="100%" height={400}>
      <ScatterChart data={pageData}>
        <Scatter dataKey="uv" />

        <Brush {...args}>
          <ScatterChart>
            <Scatter dataKey="uv" />
          </ScatterChart>
        </Brush>
      </ScatterChart>
    </ResponsiveContainer>,
  args: getStoryArgsFromArgsTypesObject(BrushArgs)
}`,...I.parameters?.docs?.source}}}})))()}R();export{M as API,P as PanoramaWithArea,F as PanoramaWithBar,N as PanoramaWithLine,I as PanoramaWithScatter,L as __namedExportsOrder,j as default};