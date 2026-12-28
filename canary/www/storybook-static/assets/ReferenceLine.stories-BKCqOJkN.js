import{R as e}from"./iframe-B_rbGq3-.js";import{g as l}from"./utils-ePvtT4un.js";import{R as i}from"./ReferenceLine-DgwkXisQ.js";import{R as m}from"./zIndexSlice-DQ7pVdRR.js";import{C as p}from"./ComposedChart-Co3GAvkI.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-z6clEGny.js";import{X as u}from"./XAxis-BB1o0prI.js";import{Y as h}from"./YAxis-CDEYZxhu.js";import{L as y}from"./Line-BQRUzb8U.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bcmz-gMC.js";import"./get-DkFe6FfX.js";import"./Layer-Dze7eeYU.js";import"./Label-D8M7JZUc.js";import"./Text-D1yI8Muj.js";import"./ZIndexLayer-Cj92Vshx.js";import"./index-Cyst5W9O.js";import"./index-DewLIGi5.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-CGWN-1g_.js";import"./redux-toolkit.esm-Dt29j-0S.js";import"./getTicks-BoiYSWqk.js";import"./RechartsWrapper-CoC42r7C.js";import"./axisSelectors-DftMuDbh.js";import"./diverging-Dlnc71xB.js";import"./index-6TS4DFW2.js";import"./index-4ccL3uxv.js";import"./renderedTicksSlice-Ct7Yi_2k.js";import"./index-Dkjdih4y.js";import"./fillDefinitions-NXzVAMYj.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./CartesianChart-DB7qV3_1.js";import"./chartDataContext-CdoLWt57.js";import"./CategoricalChart-D71g1yVg.js";import"./CartesianAxis-BxDRCudw.js";import"./tags-1ets24TJ.js";import"./types-D6OpPsGY.js";import"./zoomAnimationRegistry-CCAWZE6T.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-BR5ow9bP.js";import"./step-Dq_NXhm0.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Dk6wJ2gI.js";import"./dataEntryStyles-DgJGgeyD.js";import"./ActivePoints-eGDUy7Iu.js";import"./Dot-Kdhbz0A1.js";import"./Symbols-CQWSMuQ8.js";import"./symbol-Ds1XFfjv.js";import"./activeStyles-CQ84n4Xu.js";import"./ErrorBarContext-Dm7Zrhli.js";import"./SetGraphicalItem-D7wzO_R7.js";import"./useIsDotOffScreen-BPwrNo6g.js";import"./ActiveShapeUtils-3GiNVE48.js";import"./useEffectiveDataKey-CdxDd6Ql.js";const o={className:{control:{type:"text"},table:{type:{summary:"string"},category:"Style"}},ifOverflow:{description:"Defines how to draw this component if it falls partly outside the canvas:\n\n- `discard`: the whole component will not be drawn at all\n- `hidden`: the component will be clipped to the chart plot area\n- `visible`: the component will be drawn completely\n- `extendDomain`: the domain of the overflown axis will be extended such that the whole component fits into the plot area",table:{type:{summary:'"discard" | "extendDomain" | "hidden" | "visible"'},category:"General",defaultValue:{summary:"discard"}},defaultValue:"discard"},label:{description:"Renders a single label.\n\n- `false`: no labels are rendered\n- `string` | `number`: the content of the label\n- `object`: the props of a single Label component, such as `value` and `position`\n- `ReactElement`: a custom SVG label element, such as `<text>` or `<g>`.\n  HTML elements such as `<div>` are not valid inside the chart SVG and may trigger React DOM warnings.\n- `function`: a render function of custom label",table:{type:{summary:"(union of 6 variants)"},category:"General",defaultValue:{summary:"false"}},defaultValue:!1},position:{description:`The position of the reference line when the axis has bandwidth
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
If undefined or 0, the content is rendered in the default layer without portals.`,control:{type:"number"},table:{type:{summary:"number"},category:"General",defaultValue:{summary:"400"}},defaultValue:400}},be={argTypes:o,component:i},t={render:s=>e.createElement(m,{width:"100%",height:500},e.createElement(p,{data:d,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(u,{dataKey:"name"}),e.createElement(h,{type:"number"}),e.createElement(i,{...s}),e.createElement(y,{dataKey:"uv"}))),args:{...l(o),y:1520,stroke:"blue",strokeWidth:2,strokeDasharray:"4 1",label:"My example label"}},we=["API"];var r,a,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(n=(a=t.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{t as API,we as __namedExportsOrder,be as default};
