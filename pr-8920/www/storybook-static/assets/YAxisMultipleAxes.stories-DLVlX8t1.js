import{R as t}from"./iframe-BN7wD5hs.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BeMuw8Od.js";import{R as l}from"./zIndexSlice-D4dA3IXZ.js";import{C as x}from"./ComposedChart-BXo_mHlW.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CcBAy6_k.js";import{L as a}from"./Line-CR6-GUQ8.js";import{X as c}from"./XAxis-BS3UX64C.js";import{T as g}from"./Tooltip-BcJ0gRx7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dt6X-qd0.js";import"./get-DkFe6FfX.js";import"./Label-DrudBilM.js";import"./Text-D9rCtmBd.js";import"./ZIndexLayer-DOh4SXN8.js";import"./index-CmkkOedA.js";import"./index-CjxCcM-W.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-C8EEdr0i.js";import"./redux-toolkit.esm-DFVCzRxb.js";import"./zoomAnimationRegistry-2H-nTYD-.js";import"./renderedTicksSlice-BlTliyMa.js";import"./index-C8Lq5t3i.js";import"./index-DNBQX9N7.js";import"./axisSelectors-BeeOIKqV.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BHZkA_7C.js";import"./tags-1ets24TJ.js";import"./Layer-DtgHBlqx.js";import"./types-sauSDw9q.js";import"./getTicks-Dmtt47Fw.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-C1g9ocGv.js";import"./index-Uc7XPhJa.js";import"./fillDefinitions-Tku9J-tY.js";import"./CartesianChart-BvJ8LFnC.js";import"./chartDataContext-1SZEkFBQ.js";import"./CategoricalChart-DdepnSNy.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BKwjkqCe.js";import"./Rectangle-BBxsxqTn.js";import"./useAnimationId-BmQCDZJP.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-gxBRvWjD.js";import"./tooltipContext-B3AT2mZh.js";import"./ErrorBarContext-BjElu6Ur.js";import"./activeRowSelectors-CH2RyQMx.js";import"./activeStyles-FSHZC1UF.js";import"./SetGraphicalItem-BH2-ZyWu.js";import"./getZIndexFromUnknown-PhW7ho3d.js";import"./useEffectiveDataKey-C_8svSzN.js";import"./Curve-BzQYd4kL.js";import"./step-aAZZi_k3.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DuyxFyrk.js";import"./Dot-CVArCTtn.js";import"./Symbols-CpHDgMLx.js";import"./symbol-DY-D89TU.js";import"./useIsDotOffScreen-BKpU7DWz.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-S-aHQT1f.js";import"./Sector-B-n8c94Q.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
