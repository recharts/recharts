import{R as e}from"./iframe-DrcbmmTE.js";import{g as l}from"./utils-ePvtT4un.js";import{R as i}from"./ReferenceLine-Umu8DnWB.js";import{R as m}from"./zIndexSlice-C4kRHFcQ.js";import{C as p}from"./ComposedChart-DLBw4Pyi.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Dp3n-ap7.js";import{X as u}from"./XAxis-CpmgTk3e.js";import{Y as h}from"./YAxis-5_rSTIbf.js";import{L as y}from"./Line-DJu_R2wa.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D2Q0u-Ht.js";import"./get-cmkoey9f.js";import"./Layer-BIJsBAse.js";import"./Label-DSDvQFpU.js";import"./Text-Co_Op4vO.js";import"./ZIndexLayer-L6-zwPBi.js";import"./index-B8ocX0Wf.js";import"./index-Goh0PaS4.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BqvmbRvk.js";import"./redux-toolkit.esm-BCFP0bhf.js";import"./CartesianAxis-Dzxmk6rQ.js";import"./types-fx08zSWR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Bnr3CHR6.js";import"./index-Ti_jeQTa.js";import"./index-D36iL68d.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-DH4O18rG.js";import"./axisSelectors-BLw8Datj.js";import"./diverging-BTVZPC3r.js";import"./index-D-h4gSdr.js";import"./fillDefinitions-BZdRTsNK.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./CartesianChart-B4lCh_oA.js";import"./chartDataContext-BHgbNbYK.js";import"./CategoricalChart-Ck_2Qlg9.js";import"./getRadiusAndStrokeWidthFromDot-CDNdSo69.js";import"./Curve-GNVEwwDt.js";import"./step-bj-CW8ky.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-2yGQc4MY.js";import"./dataEntryStyles-CBj08ON9.js";import"./ActivePoints-DRz1HYLR.js";import"./Dot-Bsyh-wK_.js";import"./activeStyles-DYMCMEAV.js";import"./useAnimationId-_1KK6CaT.js";import"./Symbols-bYHIcoW5.js";import"./symbol-D__c1r_d.js";import"./ErrorBarContext-Cf0wYsiW.js";import"./SetGraphicalItem-D7h4Jr8f.js";import"./ActiveShapeUtils-BC6MgN-Y.js";import"./useEffectiveDataKey-BBIokee7.js";const o={className:{control:{type:"text"},table:{type:{summary:"string"},category:"Style"}},ifOverflow:{description:"Defines how to draw this component if it falls partly outside the canvas:\n\n- `discard`: the whole component will not be drawn at all\n- `hidden`: the component will be clipped to the chart plot area\n- `visible`: the component will be drawn completely\n- `extendDomain`: the domain of the overflown axis will be extended such that the whole component fits into the plot area",table:{type:{summary:'"discard" | "extendDomain" | "hidden" | "visible"'},category:"General",defaultValue:{summary:"discard"}},defaultValue:"discard"},label:{description:"Renders a single label.\n\n- `false`: no labels are rendered\n- `string` | `number`: the content of the label\n- `object`: the props of a single Label component, such as `value` and `position`\n- `ReactElement`: a custom SVG label element, such as `<text>` or `<g>`.\n  HTML elements such as `<div>` are not valid inside the chart SVG and may trigger React DOM warnings.\n- `function`: a render function of custom label",table:{type:{summary:"(union of 6 variants)"},category:"General",defaultValue:{summary:"false"}},defaultValue:!1},position:{description:`The position of the reference line when the axis has bandwidth
(e.g., a band scale). This determines where within the band
the line is drawn.`,control:{type:"select"},options:["end","middle","start"],table:{type:{summary:'"end" | "middle" | "start"'},category:"General",defaultValue:{summary:"middle"}},defaultValue:"middle"},segment:{description:"Tuple of coordinates. If defined, renders a diagonal line segment.",table:{type:{summary:"[{ x?: XValueType | undefined; y?: YValueType | undefined; }, { x?: XValueType | undefined; y?: YValueType | undefined; }]"},category:"General"}},shape:{table:{type:{summary:"Function | ReactNode"},category:"General"}},strokeWidth:{description:"The width of the stroke",table:{type:{summary:"number | string"},category:"Style"}},x:{description:`If defined, renders a vertical line on this position.

This value is using your chart's domain, so you will provide a data value instead of a pixel value.
ReferenceLine will internally calculate the correct pixel position.`,table:{type:{summary:"number | string"},category:"General"}},xAxisId:{description:`The id of x-axis which is corresponding to the data.
Required when there are multiple XAxes.`,table:{type:{summary:"number | string"},category:"General",defaultValue:{summary:"0"}},defaultValue:0},y:{description:`If defined, renders a horizontal line on this position.

This value is using your chart's domain, so you will provide a data value instead of a pixel value.
ReferenceLine will internally calculate the correct pixel position.`,table:{type:{summary:"number | string"},category:"General"}},yAxisId:{description:`The id of y-axis which is corresponding to the data.
Required when there are multiple YAxes.`,table:{type:{summary:"number | string"},category:"General",defaultValue:{summary:"0"}},defaultValue:0},zIndex:{description:`Z-Index of this component and its children. The higher the value,
the more on top it will be rendered.
Components with higher zIndex will appear in front of components with lower zIndex.
If undefined or 0, the content is rendered in the default layer without portals.`,control:{type:"number"},table:{type:{summary:"number"},category:"General",defaultValue:{summary:"400"}},defaultValue:400}},fe={argTypes:o,component:i},t={render:s=>e.createElement(m,{width:"100%",height:500},e.createElement(p,{data:d,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(u,{dataKey:"name"}),e.createElement(h,{type:"number"}),e.createElement(i,{...s}),e.createElement(y,{dataKey:"uv"}))),args:{...l(o),y:1520,stroke:"blue",strokeWidth:2,strokeDasharray:"4 1",label:"My example label"}},ge=["API"];var r,a,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <ReferenceLine {...args} />
          <Line dataKey="uv" />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(ReferenceLineArgs),
    y: 1520,
    stroke: 'blue',
    strokeWidth: 2,
    strokeDasharray: '4 1',
    label: 'My example label'
  }
}`,...(n=(a=t.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{t as API,ge as __namedExportsOrder,fe as default};
