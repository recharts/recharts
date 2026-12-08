import{R as t}from"./iframe-OnGNXNpF.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-nEAsQ4J5.js";import{R as l}from"./zIndexSlice-upk2XjN2.js";import{C as x}from"./ComposedChart-47NGDaT1.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DR7PhQ1Y.js";import{L as a}from"./Line-BkcXdsKF.js";import{X as c}from"./XAxis-D0cP5PBB.js";import{T as g}from"./Tooltip-C6ZI6H2A.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C6oxPH7I.js";import"./get-DleaNqK5.js";import"./Label-CSU88JvP.js";import"./Text-CewVZyi-.js";import"./ZIndexLayer-D6pSLaUT.js";import"./index-anwWy69S.js";import"./index-BMkiwq5D.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-ph5HESAC.js";import"./redux-toolkit.esm-CDKLcMHP.js";import"./axisSelectors-kWmzHYbs.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BKYWkhUB.js";import"./Layer-DvPOx4bo.js";import"./types-C11mSzgp.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-ge2BRVMi.js";import"./index-DW2Q9qIV.js";import"./index-C6_4ZuJ6.js";import"./tags-DEgQpUev.js";import"./RechartsWrapper-cLd8lRxO.js";import"./index-Fiqb7I2J.js";import"./fillDefinitions-BSxqa574.js";import"./CartesianChart-C_l9rPsS.js";import"./chartDataContext-BcUK3_6S.js";import"./CategoricalChart-Dz02l8m5.js";import"./dataEntryStyles-Cb4Vch6c.js";import"./Rectangle-CF7WMIgy.js";import"./useAnimationId-DyVGMYGA.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-bnqNfNJQ.js";import"./tooltipContext-C2fjZ1I_.js";import"./ErrorBarContext-D1Cyx5De.js";import"./activeStyles-CvUjdjx4.js";import"./SetGraphicalItem-DklTBJsI.js";import"./getZIndexFromUnknown-CyxtLBY8.js";import"./useEffectiveDataKey-CBAo8wpW.js";import"./omit-CbSZfQrg.js";import"./isArguments-DzvjNz4R.js";import"./toFinite-C8RTRdg6.js";import"./getRadiusAndStrokeWidthFromDot-CPSeyolq.js";import"./Curve-DANsOCH3.js";import"./step-DlOFspkC.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Cwkr6pD6.js";import"./Dot-DbpkupcO.js";import"./Symbols-Bzuwa3nx.js";import"./symbol-CKJBqgZX.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DIL2ivGg.js";import"./Sector-jTulo7BE.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
