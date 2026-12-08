import{R as t}from"./iframe-C_6BDJOA.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CrfnFu3K.js";import{R as l}from"./zIndexSlice-DiLkWL0U.js";import{C as x}from"./ComposedChart-DoEq2iYz.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-ChW0VWSS.js";import{L as a}from"./Line-BFxp9aEk.js";import{X as c}from"./XAxis-gEzW0p60.js";import{T as g}from"./Tooltip-CEoHYrw1.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-De88cT5C.js";import"./get-cmkoey9f.js";import"./Label-DrsLfH4m.js";import"./Text-BPlTzEdv.js";import"./ZIndexLayer-BZ9ItaCV.js";import"./index-BTkRzgzL.js";import"./index-DNbLWeIT.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CgEMcRpg.js";import"./redux-toolkit.esm-DCoCIxcG.js";import"./axisSelectors-ZzaxnRG9.js";import"./diverging-COo-5mUm.js";import"./CartesianAxis-ZLZ0ToR4.js";import"./Layer-B0vt_DHR.js";import"./types-CldzI1so.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-1dKL1LxD.js";import"./index-CJq-pEsS.js";import"./index-CGjq_sgr.js";import"./RechartsWrapper-CYM287mw.js";import"./index-Dw6pRj_L.js";import"./fillDefinitions-JZCbMWbG.js";import"./CartesianChart-i7Ih79-y.js";import"./chartDataContext-C_d4Ue9W.js";import"./CategoricalChart-Ba61VNO_.js";import"./dataEntryStyles-BvwWeU3f.js";import"./Rectangle-Dy5Me59q.js";import"./useAnimationId-Ba0--UMm.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B5_sFJuT.js";import"./tooltipContext-DWLuGbz2.js";import"./ErrorBarContext-mbp79UiM.js";import"./activeStyles-DbGvNQUm.js";import"./SetGraphicalItem-BFLAM1ml.js";import"./getZIndexFromUnknown-CtApXPpf.js";import"./useEffectiveDataKey-BrdScKwN.js";import"./useZoomAwareAnimation-BXnmmtrF.js";import"./omit-CIBA9WxC.js";import"./isArguments-CajpvG9w.js";import"./getRadiusAndStrokeWidthFromDot-Ck5XpWEY.js";import"./Curve-CzYLqnGI.js";import"./step-PjvSxoOB.js";import"./path-BBMZd4YL.js";import"./ActivePoints-KWZJ0yfF.js";import"./Dot-CugENm2B.js";import"./Symbols-CBYUI5G4.js";import"./symbol-KpAeN-gE.js";import"./getUniqPayload-D8GVvkGQ.js";import"./uniqBy-DVJtGjsg.js";import"./iteratee-BQ1CVYB8.js";import"./Cross-BFzmdtEB.js";import"./Sector-BEnrBCrg.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Rt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Rt as __namedExportsOrder,Mt as default};
