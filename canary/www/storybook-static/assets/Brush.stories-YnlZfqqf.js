import{R as e}from"./iframe-BfRGPKLQ.js";import{g as o}from"./utils-ePvtT4un.js";import{B as r}from"./Brush-Bu1M3t7M.js";import{R as s}from"./zIndexSlice-Bu-NM4GC.js";import{C as a}from"./ComposedChart-RDb-Hb1F.js";import{p as i}from"./Page-Cj8EiXz7.js";import{L as y}from"./Line-PQSy_jin.js";import{A as g}from"./Area-CkJx19Ya.js";import{B as f}from"./Bar-BxInEB9a.js";import{T as j}from"./Tooltip-k2FrlzUt.js";import{S as v}from"./ScatterChart-C5SQuWR6.js";import{S as b}from"./Scatter-8FejSksl.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-Bz2xmqrs.js";import"./resolveDefaultProps-C_Lgy1ay.js";import"./get-DkFe6FfX.js";import"./Text-BHdSde-d.js";import"./ZIndexLayer-CRyqotxg.js";import"./index-CFllRAwO.js";import"./index-B9s4mQUi.js";import"./chartDataContext-CBqoVFju.js";import"./RechartsWrapper-BqMTOqeH.js";import"./axisSelectors-Bsx-xvtO.js";import"./redux-toolkit.esm-CEzmXQei.js";import"./viewport-2fOOKqPt.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DSQj_q8-.js";import"./index-DlYgn_1-.js";import"./renderedTicksSlice-CNB3-SbT.js";import"./index-CWVZVKct.js";import"./fillDefinitions-Bmb-EJ1V.js";import"./zoomAnimationRegistry-BRqCAX8H.js";import"./getTicks-BwWk7RBL.js";import"./CategoricalChart-DQONQlFO.js";import"./getZIndexFromUnknown-Bu66-Sfj.js";import"./CartesianChart-CjUVrEYX.js";import"./once-Cymp7K-m.js";import"./Curve-Cn5AZNM2.js";import"./types-DyXSNauQ.js";import"./step-CNfiRDhP.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CtIpsBFP.js";import"./dataEntryStyles-DQgJ28as.js";import"./Label-C8AXV86s.js";import"./ActivePoints-ETSTJXvS.js";import"./Dot-B0VqCr6n.js";import"./Symbols-7X4rGx3n.js";import"./symbol-Ryv2FHI8.js";import"./activeStyles-BihZL2yT.js";import"./ErrorBarContext-thBd6akJ.js";import"./SetGraphicalItem-kgAWV5vp.js";import"./useIsDotOffScreen-DhF9gnq8.js";import"./ActiveShapeUtils-D08k6JDk.js";import"./useEffectiveDataKey-B4YVjAgl.js";import"./omit-BqXgNNTz.js";import"./Rectangle-D-DRlKka.js";import"./util-Dxo8gN5i.js";import"./tooltipContext-2bN7Sfd9.js";import"./activeRowSelectors-Ct_l6xDz.js";import"./combineBarPosition-DlXFKurK.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-i8PKlBwn.js";import"./Sector-g1KXo7a2.js";const n={alwaysShowText:{description:`When true, the start and end index labels are always visible. By
default, they only appear while the user is interacting with the brush
(dragging, hovering, or focused via keyboard).`,control:{type:"boolean"},table:{type:{summary:"boolean"},category:"General",defaultValue:{summary:"false"}},defaultValue:!1},ariaLabel:{description:`Custom accessible label applied to the brush's traveller handles. If
not provided, one is generated automatically from the data at the
current start and end index.

Pass an object to give the start and end traveller separate labels that
stay the same as the values change. Any traveller without its own label
falls back to the generated label.`,table:{type:{summary:"Object | string"},category:"General"}},children:{description:"A small preview rendered inside the brush, showing an overview of the full dataset.\nAdd the graphical items to draw, for example a `Line` or an `Area`.\nThey may be wrapped in a custom component or a fragment, and conditional children\nsuch as `{showPreview && <Area dataKey=\"value\" />}` or `{null}` are allowed.\n\nThe preview uses the main chart's data and layout,\nand its size comes from the Brush `height` and `padding`.\nA graphical item inside the preview can still have its own `data` prop, like it can in the main chart.\nNothing inside the preview changes the main chart: the preview items only affect the preview's own axes.\nAxes inside the preview are ignored: they are not drawn and their props have no effect.\nThe preview uses the settings of the main chart's axis with the same ID, or the default settings if there is none.\n\nYou can also wrap the items in a chart element such as `<AreaChart>`.\nIt makes no difference: the wrapping chart's own `data`, `width`, `height`, `margin` and `layout` props are ignored.",table:{type:{summary:"ReactNode"},category:"General"}},className:{description:"The SVG element's class name.",control:{type:"text"},table:{type:{summary:"string"},category:"Style"}},dataKey:{description:"The data that you provide via the `data` prop is an array of objects.\nEach object can have multiple properties, each representing a different data dimension.\nUse the `dataKey` prop to specify which property (or dimension) to use for this component.\n\nTypically, you will want to have one dataKey on the X axis, and different dataKey on the Y axis,\nwhere they extract different values from the same data objects.\n\nDecides how to extract the value from the data:\n- `string`: the name of the field in the data object;\n- `number`: the index of the field in the data;\n- `function`: a function that receives the data object and returns the value.",table:{type:{summary:"TypedDataKey<NoInferDataPoint<DataPointType>, DataValueType>"},category:"General"}},dy:{description:"Vertical offset added to the brush's computed y-coordinate.",table:{type:{summary:"number | string"},category:"General"}},endIndex:{description:`The default end index of brush.
If the option is not set, the end index will be calculated by the length of data.
When data is added or removed, an end on the last data point stays on the last data point,
and any other end keeps its index.

The zoom viewport ends at this data point, and moves to it when the prop changes to an index the
Brush does not already show.`,control:{type:"number"},table:{type:{summary:"number"},category:"General"}},fill:{description:`The fill of the brush background: a color, or a {@link RechartsFill} object with an SVG definition,
such as a pattern or a gradient. The travellers use the plain color.`,control:{type:"color"},table:{type:{summary:"RechartsFill | string"},category:"Style"}},gap:{description:"How far an arrow key moves a traveller: to the next data index that is a multiple of `gap`, or to\nthe last one. Dragging is always smooth.",control:{type:"number"},table:{type:{summary:"number"},category:"General",defaultValue:{summary:"1"}},defaultValue:1},height:{description:`Height of the brush in pixels.
If undefined, defaults to 40 for a horizontal brush.`,table:{type:{summary:"number | string"},category:"General"}},leaveTimeOut:{description:`@deprecated has no effect, remove it

This prop has no effect: a drag continues outside of the brush until the pointer is released.`,control:{type:"number"},table:{type:{summary:"number"},category:"General"}},onChange:{description:"The handler of changing the active scope of brush. It receives the first and the last visible\ndata index whenever they change, whatever changed them: the Brush itself, a zoom gesture, `useZoom`,\na chart with the same `syncId`, or new data. It is not called for the initial indexes, nor for indexes that\n`startIndex` and `endIndex` ask for.\n\nA bar counts as visible when part of it is. A viewport between two data points reports the one\nnearest to its middle.",table:{type:{summary:"OnBrushUpdate"},category:"Events"}},onDragEnd:{description:`The handler called when the user finishes dragging a traveller or the
brush slide, receiving the first and the last visible data index.`,table:{type:{summary:"OnBrushUpdate"},category:"Events"}},padding:{description:"Padding applied only to the small overview chart rendered inside the\nbrush (via `children`) has no effect on the brush's own position or\nsize.",table:{type:{summary:"Padding"},category:"General",defaultValue:{summary:'{"top":1,"right":1,"bottom":1,"left":1}'}},defaultValue:{top:1,right:1,bottom:1,left:1}},startIndex:{description:`The default start index of brush.
If the option is not set, the start index will be 0.

The zoom viewport starts from this data point, and moves to it when the prop changes to an index
the Brush does not already show. If the option is not set, the Brush keeps its first index when
data is added or removed.`,control:{type:"number"},table:{type:{summary:"number"},category:"General"}},tickFormatter:{description:"The formatter function of ticks.",table:{type:{summary:"BrushTickFormatter"},category:"General"}},traveller:{description:`Custom element or render function used to render each draggable handle
(the "traveller") at the start and end of the selection. Defaults to a
small rectangle with two vertical lines.`,table:{type:{summary:"Function | ReactNode"},category:"General"}},travellerWidth:{description:"The width of each traveller.",control:{type:"number"},table:{type:{summary:"number"},category:"General",defaultValue:{summary:"5"}},defaultValue:5},width:{description:`Width of the brush in pixels.
If undefined, defaults to the chart width.`,table:{type:{summary:"number | string"},category:"General"}},x:{description:`The x-coordinate of brush.
If left undefined, it will be computed from the chart's offset and margins.`,table:{type:{summary:"number | string"},category:"General"}},y:{description:`The y-coordinate of brush.
If left undefined, it will be computed from the chart's offset and margins.`,table:{type:{summary:"number | string"},category:"General"}},zIndex:{description:`Z-Index of this component and its children. The higher the value,
the more on top it will be rendered.
Components with higher zIndex will appear in front of components with lower zIndex.
If undefined or 0, the content is rendered in the default layer without portals.`,control:{type:"number"},table:{type:{summary:"number"},category:"General",defaultValue:{summary:"0"}},defaultValue:0}},{fireEvent:u,within:V,expect:k}=__STORYBOOK_MODULE_TEST__,Je={component:r,argTypes:n},h={render:t=>e.createElement(s,{width:"100%",height:400},e.createElement(a,{data:i},e.createElement(y,{dataKey:"uv"}),e.createElement(r,{...t}))),args:o(n),play:async({canvasElement:t})=>{const d=(await V(t).findAllByRole("slider"))[0];k(d).toBeTruthy(),u.mouseDown(d),u.mouseMove(d,{clientX:200}),u.mouseUp(d)}},l={render:t=>e.createElement(s,{width:"100%",height:400},e.createElement(a,{data:i},e.createElement(y,{dataKey:"uv"}),e.createElement(j,null),e.createElement(r,{...t},e.createElement(a,null,e.createElement(y,{dataKey:"uv"}))))),args:o(n)},m={render:t=>e.createElement(s,{width:"100%",height:400},e.createElement(a,{data:i},e.createElement(g,{dataKey:"uv"}),e.createElement(r,{...t},e.createElement(a,null,e.createElement(g,{dataKey:"uv"}))))),args:o(n)},p={render:t=>e.createElement(s,{width:"100%",height:400},e.createElement(a,{data:i},e.createElement(f,{dataKey:"uv"}),e.createElement(r,{...t},e.createElement(a,null,e.createElement(f,{dataKey:"uv"}))))),args:o(n)},c={render:t=>e.createElement(s,{width:"100%",height:400},e.createElement(v,{data:i},e.createElement(b,{dataKey:"uv"}),e.createElement(r,{...t},e.createElement(v,null,e.createElement(b,{dataKey:"uv"}))))),args:o(n)},Qe=["API","PanoramaWithLine","PanoramaWithArea","PanoramaWithBar","PanoramaWithScatter"];var w,C,E;h.parameters={...h.parameters,docs:{...(w=h.parameters)==null?void 0:w.docs,source:{originalSource:`{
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
}`,...(E=(C=h.parameters)==null?void 0:C.docs)==null?void 0:E.source}}};var x,A,T;l.parameters={...l.parameters,docs:{...(x=l.parameters)==null?void 0:x.docs,source:{originalSource:`{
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
}`,...(T=(A=l.parameters)==null?void 0:A.docs)==null?void 0:T.source}}};var B,S,I;m.parameters={...m.parameters,docs:{...(B=m.parameters)==null?void 0:B.docs,source:{originalSource:`{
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
}`,...(I=(S=m.parameters)==null?void 0:S.docs)==null?void 0:I.source}}};var K,R,G;p.parameters={...p.parameters,docs:{...(K=p.parameters)==null?void 0:K.docs,source:{originalSource:`{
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
}`,...(G=(R=p.parameters)==null?void 0:R.docs)==null?void 0:G.source}}};var D,P,O;c.parameters={...c.parameters,docs:{...(D=c.parameters)==null?void 0:D.docs,source:{originalSource:`{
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
}`,...(O=(P=c.parameters)==null?void 0:P.docs)==null?void 0:O.source}}};export{h as API,m as PanoramaWithArea,p as PanoramaWithBar,l as PanoramaWithLine,c as PanoramaWithScatter,Qe as __namedExportsOrder,Je as default};
