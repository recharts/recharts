import{R as t}from"./iframe-CE30wJkH.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-yheFwncj.js";import{R as l}from"./zIndexSlice-CuoRFupd.js";import{C as x}from"./ComposedChart-C2eieBCO.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DUReDQcW.js";import{L as a}from"./Line-h9mb_n_i.js";import{X as c}from"./XAxis-BStF43uH.js";import{T as g}from"./Tooltip-DHxVumF0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-qTH-B0FL.js";import"./get-DkFe6FfX.js";import"./Label-Dluf6l4j.js";import"./Text-hbQ1VhZ5.js";import"./ZIndexLayer-PUvnz1eC.js";import"./index-np7ec9ju.js";import"./index-B73d7Wj-.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-DQWU9V8a.js";import"./redux-toolkit.esm-B2dMqkwe.js";import"./zoomAnimationRegistry-DmndC3QA.js";import"./renderedTicksSlice-BWWWEA0b.js";import"./index-DLGM_gSZ.js";import"./index--Yj5DNTS.js";import"./axisSelectors-Cx7lOYIG.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-sSt89M5M.js";import"./tags-1ets24TJ.js";import"./Layer-BhrmgyQm.js";import"./types-cMXtuxtn.js";import"./getTicks-BfTHXF8L.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-Y5_v8o-6.js";import"./index-DandOPiY.js";import"./fillDefinitions-DlaXsMHM.js";import"./CartesianChart-DzY6zlLF.js";import"./chartDataContext-XJoGnfiO.js";import"./CategoricalChart-DfTtwx5j.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C0yoUv24.js";import"./Rectangle-CetDW_1Z.js";import"./useAnimationId-lZQrHqcO.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BIv2KQd5.js";import"./tooltipContext-D7V8lf8i.js";import"./ErrorBarContext-B6hxXpUJ.js";import"./activeRowSelectors-BMsfQwEA.js";import"./activeStyles-D8o_A5o8.js";import"./SetGraphicalItem-Ds5jCRUz.js";import"./getZIndexFromUnknown-B4_DMpv5.js";import"./useEffectiveDataKey-BP8LuezO.js";import"./Curve-DsQuXdIw.js";import"./step-BMAIcd8O.js";import"./path-BBMZd4YL.js";import"./ActivePoints-TsXLBYdZ.js";import"./Dot-Dv1IfH8l.js";import"./Symbols-Mfjcyrc2.js";import"./symbol-DBs44IHy.js";import"./useIsDotOffScreen-W8rs5cC8.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-rYw1FH8L.js";import"./Sector-T-RpBRH1.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
