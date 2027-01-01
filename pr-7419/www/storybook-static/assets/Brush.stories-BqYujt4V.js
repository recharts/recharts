import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{A,j}from"./zIndexSlice-Bm3BSw0t.js";import{n as e,t as o}from"./Tooltip-2bjvc4H_.js";import{n as s,t as c}from"./Brush-Z_TrRHvT.js";import{n as l,t as u}from"./Line-DnYK2kDr.js";import{n as d,t as f}from"./Area-DzcO4Yd7.js";import{n as p,t as m}from"./Bar-nIBYFy-O.js";import{n as h,t as g}from"./Scatter-BNswDDmv.js";import{n as _,t as v}from"./ScatterChart-DzE89dIL.js";import{n as y,t as b}from"./ComposedChart-CzCHVd2z.js";import{r,t as S}from"./Page-C-AoOFnq.js";import{n as C,t as w}from"./utils-CM7sTEwt.js";var T;function E(){return(E=n((()=>{T={alwaysShowText:{description:`When true, the start and end index labels are always visible. By
default, they only appear while the user is interacting with the brush
(dragging, hovering, or focused via keyboard).`,control:{type:`boolean`},table:{type:{summary:`boolean`},category:`General`,defaultValue:{summary:`false`}},defaultValue:!1},ariaLabel:{description:`Custom accessible label applied to the brush's traveller handles. If
not provided, one is generated automatically from the data at the
current start and end index.

Pass an object to give the start and end traveller separate labels that
stay the same as the values change. Any traveller without its own label
falls back to the generated label.`,table:{type:{summary:`Object | string`},category:`General`}},children:{description:"A small preview rendered inside the brush, showing an overview of the full dataset.\nAdd the graphical items to draw, for example a `Line` or an `Area`.\nThey may be wrapped in a custom component or a fragment, and conditional children\nsuch as `{showPreview && <Area dataKey=\"value\" />}` or `{null}` are allowed.\n\nThe preview uses the main chart's data and layout,\nand its size comes from the Brush `height` and `padding`.\nA graphical item inside the preview can still have its own `data` prop, like it can in the main chart.\nNothing inside the preview changes the main chart: the preview items only affect the preview's own axes.\nAxes inside the preview are ignored: they are not drawn and their props have no effect.\nThe preview uses the settings of the main chart's axis with the same ID, or the default settings if there is none.\n\nYou can also wrap the items in a chart element such as `<AreaChart>`.\nIt makes no difference: the wrapping chart's own `data`, `width`, `height`, `margin` and `layout` props are ignored.",table:{type:{summary:`ReactNode`},category:`General`}},className:{description:`The SVG element's class name.`,control:{type:`text`},table:{type:{summary:`string`},category:`Style`}},dataKey:{description:`The data that you provide via the \`data\` prop is an array of objects.
Each object can have multiple properties, each representing a different data dimension.
Use the \`dataKey\` prop to specify which property (or dimension) to use for this component.

Typically, you will want to have one dataKey on the X axis, and different dataKey on the Y axis,
where they extract different values from the same data objects.

Decides how to extract the value from the data:
- \`string\`: the name of the field in the data object;
- \`number\`: the index of the field in the data;
- \`function\`: a function that receives the data object and returns the value.`,table:{type:{summary:`TypedDataKey<NoInferDataPoint<DataPointType>, DataValueType>`},category:`General`}},dy:{description:`Vertical offset added to the brush's computed y-coordinate.`,table:{type:{summary:`number | string`},category:`General`}},endIndex:{description:`The default end index of brush.
If the option is not set, the end index will be calculated by the length of data.
When data is added or removed, an end on the last data point stays on the last data point,
and any other end keeps its index.

The zoom viewport ends at this data point, and moves to it when the prop changes to an index the
Brush does not already show.`,control:{type:`number`},table:{type:{summary:`number`},category:`General`}},fill:{description:`The fill of the brush background: a color, or a {@link RechartsFill} object with an SVG definition,
such as a pattern or a gradient. The travellers use the plain color.`,control:{type:`color`},table:{type:{summary:`RechartsFill | string`},category:`Style`}},gap:{description:"How far an arrow key moves a traveller: to the next data index that is a multiple of `gap`, or to\nthe last one. Dragging is always smooth.",control:{type:`number`},table:{type:{summary:`number`},category:`General`,defaultValue:{summary:`1`}},defaultValue:1},height:{description:`Height of the brush in pixels.
If undefined, defaults to 40 for a horizontal brush.`,table:{type:{summary:`number | string`},category:`General`}},leaveTimeOut:{description:`@deprecated has no effect, remove it

This prop has no effect: a drag continues outside of the brush until the pointer is released.`,control:{type:`number`},table:{type:{summary:`number`},category:`General`}},onChange:{description:"The handler of changing the active scope of brush. It receives the first and the last visible\ndata index whenever they change, whatever changed them: the Brush itself, a zoom gesture, `useZoom`,\na chart with the same `syncId`, or new data. It is not called for the initial indexes, nor for indexes that\n`startIndex` and `endIndex` ask for.\n\nA bar counts as visible when part of it is. A viewport between two data points reports the one\nnearest to its middle.",table:{type:{summary:`OnBrushUpdate`},category:`Events`}},onDragEnd:{description:`The handler called when the user finishes dragging a traveller or the
brush slide, receiving the first and the last visible data index.`,table:{type:{summary:`OnBrushUpdate`},category:`Events`}},padding:{description:`Padding applied only to the small overview chart rendered inside the
brush (via \`children\`) has no effect on the brush's own position or
size.`,table:{type:{summary:`Padding`},category:`General`,defaultValue:{summary:`{"top":1,"right":1,"bottom":1,"left":1}`}},defaultValue:{top:1,right:1,bottom:1,left:1}},startIndex:{description:`The default start index of brush.
If the option is not set, the start index will be 0.

The zoom viewport starts from this data point, and moves to it when the prop changes to an index
the Brush does not already show. If the option is not set, the Brush keeps its first index when
data is added or removed.`,control:{type:`number`},table:{type:{summary:`number`},category:`General`}},tickFormatter:{description:`The formatter function of ticks.`,table:{type:{summary:`BrushTickFormatter`},category:`General`}},traveller:{description:`Custom element or render function used to render each draggable handle
(the "traveller") at the start and end of the selection. Defaults to a
small rectangle with two vertical lines.`,table:{type:{summary:`Function | ReactNode`},category:`General`}},travellerWidth:{description:`The width of each traveller.`,control:{type:`number`},table:{type:{summary:`number`},category:`General`,defaultValue:{summary:`5`}},defaultValue:5},width:{description:`Width of the brush in pixels.
If undefined, defaults to the chart width.`,table:{type:{summary:`number | string`},category:`General`}},x:{description:`The x-coordinate of brush.
If left undefined, it will be computed from the chart's offset and margins.`,table:{type:{summary:`number | string`},category:`General`}},y:{description:`The y-coordinate of brush.
If left undefined, it will be computed from the chart's offset and margins.`,table:{type:{summary:`number | string`},category:`General`}},zIndex:{description:`Z-Index of this component and its children. The higher the value,
the more on top it will be rendered.
Components with higher zIndex will appear in front of components with lower zIndex.
If undefined or 0, the content is rendered in the default layer without portals.`,control:{type:`number`},table:{type:{summary:`number`},category:`General`,defaultValue:{summary:`0`}},defaultValue:0}}})))()}var D,O,k,x,i,M,N,P,F,I,L;function R(){return(R=n((()=>{D=a(t()),S(),s(),j(),y(),l(),d(),p(),h(),_(),e(),C(),E(),{fireEvent:O,within:k,expect:x}=__STORYBOOK_MODULE_TEST__,i={component:c,argTypes:T},M={render:a=>D.createElement(A,{width:`100%`,height:400},D.createElement(b,{data:r},D.createElement(u,{dataKey:`uv`}),D.createElement(c,a))),args:w(T),play:async({canvasElement:a})=>{let n=(await k(a).findAllByRole(`slider`))[0];x(n).toBeTruthy(),O.mouseDown(n),O.mouseMove(n,{clientX:200}),O.mouseUp(n)}},N={render:a=>D.createElement(A,{width:`100%`,height:400},D.createElement(b,{data:r},D.createElement(u,{dataKey:`uv`}),D.createElement(o,null),D.createElement(c,a,D.createElement(b,null,D.createElement(u,{dataKey:`uv`}))))),args:w(T)},P={render:a=>D.createElement(A,{width:`100%`,height:400},D.createElement(b,{data:r},D.createElement(f,{dataKey:`uv`}),D.createElement(c,a,D.createElement(b,null,D.createElement(f,{dataKey:`uv`}))))),args:w(T)},F={render:a=>D.createElement(A,{width:`100%`,height:400},D.createElement(b,{data:r},D.createElement(m,{dataKey:`uv`}),D.createElement(c,a,D.createElement(b,null,D.createElement(m,{dataKey:`uv`}))))),args:w(T)},I={render:a=>D.createElement(A,{width:`100%`,height:400},D.createElement(v,{data:r},D.createElement(g,{dataKey:`uv`}),D.createElement(c,a,D.createElement(v,null,D.createElement(g,{dataKey:`uv`}))))),args:w(T)},L=[`API`,`PanoramaWithLine`,`PanoramaWithArea`,`PanoramaWithBar`,`PanoramaWithScatter`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source}}}})))()}R();export{M as API,P as PanoramaWithArea,F as PanoramaWithBar,N as PanoramaWithLine,I as PanoramaWithScatter,L as __namedExportsOrder,i as default};