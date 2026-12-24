import{R as t}from"./iframe-D_UA44Z2.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DjjW8s4k.js";import{R as l}from"./zIndexSlice-DoSFAE0d.js";import{C as x}from"./ComposedChart-B0wSXRgi.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-9nOs79_A.js";import{L as a}from"./Line-DcgfGDtZ.js";import{X as c}from"./XAxis-Dg8S25q3.js";import{T as g}from"./Tooltip-BY54YZMe.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CLhmCv1Y.js";import"./get-DkFe6FfX.js";import"./Label-CTVwOPyt.js";import"./Text-Boim-d--.js";import"./ZIndexLayer-Cs0U52je.js";import"./index-ByT82Mrl.js";import"./index-D2ehUiTp.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-1RieWhVB.js";import"./redux-toolkit.esm-CeCSWYzl.js";import"./axisSelectors-DTNVJueF.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DNUlN8Sy.js";import"./tags-1ets24TJ.js";import"./Layer-Djbc_qRc.js";import"./types-B_1pufCo.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C-uSUFlz.js";import"./index-Cl87krNN.js";import"./index-DeXrKu_J.js";import"./RechartsWrapper-Bja_bOSm.js";import"./index-xE9BX1bT.js";import"./fillDefinitions-ByJMsADx.js";import"./CartesianChart-xK7sWv1b.js";import"./chartDataContext-CaS1VbVn.js";import"./CategoricalChart-CAioWxUE.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Bzb-q3SF.js";import"./Rectangle-C9UMlO9M.js";import"./useAnimationId-BfpDi-C-.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-irXaKbqx.js";import"./tooltipContext-CskMrOcK.js";import"./ErrorBarContext-BZaYP9w4.js";import"./activeStyles-CrB5oCJ3.js";import"./SetGraphicalItem-BgiTUnlM.js";import"./getZIndexFromUnknown-DltS9DVG.js";import"./useEffectiveDataKey-CsbQoN04.js";import"./useIsDotOffScreen-ByRS6iVD.js";import"./Curve-BouWf1xl.js";import"./step-BjHa7gCY.js";import"./path-BBMZd4YL.js";import"./ActivePoints-f_qYNmqD.js";import"./Dot-EdsNWkAG.js";import"./Symbols-DZdOPuyF.js";import"./symbol-BNUGaA7i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-2idRI0yV.js";import"./Sector-COk4plk2.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
