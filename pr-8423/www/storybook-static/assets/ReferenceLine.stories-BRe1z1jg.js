import{R as e}from"./iframe-DOiK2aPI.js";import{g as l}from"./utils-ePvtT4un.js";import{R as i}from"./ReferenceLine-W87vXref.js";import{R as m}from"./zIndexSlice-By14QTQN.js";import{C as p}from"./ComposedChart-FE1pEU3E.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-SKGTVnNM.js";import{X as u}from"./XAxis-__zCfcwC.js";import{Y as h}from"./YAxis-BWHAxRmf.js";import{L as y}from"./Line-CHk_D8F1.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-puZZcn8z.js";import"./get-cmkoey9f.js";import"./Layer-D3q8lgri.js";import"./Label-BkSLrTd_.js";import"./Text-DHER5hyi.js";import"./ZIndexLayer-DGfPxYSf.js";import"./index-a6zC5OwM.js";import"./index-VwKEcnBk.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BWCQx1Pb.js";import"./redux-toolkit.esm-BkNLaEqt.js";import"./CartesianAxis-CPqN59iq.js";import"./types-DOOZrly5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Cy7BrhpN.js";import"./index-qnKRFQGB.js";import"./index-CDBP0q5u.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-CXmxJ01Y.js";import"./axisSelectors-VDqjMCQk.js";import"./diverging-NPX7j2Zh.js";import"./index-BkEDgzZL.js";import"./fillDefinitions-NOYTCYdM.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./CartesianChart-CDA2w9kd.js";import"./chartDataContext-PiLdeGcB.js";import"./CategoricalChart-DV2liegb.js";import"./getRadiusAndStrokeWidthFromDot-BwaRAqvL.js";import"./Curve-DE7tAGs_.js";import"./step-pgFilF3a.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-D6Z0PDVN.js";import"./dataEntryStyles-VMmwkDtE.js";import"./ActivePoints-CnTxrG9E.js";import"./Dot-DBpwOLYv.js";import"./activeStyles-DC46qW-Y.js";import"./useAnimationId-CIshetnU.js";import"./Symbols-B4W48Arf.js";import"./symbol-CWfKnGqX.js";import"./ErrorBarContext-C4KTs_yR.js";import"./SetGraphicalItem-CCm3jmNd.js";import"./ActiveShapeUtils-DXoSsRld.js";import"./useEffectiveDataKey-CTi6BF4v.js";const o={className:{control:{type:"text"},table:{type:{summary:"string"},category:"Style"}},ifOverflow:{description:"Defines how to draw this component if it falls partly outside the canvas:\n\n- `discard`: the whole component will not be drawn at all\n- `hidden`: the component will be clipped to the chart plot area\n- `visible`: the component will be drawn completely\n- `extendDomain`: the domain of the overflown axis will be extended such that the whole component fits into the plot area",table:{type:{summary:'"discard" | "extendDomain" | "hidden" | "visible"'},category:"General",defaultValue:{summary:"discard"}},defaultValue:"discard"},label:{description:"Renders a single label.\n\n- `false`: no labels are rendered\n- `string` | `number`: the content of the label\n- `object`: the props of a single Label component, such as `value` and `position`\n- `ReactElement`: a custom SVG label element, such as `<text>` or `<g>`.\n  HTML elements such as `<div>` are not valid inside the chart SVG and may trigger React DOM warnings.\n- `function`: a render function of custom label",table:{type:{summary:"(union of 6 variants)"},category:"General",defaultValue:{summary:"false"}},defaultValue:!1},position:{description:`The position of the reference line when the axis has bandwidth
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
