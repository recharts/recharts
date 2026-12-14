import{R as e}from"./iframe-CY4Z0_RA.js";import{g as o}from"./utils-ePvtT4un.js";import{B as r}from"./Brush-Cf450dgP.js";import{R as s}from"./zIndexSlice-D2pY7E4H.js";import{C as a}from"./ComposedChart-CfKajTWX.js";import{p as i}from"./Page-Cj8EiXz7.js";import{L as y}from"./Line-CmnFA8As.js";import{A as g}from"./Area-Bg9iaqFM.js";import{B as f}from"./Bar-Cs2U6BuM.js";import{T as O}from"./Tooltip-Bke3FCOl.js";import{S as v}from"./ScatterChart-CmYZTsbw.js";import{S as b}from"./Scatter-XRkJN59F.js";import"./preload-helper-Dp1pzeXC.js";import"./axisSelectors-l3Q36Ekl.js";import"./redux-toolkit.esm-C44__jzD.js";import"./index-Ej4RehL6.js";import"./index-DPYC6--v.js";import"./get-DkFe6FfX.js";import"./resolveDefaultProps-m--B45hE.js";import"./polarAxisSelectors-XDk_aKiL.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./Layer-BDBljO_L.js";import"./Text-wKowEE15.js";import"./ZIndexLayer-D8ZHFKY5.js";import"./chartDataContext-BVaPhQzM.js";import"./fillDefinitions-D0U4cR6f.js";import"./CategoricalChart-DVYLVC76.js";import"./renderedTicksSlice-CfEhw_RR.js";import"./index-DYvLCm7o.js";import"./index-DMG5AlQO.js";import"./RechartsWrapper-zR0tgIma.js";import"./index-CcMIWzN2.js";import"./CartesianChart-DKYMSPmI.js";import"./getRadiusAndStrokeWidthFromDot-D1fEq0Js.js";import"./Curve-yv-gADZY.js";import"./types-D0q14qsf.js";import"./step-D5lM4aVV.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BIYmaS9C.js";import"./dataEntryStyles-Bk06bQ8k.js";import"./Label-RxhzHBvv.js";import"./ActivePoints-DraRhgUT.js";import"./Dot-CgpZwxTJ.js";import"./activeStyles-Cf1_gtoE.js";import"./Symbols-DQmahrbq.js";import"./symbol-Dkof8Q0d.js";import"./ErrorBarContext-DbONwNqj.js";import"./SetGraphicalItem-ToXDObS1.js";import"./ActiveShapeUtils-BiaOaI_n.js";import"./useEffectiveDataKey-xMYXK2mz.js";import"./omit-BqXgNNTz.js";import"./Rectangle-ClGjJJNE.js";import"./util-Dxo8gN5i.js";import"./tooltipContext-DXnSZTHe.js";import"./getZIndexFromUnknown-BhESoNMV.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BHsjmP7n.js";import"./Sector-BZgFt-Ag.js";const n={alwaysShowText:{description:`When true, the start and end index labels are always visible. By
default, they only appear while the user is interacting with the brush
(dragging, hovering, or focused via keyboard).`,control:{type:"boolean"},table:{type:{summary:"boolean"},category:"General",defaultValue:{summary:"false"}},defaultValue:!1},ariaLabel:{description:`Custom accessible label applied to the brush's traveller handles. If
not provided, one is generated automatically from the data at the
current start and end index.`,control:{type:"text"},table:{type:{summary:"string"},category:"General"}},children:{description:"A small preview rendered inside the brush, showing an overview of the full dataset.\nAdd the graphical items to draw, for example a `Line` or an `Area`.\nThey may be wrapped in a custom component or a fragment, and conditional children\nsuch as `{showPreview && <Area dataKey=\"value\" />}` or `{null}` are allowed.\n\nThe preview uses the main chart's data and layout,\nand its size comes from the Brush `height` and `padding`.\nA graphical item inside the preview can still have its own `data` prop, like it can in the main chart.\nNothing inside the preview changes the main chart: the preview items only affect the preview's own axes.\nAxes inside the preview are ignored: they are not drawn and their props have no effect.\nThe preview uses the settings of the main chart's axis with the same ID, or the default settings if there is none.\n\nYou can also wrap the items in a chart element such as `<AreaChart>`.\nIt makes no difference: the wrapping chart's own `data`, `width`, `height`, `margin` and `layout` props are ignored.",table:{type:{summary:"ReactNode"},category:"General"}},className:{description:"The SVG element's class name.",control:{type:"text"},table:{type:{summary:"string"},category:"Style"}},dataKey:{description:"The data that you provide via the `data` prop is an array of objects.\nEach object can have multiple properties, each representing a different data dimension.\nUse the `dataKey` prop to specify which property (or dimension) to use for this component.\n\nTypically, you will want to have one dataKey on the X axis, and different dataKey on the Y axis,\nwhere they extract different values from the same data objects.\n\nDecides how to extract the value from the data:\n- `string`: the name of the field in the data object;\n- `number`: the index of the field in the data;\n- `function`: a function that receives the data object and returns the value.",table:{type:{summary:"TypedDataKey<NoInferDataPoint<DataPointType>, DataValueType>"},category:"General"}},dy:{description:"Vertical offset added to the brush's computed y-coordinate.",table:{type:{summary:"number | string"},category:"General"}},endIndex:{description:`The default end index of brush.
If the option is not set, the end index will be calculated by the length of data.

In a chart with \`ZoomAndPan\`, the zoom viewport ends at this data point, and moves to it
when the prop changes to an index the Brush does not already show.`,control:{type:"number"},table:{type:{summary:"number"},category:"General"}},fill:{description:`The fill of the brush background: a color, or a {@link RechartsFill} object with an SVG definition,
such as a pattern or a gradient. The travellers use the plain color.`,control:{type:"color"},table:{type:{summary:"RechartsFill | string"},category:"Style"}},gap:{description:"Number of data points to skip between chart refreshes.\n\nIn a chart with `ZoomAndPan`, dragging moves smoothly, and an arrow key moves a traveller to the\nnext data index that is a multiple of `gap`, or to the last one.",control:{type:"number"},table:{type:{summary:"number"},category:"General",defaultValue:{summary:"1"}},defaultValue:1},height:{description:"Height of the brush in pixels.",table:{type:{summary:"number | string"},category:"General",defaultValue:{summary:"40"}},defaultValue:40},leaveTimeOut:{description:`Delay, in milliseconds, after the mouse leaves the brush, before an
in-progress drag interaction is ended.`,control:{type:"number"},table:{type:{summary:"number"},category:"General",defaultValue:{summary:"1000"}},defaultValue:1e3},onChange:{description:"The handler of changing the active scope of brush.\n\nIn a chart with `ZoomAndPan`, it receives the data indexes nearest to the edges of the zoom\nviewport, the lower one as `startIndex`, whenever they change: also when a gesture, `useZoom`\nor a chart with the same `syncId` moves the viewport.",table:{type:{summary:"OnBrushUpdate"},category:"Events"}},onDragEnd:{description:`The handler called when the user finishes dragging a traveller or the
brush slide, receiving the final startIndex and endIndex.

In a chart with \`ZoomAndPan\`, these are the data indexes nearest to the edges of the zoom viewport.`,table:{type:{summary:"OnBrushUpdate"},category:"Events"}},padding:{description:"Padding applied only to the small overview chart rendered inside the\nbrush (via `children`) has no effect on the brush's own position or\nsize.",table:{type:{summary:"Padding"},category:"General",defaultValue:{summary:'{"top":1,"right":1,"bottom":1,"left":1}'}},defaultValue:{top:1,right:1,bottom:1,left:1}},startIndex:{description:`The default start index of brush.
If the option is not set, the start index will be 0.

In a chart with \`ZoomAndPan\`, the zoom viewport starts from this data point, and moves to it
when the prop changes to an index the Brush does not already show.`,control:{type:"number"},table:{type:{summary:"number"},category:"General"}},tickFormatter:{description:"The formatter function of ticks.",table:{type:{summary:"BrushTickFormatter"},category:"General"}},traveller:{description:`Custom element or render function used to render each draggable handle
(the "traveller") at the start and end of the selection. Defaults to a
small rectangle with two vertical lines.`,table:{type:{summary:"Function | ReactNode"},category:"General"}},travellerWidth:{description:"The width of each traveller.",control:{type:"number"},table:{type:{summary:"number"},category:"General",defaultValue:{summary:"5"}},defaultValue:5},width:{description:`Width of the brush in pixels.
If undefined, defaults to the chart width.`,table:{type:{summary:"number | string"},category:"General"}},x:{description:`The x-coordinate of brush.
If left undefined, it will be computed from the chart's offset and margins.`,table:{type:{summary:"number | string"},category:"General"}},y:{description:`The y-coordinate of brush.
If left undefined, it will be computed from the chart's offset and margins.`,table:{type:{summary:"number | string"},category:"General"}}},{fireEvent:u,within:j,expect:F}=__STORYBOOK_MODULE_TEST__,Me={component:r,argTypes:n},m={render:t=>e.createElement(s,{width:"100%",height:400},e.createElement(a,{data:i},e.createElement(y,{dataKey:"uv"}),e.createElement(r,{...t}))),args:o(n),play:async({canvasElement:t})=>{const d=(await j(t).findAllByRole("slider"))[0];F(d).toBeTruthy(),u.mouseDown(d),u.mouseMove(d,{clientX:200}),u.mouseUp(d)}},h={render:t=>e.createElement(s,{width:"100%",height:400},e.createElement(a,{data:i},e.createElement(y,{dataKey:"uv"}),e.createElement(O,null),e.createElement(r,{...t},e.createElement(a,null,e.createElement(y,{dataKey:"uv"}))))),args:o(n)},l={render:t=>e.createElement(s,{width:"100%",height:400},e.createElement(a,{data:i},e.createElement(g,{dataKey:"uv"}),e.createElement(r,{...t},e.createElement(a,null,e.createElement(g,{dataKey:"uv"}))))),args:o(n)},p={render:t=>e.createElement(s,{width:"100%",height:400},e.createElement(a,{data:i},e.createElement(f,{dataKey:"uv"}),e.createElement(r,{...t},e.createElement(a,null,e.createElement(f,{dataKey:"uv"}))))),args:o(n)},c={render:t=>e.createElement(s,{width:"100%",height:400},e.createElement(v,{data:i},e.createElement(b,{dataKey:"uv"}),e.createElement(r,{...t},e.createElement(v,null,e.createElement(b,{dataKey:"uv"}))))),args:o(n)},Xe=["API","PanoramaWithLine","PanoramaWithArea","PanoramaWithBar","PanoramaWithScatter"];var w,C,A;m.parameters={...m.parameters,docs:{...(w=m.parameters)==null?void 0:w.docs,source:{originalSource:`{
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
}`,...(A=(C=m.parameters)==null?void 0:C.docs)==null?void 0:A.source}}};var E,T,x;h.parameters={...h.parameters,docs:{...(E=h.parameters)==null?void 0:E.docs,source:{originalSource:`{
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
}`,...(x=(T=h.parameters)==null?void 0:T.docs)==null?void 0:x.source}}};var B,S,K;l.parameters={...l.parameters,docs:{...(B=l.parameters)==null?void 0:B.docs,source:{originalSource:`{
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
}`,...(K=(S=l.parameters)==null?void 0:S.docs)==null?void 0:K.source}}};var I,R,P;p.parameters={...p.parameters,docs:{...(I=p.parameters)==null?void 0:I.docs,source:{originalSource:`{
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
}`,...(P=(R=p.parameters)==null?void 0:R.docs)==null?void 0:P.source}}};var G,D,V;c.parameters={...c.parameters,docs:{...(G=c.parameters)==null?void 0:G.docs,source:{originalSource:`{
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
}`,...(V=(D=c.parameters)==null?void 0:D.docs)==null?void 0:V.source}}};export{m as API,l as PanoramaWithArea,p as PanoramaWithBar,h as PanoramaWithLine,c as PanoramaWithScatter,Xe as __namedExportsOrder,Me as default};
