import{R as t}from"./iframe-CmRgD399.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DwKs3EIb.js";import{R as l}from"./zIndexSlice-B73vcrtS.js";import{C as x}from"./ComposedChart-DLMcvBUm.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Byp87CJu.js";import{L as a}from"./Line-pOkB8uac.js";import{X as c}from"./XAxis-CUkCn6uc.js";import{T as g}from"./Tooltip-D70pPpcM.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ct4ZhpZg.js";import"./get-CjriyByo.js";import"./Label-C47qwOUR.js";import"./Text-DPcL0PwZ.js";import"./ZIndexLayer-CcRFu1CL.js";import"./index-CFiqg9VJ.js";import"./index-COoev-mg.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DUkB9GQe.js";import"./redux-toolkit.esm-cD3C730f.js";import"./axisSelectors-CVBh2ZmV.js";import"./diverging-De9mOPKj.js";import"./CartesianAxis-DVV5YGNZ.js";import"./Layer-Chg0BFk_.js";import"./types-DIYavr-a.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C3u-RNM3.js";import"./index-zr-0PG8C.js";import"./index-N8UVGYoE.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-WdjS1FFC.js";import"./index-LCIhVhqK.js";import"./fillDefinitions-WuGUMZHg.js";import"./CartesianChart-BAfIxIM3.js";import"./chartDataContext-6ETsal6o.js";import"./CategoricalChart-D8bq8NZe.js";import"./dataEntryStyles-KMBfCxyP.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CrLFPJJa.js";import"./useAnimationId-8c3c4Ew8.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BwA1f0yg.js";import"./tooltipContext-DjHyx-qa.js";import"./ErrorBarContext-B9eXcttM.js";import"./activeStyles-DILV6qON.js";import"./SetGraphicalItem-CqXo-M5K.js";import"./getZIndexFromUnknown-Cxk09_ib.js";import"./useEffectiveDataKey-CCx2eMth.js";import"./omit-D5trflHk.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-t0NfrwOw.js";import"./Curve-CNwmlEG1.js";import"./step-BiMt83dw.js";import"./path-BBMZd4YL.js";import"./ActivePoints-EixdLZT_.js";import"./Dot-BIEdy3s5.js";import"./Symbols-BogCKT-f.js";import"./symbol-CceCFxYL.js";import"./getUniqPayload-Bwps61Y2.js";import"./uniqBy-C11OQ2Ve.js";import"./iteratee-CpQpX6CF.js";import"./Cross-C0gbqnXA.js";import"./Sector-Cs6m25i_.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Lt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Lt as __namedExportsOrder,Rt as default};
