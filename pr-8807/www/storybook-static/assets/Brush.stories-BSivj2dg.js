import{R as e}from"./iframe-DDnBJdyt.js";import{g as o}from"./utils-ePvtT4un.js";import{B as r}from"./Brush-CG4YoZw2.js";import{R as s}from"./zIndexSlice-BZafZpXO.js";import{C as a}from"./ComposedChart-DXeL4ArX.js";import{p as i}from"./Page-Cj8EiXz7.js";import{L as y}from"./Line-NTidIhNs.js";import{A as g}from"./Area-DBWwBaqu.js";import{B as f}from"./Bar-BXDJ1w5T.js";import{T as O}from"./Tooltip-yekM6Pvv.js";import{S as v}from"./ScatterChart-2RlMS-Uh.js";import{S as b}from"./Scatter-SHMKt6S-.js";import"./preload-helper-Dp1pzeXC.js";import"./axisSelectors-B913dJTT.js";import"./redux-toolkit.esm-Cmq3eQcD.js";import"./index-DDeHtpXL.js";import"./index-C4SwMi78.js";import"./get-DkFe6FfX.js";import"./resolveDefaultProps-Db3tlTJ7.js";import"./polarAxisSelectors-E5k9Tjjd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./Layer-DjeBJfUH.js";import"./Text-zIzAReTy.js";import"./ZIndexLayer-BAsnRyH1.js";import"./chartDataContext-B1Lz6mnZ.js";import"./RechartsWrapper-CD4HEhsw.js";import"./index-D5AeoFKi.js";import"./index-i_9K6O37.js";import"./renderedTicksSlice-B8M8u-2J.js";import"./index-D8HuYC4Z.js";import"./fillDefinitions-C8--sTLV.js";import"./CartesianChart-BeIs-PiH.js";import"./CategoricalChart-DIiZQpWY.js";import"./once-Cymp7K-m.js";import"./Curve-B4N2cm69.js";import"./types-Dti_dhAI.js";import"./step-CLq9zs3l.js";import"./path-BBMZd4YL.js";import"./useAnimationId-YR0IGV1q.js";import"./dataEntryStyles-D-_hT1Xz.js";import"./Label-kZlu69Pg.js";import"./ActivePoints-CHO-UNRm.js";import"./Dot-BO4iDfP8.js";import"./Symbols-D_--MT1G.js";import"./symbol-tAB85LL4.js";import"./activeStyles-CGSV1-_s.js";import"./ErrorBarContext-D-XQJj9A.js";import"./SetGraphicalItem-95iwNE9T.js";import"./useIsDotOffScreen-DCrWBP34.js";import"./ActiveShapeUtils-CDIG-M-7.js";import"./useEffectiveDataKey-CgW-z5IC.js";import"./omit-BqXgNNTz.js";import"./Rectangle-CBuf10sL.js";import"./util-Dxo8gN5i.js";import"./tooltipContext-vSnYrduE.js";import"./getZIndexFromUnknown-CQN5YI5t.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CQDj7A4_.js";import"./Sector-D2ALhBiw.js";const n={alwaysShowText:{description:`When true, the start and end index labels are always visible. By
default, they only appear while the user is interacting with the brush
(dragging, hovering, or focused via keyboard).`,control:{type:"boolean"},table:{type:{summary:"boolean"},category:"General",defaultValue:{summary:"false"}},defaultValue:!1},ariaLabel:{description:`Custom accessible label applied to the brush's traveller handles. If
not provided, one is generated automatically from the data at the
current start and end index.`,control:{type:"text"},table:{type:{summary:"string"},category:"General"}},children:{description:"A small preview rendered inside the brush, showing an overview of the full dataset.\nAdd the graphical items to draw, for example a `Line` or an `Area`.\nThey may be wrapped in a custom component or a fragment, and conditional children\nsuch as `{showPreview && <Area dataKey=\"value\" />}` or `{null}` are allowed.\n\nThe preview uses the main chart's data and layout,\nand its size comes from the Brush `height` and `padding`.\nA graphical item inside the preview can still have its own `data` prop, like it can in the main chart.\nNothing inside the preview changes the main chart: the preview items only affect the preview's own axes.\nAxes inside the preview are ignored: they are not drawn and their props have no effect.\nThe preview uses the settings of the main chart's axis with the same ID, or the default settings if there is none.\n\nYou can also wrap the items in a chart element such as `<AreaChart>`.\nIt makes no difference: the wrapping chart's own `data`, `width`, `height`, `margin` and `layout` props are ignored.",table:{type:{summary:"ReactNode"},category:"General"}},className:{description:"The SVG element's class name.",control:{type:"text"},table:{type:{summary:"string"},category:"Style"}},dataKey:{description:"The data that you provide via the `data` prop is an array of objects.\nEach object can have multiple properties, each representing a different data dimension.\nUse the `dataKey` prop to specify which property (or dimension) to use for this component.\n\nTypically, you will want to have one dataKey on the X axis, and different dataKey on the Y axis,\nwhere they extract different values from the same data objects.\n\nDecides how to extract the value from the data:\n- `string`: the name of the field in the data object;\n- `number`: the index of the field in the data;\n- `function`: a function that receives the data object and returns the value.",table:{type:{summary:"TypedDataKey<NoInferDataPoint<DataPointType>, DataValueType>"},category:"General"}},dy:{description:"Vertical offset added to the brush's computed y-coordinate.",table:{type:{summary:"number | string"},category:"General"}},endIndex:{description:`The default end index of brush.
If the option is not set, the end index will be calculated by the length of data.
When data is added or removed, an end on the last data point stays on the last data point,
and any other end keeps its index.

In a chart with \`ZoomAndPan\`, the zoom viewport ends at this data point, and moves to it
when the prop changes to an index the Brush does not already show.`,control:{type:"number"},table:{type:{summary:"number"},category:"General"}},fill:{description:`The fill of the brush background: a color, or a {@link RechartsFill} object with an SVG definition,
such as a pattern or a gradient. The travellers use the plain color.`,control:{type:"color"},table:{type:{summary:"RechartsFill | string"},category:"Style"}},gap:{description:"Number of data points to skip between chart refreshes.\n\nIn a chart with `ZoomAndPan`, dragging moves smoothly, and an arrow key moves a traveller to the\nnext data index that is a multiple of `gap`, or to the last one.",control:{type:"number"},table:{type:{summary:"number"},category:"General",defaultValue:{summary:"1"}},defaultValue:1},height:{description:"Height of the brush in pixels.",table:{type:{summary:"number | string"},category:"General",defaultValue:{summary:"40"}},defaultValue:40},leaveTimeOut:{description:`Delay, in milliseconds, after the mouse leaves the brush, before an
in-progress drag interaction is ended.`,control:{type:"number"},table:{type:{summary:"number"},category:"General",defaultValue:{summary:"1000"}},defaultValue:1e3},onChange:{description:"The handler of changing the active scope of brush. It receives the first and the last selected\ndata index whenever they change, whatever changed them: the Brush itself, `useZoom`, a chart with\nthe same `syncId`, or new data. It is not called for the initial indexes, nor for indexes that\n`startIndex` and `endIndex` ask for.\n\nIn a chart with `ZoomAndPan`, these are the first and the last data index visible in the zoom\nviewport, and gestures change them too. A viewport between two data points reports the one nearest\nto its middle.",table:{type:{summary:"OnBrushUpdate"},category:"Events"}},onDragEnd:{description:`The handler called when the user finishes dragging a traveller or the
brush slide, receiving the final startIndex and endIndex.

In a chart with \`ZoomAndPan\`, these are the first and the last data index visible in the zoom viewport.`,table:{type:{summary:"OnBrushUpdate"},category:"Events"}},padding:{description:"Padding applied only to the small overview chart rendered inside the\nbrush (via `children`) has no effect on the brush's own position or\nsize.",table:{type:{summary:"Padding"},category:"General",defaultValue:{summary:'{"top":1,"right":1,"bottom":1,"left":1}'}},defaultValue:{top:1,right:1,bottom:1,left:1}},startIndex:{description:`The default start index of brush.
If the option is not set, the start index will be 0.

In a chart with \`ZoomAndPan\`, the zoom viewport starts from this data point, and moves to it
when the prop changes to an index the Brush does not already show. If the option is not set, the
Brush keeps its first index when data is added or removed.`,control:{type:"number"},table:{type:{summary:"number"},category:"General"}},tickFormatter:{description:"The formatter function of ticks.",table:{type:{summary:"BrushTickFormatter"},category:"General"}},traveller:{description:`Custom element or render function used to render each draggable handle
(the "traveller") at the start and end of the selection. Defaults to a
small rectangle with two vertical lines.`,table:{type:{summary:"Function | ReactNode"},category:"General"}},travellerWidth:{description:"The width of each traveller.",control:{type:"number"},table:{type:{summary:"number"},category:"General",defaultValue:{summary:"5"}},defaultValue:5},width:{description:`Width of the brush in pixels.
If undefined, defaults to the chart width.`,table:{type:{summary:"number | string"},category:"General"}},x:{description:`The x-coordinate of brush.
If left undefined, it will be computed from the chart's offset and margins.`,table:{type:{summary:"number | string"},category:"General"}},y:{description:`The y-coordinate of brush.
If left undefined, it will be computed from the chart's offset and margins.`,table:{type:{summary:"number | string"},category:"General"}}},{fireEvent:u,within:k,expect:j}=__STORYBOOK_MODULE_TEST__,Xe={component:r,argTypes:n},h={render:t=>e.createElement(s,{width:"100%",height:400},e.createElement(a,{data:i},e.createElement(y,{dataKey:"uv"}),e.createElement(r,{...t}))),args:o(n),play:async({canvasElement:t})=>{const d=(await k(t).findAllByRole("slider"))[0];j(d).toBeTruthy(),u.mouseDown(d),u.mouseMove(d,{clientX:200}),u.mouseUp(d)}},m={render:t=>e.createElement(s,{width:"100%",height:400},e.createElement(a,{data:i},e.createElement(y,{dataKey:"uv"}),e.createElement(O,null),e.createElement(r,{...t},e.createElement(a,null,e.createElement(y,{dataKey:"uv"}))))),args:o(n)},l={render:t=>e.createElement(s,{width:"100%",height:400},e.createElement(a,{data:i},e.createElement(g,{dataKey:"uv"}),e.createElement(r,{...t},e.createElement(a,null,e.createElement(g,{dataKey:"uv"}))))),args:o(n)},p={render:t=>e.createElement(s,{width:"100%",height:400},e.createElement(a,{data:i},e.createElement(f,{dataKey:"uv"}),e.createElement(r,{...t},e.createElement(a,null,e.createElement(f,{dataKey:"uv"}))))),args:o(n)},c={render:t=>e.createElement(s,{width:"100%",height:400},e.createElement(v,{data:i},e.createElement(b,{dataKey:"uv"}),e.createElement(r,{...t},e.createElement(v,null,e.createElement(b,{dataKey:"uv"}))))),args:o(n)},Ye=["API","PanoramaWithLine","PanoramaWithArea","PanoramaWithBar","PanoramaWithScatter"];var w,C,A;h.parameters={...h.parameters,docs:{...(w=h.parameters)==null?void 0:w.docs,source:{originalSource:`{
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
}`,...(A=(C=h.parameters)==null?void 0:C.docs)==null?void 0:A.source}}};var E,x,B;m.parameters={...m.parameters,docs:{...(E=m.parameters)==null?void 0:E.docs,source:{originalSource:`{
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
}`,...(B=(x=m.parameters)==null?void 0:x.docs)==null?void 0:B.source}}};var T,S,I;l.parameters={...l.parameters,docs:{...(T=l.parameters)==null?void 0:T.docs,source:{originalSource:`{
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
}`,...(I=(S=l.parameters)==null?void 0:S.docs)==null?void 0:I.source}}};var K,R,P;p.parameters={...p.parameters,docs:{...(K=p.parameters)==null?void 0:K.docs,source:{originalSource:`{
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
}`,...(V=(D=c.parameters)==null?void 0:D.docs)==null?void 0:V.source}}};export{h as API,l as PanoramaWithArea,p as PanoramaWithBar,m as PanoramaWithLine,c as PanoramaWithScatter,Ye as __namedExportsOrder,Xe as default};
