import{R as e}from"./iframe-BnJJ8Iji.js";import{g as o}from"./utils-ePvtT4un.js";import{B as r}from"./Brush-BU1L6783.js";import{R as s}from"./zIndexSlice-CENcgDr2.js";import{C as a}from"./ComposedChart-FBEFrkYZ.js";import{p as i}from"./Page-Cj8EiXz7.js";import{L as y}from"./Line-DgrtaWoB.js";import{A as g}from"./Area-NZ-HP9we.js";import{B as f}from"./Bar-B2fMfFf_.js";import{T as O}from"./Tooltip-BAP9p_DY.js";import{S as b}from"./ScatterChart-tWPuXIUK.js";import{S as v}from"./Scatter-_-wUdslt.js";import"./preload-helper-Dp1pzeXC.js";import"./axisSelectors-TfA_qF9l.js";import"./redux-toolkit.esm--ASu6Mig.js";import"./index-0wNA3Fk1.js";import"./index-hGn6SgWX.js";import"./get-DkFe6FfX.js";import"./resolveDefaultProps-CmQedjP_.js";import"./polarAxisSelectors-u7xaUeWH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./Layer-DZl0RKEY.js";import"./Text-VUzLy_Dq.js";import"./ZIndexLayer-BInWz2hr.js";import"./chartDataContext--KVldys1.js";import"./fillDefinitions-XUPI8Ap7.js";import"./CategoricalChart-BN4vmX-M.js";import"./renderedTicksSlice-qft88Z-T.js";import"./index-MDHKQOys.js";import"./index-Dyb-_-3c.js";import"./RechartsWrapper-BCgihKoP.js";import"./index-Cvo1sQvN.js";import"./CartesianChart-BwGDQ9UD.js";import"./getMaxDotSize-7Lr4qrC4.js";import"./dataEntryStyles-Cd7pkLYv.js";import"./Label-Cuj5g3A7.js";import"./Curve-CHeFb_z3.js";import"./types-agFF42PZ.js";import"./step-_6DELxK3.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D40lqvN6.js";import"./ActivePoints-BJgc9Ydq.js";import"./Dot-DEdjkNSV.js";import"./Symbols-CaHC4tBY.js";import"./symbol-D_7ZXiQn.js";import"./activeStyles-B7OZnsm3.js";import"./ErrorBarContext-BnOmNvFR.js";import"./SetGraphicalItem-CJMOAJph.js";import"./ActiveShapeUtils-DpDdOZzO.js";import"./useEffectiveDataKey-DwQjcZwW.js";import"./omit-BqXgNNTz.js";import"./Rectangle-caZ1CS9z.js";import"./util-Dxo8gN5i.js";import"./tooltipContext-BHhW3K-J.js";import"./getZIndexFromUnknown-BTQ4J_rM.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CdL7pt2k.js";import"./Sector-ByGLZSMS.js";const n={alwaysShowText:{description:`When true, the start and end index labels are always visible. By
default, they only appear while the user is interacting with the brush
(dragging, hovering, or focused via keyboard).`,control:{type:"boolean"},table:{type:{summary:"boolean"},category:"General",defaultValue:{summary:"false"}},defaultValue:!1},ariaLabel:{description:`Custom accessible label applied to the brush's traveller handles. If
not provided, one is generated automatically from the data at the
current start and end index.`,control:{type:"text"},table:{type:{summary:"string"},category:"General"}},children:{description:"A small preview rendered inside the brush, showing an overview of the full dataset.\nAdd the graphical items to draw, for example a `Line` or an `Area`.\nThey may be wrapped in a custom component or a fragment, and conditional children\nsuch as `{showPreview && <Area dataKey=\"value\" />}` or `{null}` are allowed.\n\nThe preview uses the main chart's data and layout,\nand its size comes from the Brush `height` and `padding`.\nA graphical item inside the preview can still have its own `data` prop, like it can in the main chart.\nNothing inside the preview changes the main chart: the preview items only affect the preview's own axes.\nAxes inside the preview are ignored: they are not drawn and their props have no effect.\nThe preview uses the settings of the main chart's axis with the same ID, or the default settings if there is none.\n\nYou can also wrap the items in a chart element such as `<AreaChart>`.\nIt makes no difference: the wrapping chart's own `data`, `width`, `height`, `margin` and `layout` props are ignored.",table:{type:{summary:"ReactNode"},category:"General"}},className:{description:"The SVG element's class name.",control:{type:"text"},table:{type:{summary:"string"},category:"Style"}},dataKey:{description:"The data that you provide via the `data` prop is an array of objects.\nEach object can have multiple properties, each representing a different data dimension.\nUse the `dataKey` prop to specify which property (or dimension) to use for this component.\n\nTypically, you will want to have one dataKey on the X axis, and different dataKey on the Y axis,\nwhere they extract different values from the same data objects.\n\nDecides how to extract the value from the data:\n- `string`: the name of the field in the data object;\n- `number`: the index of the field in the data;\n- `function`: a function that receives the data object and returns the value.",table:{type:{summary:"TypedDataKey<NoInferDataPoint<DataPointType>, DataValueType>"},category:"General"}},dy:{description:"Vertical offset added to the brush's computed y-coordinate.",table:{type:{summary:"number | string"},category:"General"}},endIndex:{description:`The default end index of brush.
If the option is not set, the end index will be calculated by the length of data.`,control:{type:"number"},table:{type:{summary:"number"},category:"General"}},fill:{description:`The fill of the brush background: a color, or a {@link RechartsFill} object with an SVG definition,
such as a pattern or a gradient. The travellers use the plain color.`,control:{type:"color"},table:{type:{summary:"RechartsFill | string"},category:"Style"}},gap:{description:"Number of data points to skip between chart refreshes.",control:{type:"number"},table:{type:{summary:"number"},category:"General",defaultValue:{summary:"1"}},defaultValue:1},height:{description:"Height of the brush in pixels.",table:{type:{summary:"number | string"},category:"General",defaultValue:{summary:"40"}},defaultValue:40},leaveTimeOut:{description:`Delay, in milliseconds, after the mouse leaves the brush, before an
in-progress drag interaction is ended.`,control:{type:"number"},table:{type:{summary:"number"},category:"General",defaultValue:{summary:"1000"}},defaultValue:1e3},onChange:{description:"The handler of changing the active scope of brush.",table:{type:{summary:"OnBrushUpdate"},category:"Events"}},onDragEnd:{description:`The handler called when the user finishes dragging a traveller or the
brush slide, receiving the final startIndex and endIndex.`,table:{type:{summary:"OnBrushUpdate"},category:"Events"}},padding:{description:"Padding applied only to the small overview chart rendered inside the\nbrush (via `children`) has no effect on the brush's own position or\nsize.",table:{type:{summary:"Padding"},category:"General",defaultValue:{summary:'{"top":1,"right":1,"bottom":1,"left":1}'}},defaultValue:{top:1,right:1,bottom:1,left:1}},startIndex:{description:`The default start index of brush.
If the option is not set, the start index will be 0.`,control:{type:"number"},table:{type:{summary:"number"},category:"General"}},tickFormatter:{description:"The formatter function of ticks.",table:{type:{summary:"BrushTickFormatter"},category:"General"}},traveller:{description:`Custom element or render function used to render each draggable handle
(the "traveller") at the start and end of the selection. Defaults to a
small rectangle with two vertical lines.`,table:{type:{summary:"Function | ReactNode"},category:"General"}},travellerWidth:{description:"The width of each traveller.",control:{type:"number"},table:{type:{summary:"number"},category:"General",defaultValue:{summary:"5"}},defaultValue:5},width:{description:`Width of the brush in pixels.
If undefined, defaults to the chart width.`,table:{type:{summary:"number | string"},category:"General"}},x:{description:`The x-coordinate of brush.
If left undefined, it will be computed from the chart's offset and margins.`,table:{type:{summary:"number | string"},category:"General"}},y:{description:`The y-coordinate of brush.
If left undefined, it will be computed from the chart's offset and margins.`,table:{type:{summary:"number | string"},category:"General"}}},{fireEvent:u,within:j,expect:F}=__STORYBOOK_MODULE_TEST__,Ye={component:r,argTypes:n},l={render:t=>e.createElement(s,{width:"100%",height:400},e.createElement(a,{data:i},e.createElement(y,{dataKey:"uv"}),e.createElement(r,{...t}))),args:o(n),play:async({canvasElement:t})=>{const m=(await j(t).findAllByRole("slider"))[0];F(m).toBeTruthy(),u.mouseDown(m),u.mouseMove(m,{clientX:200}),u.mouseUp(m)}},d={render:t=>e.createElement(s,{width:"100%",height:400},e.createElement(a,{data:i},e.createElement(y,{dataKey:"uv"}),e.createElement(O,null),e.createElement(r,{...t},e.createElement(a,null,e.createElement(y,{dataKey:"uv"}))))),args:o(n)},h={render:t=>e.createElement(s,{width:"100%",height:400},e.createElement(a,{data:i},e.createElement(g,{dataKey:"uv"}),e.createElement(r,{...t},e.createElement(a,null,e.createElement(g,{dataKey:"uv"}))))),args:o(n)},p={render:t=>e.createElement(s,{width:"100%",height:400},e.createElement(a,{data:i},e.createElement(f,{dataKey:"uv"}),e.createElement(r,{...t},e.createElement(a,null,e.createElement(f,{dataKey:"uv"}))))),args:o(n)},c={render:t=>e.createElement(s,{width:"100%",height:400},e.createElement(b,{data:i},e.createElement(v,{dataKey:"uv"}),e.createElement(r,{...t},e.createElement(b,null,e.createElement(v,{dataKey:"uv"}))))),args:o(n)},ze=["API","PanoramaWithLine","PanoramaWithArea","PanoramaWithBar","PanoramaWithScatter"];var w,C,E;l.parameters={...l.parameters,docs:{...(w=l.parameters)==null?void 0:w.docs,source:{originalSource:`{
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
}`,...(E=(C=l.parameters)==null?void 0:C.docs)==null?void 0:E.source}}};var A,T,S;d.parameters={...d.parameters,docs:{...(A=d.parameters)==null?void 0:A.docs,source:{originalSource:`{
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
}`,...(S=(T=d.parameters)==null?void 0:T.docs)==null?void 0:S.source}}};var B,x,K;h.parameters={...h.parameters,docs:{...(B=h.parameters)==null?void 0:B.docs,source:{originalSource:`{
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
}`,...(K=(x=h.parameters)==null?void 0:x.docs)==null?void 0:K.source}}};var R,G,D;p.parameters={...p.parameters,docs:{...(R=p.parameters)==null?void 0:R.docs,source:{originalSource:`{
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
}`,...(D=(G=p.parameters)==null?void 0:G.docs)==null?void 0:D.source}}};var V,I,P;c.parameters={...c.parameters,docs:{...(V=c.parameters)==null?void 0:V.docs,source:{originalSource:`{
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
}`,...(P=(I=c.parameters)==null?void 0:I.docs)==null?void 0:P.source}}};export{l as API,h as PanoramaWithArea,p as PanoramaWithBar,d as PanoramaWithLine,c as PanoramaWithScatter,ze as __namedExportsOrder,Ye as default};
