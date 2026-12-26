import{R as t}from"./iframe-B0vB2GFr.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-D4Y-01BW.js";import{R as l}from"./zIndexSlice-8LVCbFld.js";import{C as x}from"./ComposedChart-BgWQqNRF.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DCSIXXPy.js";import{L as a}from"./Line-XqeX0g8z.js";import{X as c}from"./XAxis-BaF5Yvee.js";import{T as g}from"./Tooltip-vAZ2YRJG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CVy6H5Mt.js";import"./get-DkFe6FfX.js";import"./Label-Y7ntQSZI.js";import"./Text-BJPWTulq.js";import"./ZIndexLayer-Dwo66ks6.js";import"./index-BpTV6Z6e.js";import"./index-B-gE_MHi.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-xYgq6_b8.js";import"./redux-toolkit.esm-C4TS4EUA.js";import"./axisSelectors-Bx73eD81.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-D_P_kF_d.js";import"./tags-1ets24TJ.js";import"./Layer-EI-c3BN7.js";import"./types-f5CHZZse.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B1acdyka.js";import"./index-CCAJ90hN.js";import"./index-C-hg7tso.js";import"./RechartsWrapper-D1pwYSxC.js";import"./index-CS3JiSPA.js";import"./fillDefinitions-DFB8gCl-.js";import"./CartesianChart-C7lOCfkD.js";import"./chartDataContext-DMfgXr4D.js";import"./CategoricalChart-C8vDCul_.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-ArRJ0hqR.js";import"./Rectangle-C27-dppe.js";import"./useAnimationId-CDFZrKwl.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-I0cOe8uZ.js";import"./tooltipContext-Dd2ZFSq4.js";import"./ErrorBarContext-CLtQNq9r.js";import"./activeStyles-CZHp5ANF.js";import"./SetGraphicalItem-Ctw_26P0.js";import"./getZIndexFromUnknown-CEb4qcy-.js";import"./useEffectiveDataKey-CZ60B-aK.js";import"./zoomAnimationRegistry-D8HdMfk2.js";import"./Curve-B6uB1pSX.js";import"./step-D8zVBPrS.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BDbv6h-5.js";import"./Dot-G8z0diYH.js";import"./Symbols-BxpefH4i.js";import"./symbol-BaVgvfVY.js";import"./useIsDotOffScreen-DiaH4ay3.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CAWL-t6W.js";import"./Sector-b1xX9ziQ.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
