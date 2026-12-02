import{R as t}from"./iframe-DRblg1iq.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BApvokkp.js";import{R as l}from"./zIndexSlice-1VNgfiIx.js";import{C as x}from"./ComposedChart-C3PcNlH1.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-zqIcoEMd.js";import{L as a}from"./Line-B8d5daL4.js";import{X as c}from"./XAxis-BrIfy6z3.js";import{T as g}from"./Tooltip-FAjHvqNe.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DCj3UfV-.js";import"./get-cmkoey9f.js";import"./Label-B-XJfpdf.js";import"./Text-CpYgVWy9.js";import"./ZIndexLayer-BRBKqlBA.js";import"./index-BCWrKW3W.js";import"./index-DOfVaLbQ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BCH5NvA_.js";import"./redux-toolkit.esm-CRLyhcSY.js";import"./axisSelectors-DgmEbWqt.js";import"./diverging-DFIb94Z1.js";import"./CartesianAxis-DKZ4E9d3.js";import"./Layer-hCAerq6S.js";import"./types-DrJEMYa8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Ci9Zjg3I.js";import"./index-CJI6eVS0.js";import"./index-BraNXv9q.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-B1ZBzOhL.js";import"./index-Vecg3C_w.js";import"./fillDefinitions-CmmWowCI.js";import"./CartesianChart-D5PuMxIp.js";import"./chartDataContext-Nmc8mrg7.js";import"./CategoricalChart-_beCaU-k.js";import"./dataEntryStyles-H1WlsWJJ.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle--5G_Tj_x.js";import"./useAnimationId-DEKjjded.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Cysf2j8k.js";import"./tooltipContext-CfmNdl3Q.js";import"./ErrorBarContext-Bt_DPDrz.js";import"./activeStyles-uHrvxsXI.js";import"./SetGraphicalItem-hMzEW3Lo.js";import"./getZIndexFromUnknown-BSEisiDA.js";import"./useEffectiveDataKey-hFafcB5z.js";import"./useZoomAwareAnimation-DhCENCMO.js";import"./omit-BaCi9l76.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-0ts4N2uQ.js";import"./Curve-iz83YYKQ.js";import"./step-CALQvHKx.js";import"./path-BBMZd4YL.js";import"./ActivePoints-YPuXyjdy.js";import"./Dot-BpwhXDK-.js";import"./Symbols-SLt5SWuZ.js";import"./symbol-DcySZlUF.js";import"./getUniqPayload-B2LiEMsK.js";import"./uniqBy-CBkLYrGl.js";import"./iteratee-DufYBovA.js";import"./Cross-UlN6xNiD.js";import"./Sector-DCOrColY.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Tt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Tt as __namedExportsOrder,Lt as default};
