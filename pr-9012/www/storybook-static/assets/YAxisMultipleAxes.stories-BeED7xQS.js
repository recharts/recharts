import{R as t}from"./iframe-z-N5FoTh.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DIyuiFSD.js";import{R as l}from"./zIndexSlice-C01ufXbS.js";import{C as x}from"./ComposedChart-dUjbhBHE.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CbhnBP15.js";import{L as a}from"./Line-B0uOfhsk.js";import{X as c}from"./XAxis-Cq2fogIG.js";import{T as g}from"./Tooltip-Lh_Q1jAC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cxar2PrJ.js";import"./get-DkFe6FfX.js";import"./Label-D0imgaHU.js";import"./Text-QVoGuFaE.js";import"./ZIndexLayer-BO0QbjDj.js";import"./index-uluSU5qz.js";import"./index-xznGYiZW.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-CJxG_eJ2.js";import"./redux-toolkit.esm-C2bbwy96.js";import"./zoomAnimationRegistry-BOsEYKF_.js";import"./renderedTicksSlice-Db6KQLyb.js";import"./index-D7S2SSTY.js";import"./index-daAmCX3d.js";import"./axisSelectors-Bcy7yY99.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-D9PeAp4D.js";import"./tags-1ets24TJ.js";import"./Layer-CIpNfUEi.js";import"./types-Cj_bNAEi.js";import"./getTicks-Cl8N3B9a.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-BMOsw3sA.js";import"./index-MlA4Cygu.js";import"./fillDefinitions-lvOx3vCk.js";import"./CartesianChart-rDCX1P23.js";import"./chartDataContext-DijUh24x.js";import"./CategoricalChart-iXtuf1N1.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BzgRpWJx.js";import"./Rectangle-BP1uudaI.js";import"./useAnimationId-C5dYQlM4.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DMrd_lC8.js";import"./tooltipContext-CjJRIq4G.js";import"./ErrorBarContext-DysfarXS.js";import"./activeRowSelectors-DbTYm4nf.js";import"./activeStyles-B6VM__F-.js";import"./SetGraphicalItem-DlkcxE41.js";import"./getZIndexFromUnknown-D45gqrcY.js";import"./useEffectiveDataKey-XdPiB0hJ.js";import"./combineBarPosition-CyQiCsc_.js";import"./Curve-CsUGq8km.js";import"./step-COIDW1W6.js";import"./path-BBMZd4YL.js";import"./ActivePoints-cNW3_IiF.js";import"./Dot-DQTzBgg2.js";import"./Symbols-BLfSDU5U.js";import"./symbol-CFBz9_fI.js";import"./useIsDotOffScreen-CdUbKNc-.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DqbSLPQH.js";import"./Sector-CFtkBxMq.js";const Tt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Wt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Wt as __namedExportsOrder,Tt as default};
